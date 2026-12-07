<?php

namespace App\Http\Controllers;

use App\Http\Requests\AddToCartRequest;
use App\Http\Requests\UpdateCartItemRequest;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(public CartService $cart) {}

    public function index(): Response
    {
        return Inertia::render('store/cart', [
            'cart' => $this->cart->summary(),
        ]);
    }

    public function store(AddToCartRequest $request): RedirectResponse
    {
        $product = Product::query()
            ->active()
            ->findOrFail($request->integer('product_id'));

        if ($product->stock <= 0) {
            return back()->with('error', "{$product->name} is currently out of stock.");
        }

        $quantity = $request->integer('quantity', 1);
        $this->cart->add($product, $quantity);

        return back()->with('success', "{$product->name} added to your cart.");
    }

    public function update(UpdateCartItemRequest $request, Product $product): RedirectResponse
    {
        $quantity = $request->integer('quantity');

        if ($quantity > 0 && (! $product->is_active || $product->stock <= 0)) {
            $this->cart->remove($product->id);

            return back()->with('error', "{$product->name} is no longer available.");
        }

        $this->cart->update($product, $quantity);

        return back()->with('success', 'Cart updated.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $this->cart->remove($product->id);

        return back()->with('success', "{$product->name} removed from cart.");
    }

    public function clear(): RedirectResponse
    {
        $this->cart->clear();

        return back()->with('success', 'Cart cleared.');
    }
}
