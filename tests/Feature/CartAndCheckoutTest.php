<?php

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\Product;
use Inertia\Testing\AssertableInertia as Assert;

test('customers can add, update, remove items in cart and complete checkout', function () {
    $bike = Product::factory()->create([
        'name' => 'FenTec Urban S1',
        'price' => 1500.00,
        'stock' => 10,
        'is_active' => true,
    ]);

    $this->post(route('cart.items.store'), [
        'product_id' => $bike->id,
        'quantity' => 2,
    ])->assertRedirect();

    $this->get(route('cart.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('store/cart')
            ->where('cart.count', 2)
            ->where('cart.total', 3000)
        );

    $this->patch(route('cart.items.update', $bike), [
        'quantity' => 3,
    ])->assertRedirect();

    $response = $this->post(route('checkout.store'), [
        'customer_name' => 'Nabil Mansouri',
        'customer_email' => 'nabil@example.com',
        'customer_phone' => '+213 551 22 33 44',
        'shipping_address' => '15 Rue Hassiba Ben Bouali',
        'shipping_city' => 'Algiers',
        'shipping_region' => 'Algiers',
        'payment_method' => 'cash_on_delivery',
        'notes' => 'Morning delivery',
    ]);

    $order = Order::query()->first();
    expect($order)->not->toBeNull();
    expect($order->status)->toBe(OrderStatus::Pending);
    expect($order->total)->toBe(4500.0);
    expect($order->items()->count())->toBe(1);

    $response->assertRedirect(route('orders.show', $order));

    expect($bike->fresh()->stock)->toBe(7);

    $this->get(route('cart.index'))
        ->assertInertia(fn (Assert $page) => $page->where('cart.count', 0));

    $this->get(route('orders.show', $order))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('store/order-show')
            ->where('order.order_number', $order->order_number)
        );
});

test('cannot add inactive or out of stock product to cart', function () {
    $inactive = Product::factory()->inactive()->create();
    $outOfStock = Product::factory()->outOfStock()->create();

    $this->post(route('cart.items.store'), [
        'product_id' => $inactive->id,
        'quantity' => 1,
    ])->assertNotFound();

    $this->post(route('cart.items.store'), [
        'product_id' => $outOfStock->id,
        'quantity' => 1,
    ])->assertRedirect()->assertSessionHas('error');
});
