<?php

namespace App\Http\Controllers;

use App\Enums\OrderStatus;
use App\Http\Requests\CheckoutRequest;
use App\Models\Order;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CheckoutController extends Controller
{
    public function __construct(public CartService $cart) {}

    public function store(CheckoutRequest $request): RedirectResponse
    {
        $rawCart = $this->cart->raw();

        if ($rawCart === []) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        /** @var Order $order */
        $order = DB::transaction(function () use ($request, $rawCart): Order {
            $products = Product::query()
                ->whereIn('id', array_keys($rawCart))
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $orderItemsData = [];
            $subtotal = 0.0;

            foreach ($rawCart as $productId => $quantity) {
                $product = $products->get($productId);

                if (! $product || ! $product->is_active) {
                    throw ValidationException::withMessages([
                        'cart' => 'One or more products in your cart are no longer active.',
                    ]);
                }

                if ($product->stock < $quantity) {
                    throw ValidationException::withMessages([
                        'cart' => "Only {$product->stock} unit(s) left for {$product->name}.",
                    ]);
                }

                $lineTotal = round($product->price * $quantity, 2);
                $subtotal += $lineTotal;

                $orderItemsData[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_sku' => $product->sku,
                    'product_image' => $product->image,
                    'unit_price' => $product->price,
                    'quantity' => $quantity,
                    'line_total' => $lineTotal,
                ];

                $product->decrement('stock', $quantity);
            }

            $subtotal = round($subtotal, 2);
            $shippingCost = 0.0;

            $order = Order::query()->create([
                'order_number' => Order::generateOrderNumber(),
                'user_id' => $request->user()?->id,
                'customer_name' => $request->string('customer_name')->toString(),
                'customer_email' => $request->string('customer_email')->toString(),
                'customer_phone' => $request->string('customer_phone')->toString(),
                'shipping_address' => $request->string('shipping_address')->toString(),
                'shipping_city' => $request->string('shipping_city')->toString(),
                'shipping_region' => $request->string('shipping_region')->toString() ?: null,
                'payment_method' => $request->string('payment_method')->toString(),
                'status' => OrderStatus::Pending,
                'subtotal' => $subtotal,
                'shipping_cost' => $shippingCost,
                'total' => round($subtotal + $shippingCost, 2),
                'notes' => $request->string('notes')->toString() ?: null,
            ]);

            $order->items()->createMany($orderItemsData);

            return $order;
        });

        $this->cart->clear();

        return redirect()
            ->route('orders.show', $order)
            ->with('success', "Order {$order->order_number} placed successfully.");
    }
}
