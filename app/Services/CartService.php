<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Facades\Session;

class CartService
{
    private const string SESSION_KEY = 'fentec_cart';

    /**
     * @return array<int, int>
     */
    public function raw(): array
    {
        /** @var array<int|string, int> $cart */
        $cart = Session::get(self::SESSION_KEY, []);

        $normalized = [];
        foreach ($cart as $productId => $quantity) {
            $id = (int) $productId;
            $qty = (int) $quantity;
            if ($id > 0 && $qty > 0) {
                $normalized[$id] = $qty;
            }
        }

        return $normalized;
    }

    public function add(Product $product, int $quantity = 1): void
    {
        $cart = $this->raw();
        $current = $cart[$product->id] ?? 0;
        $cart[$product->id] = min($product->stock, $current + $quantity);

        Session::put(self::SESSION_KEY, $cart);
    }

    public function update(Product $product, int $quantity): void
    {
        $cart = $this->raw();

        if ($quantity <= 0) {
            unset($cart[$product->id]);
        } else {
            $cart[$product->id] = min($product->stock, $quantity);
        }

        Session::put(self::SESSION_KEY, $cart);
    }

    public function remove(int $productId): void
    {
        $cart = $this->raw();
        unset($cart[$productId]);
        Session::put(self::SESSION_KEY, $cart);
    }

    public function clear(): void
    {
        Session::forget(self::SESSION_KEY);
    }

    /**
     * @return array{
     *     items: list<array{
     *         product_id: int,
     *         name: string,
     *         slug: string,
     *         sku: string,
     *         category: string,
     *         category_label: string,
     *         image: string,
     *         price: float,
     *         stock: int,
     *         quantity: int,
     *         line_total: float
     *     }>,
     *     count: int,
     *     subtotal: float,
     *     shipping: float,
     *     total: float
     * }
     */
    public function summary(): array
    {
        $raw = $this->raw();

        if ($raw === []) {
            return [
                'items' => [],
                'count' => 0,
                'subtotal' => 0.0,
                'shipping' => 0.0,
                'total' => 0.0,
            ];
        }

        $products = Product::query()
            ->active()
            ->whereIn('id', array_keys($raw))
            ->get()
            ->keyBy('id');

        $items = [];
        $count = 0;
        $subtotal = 0.0;
        $cleaned = [];

        foreach ($raw as $productId => $quantity) {
            $product = $products->get($productId);

            if (! $product || $product->stock <= 0) {
                continue;
            }

            $qty = min($quantity, $product->stock);
            $lineTotal = round($product->price * $qty, 2);

            $cleaned[$product->id] = $qty;
            $count += $qty;
            $subtotal += $lineTotal;

            $items[] = [
                'product_id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'sku' => $product->sku,
                'category' => $product->category->value,
                'category_label' => $product->category->label(),
                'image' => $product->image,
                'price' => $product->price,
                'stock' => $product->stock,
                'quantity' => $qty,
                'line_total' => $lineTotal,
            ];
        }

        if ($cleaned !== $raw) {
            Session::put(self::SESSION_KEY, $cleaned);
        }

        $subtotal = round($subtotal, 2);
        $shipping = 0.0;

        return [
            'items' => $items,
            'count' => $count,
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'total' => round($subtotal + $shipping, 2),
        ];
    }
}
