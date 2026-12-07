<?php

use App\Enums\OrderStatus;
use App\Enums\ProductCategory;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;

test('guests cannot access admin product or order management', function () {
    $this->get(route('admin.orders.index'))->assertRedirect(route('login'));
    $this->get(route('admin.products.index'))->assertRedirect(route('login'));
});

test('authenticated admin can create product and toggle active visibility', function () {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->post(route('admin.products.store'), [
            'name' => 'FenTec Cargo Pro',
            'sku' => 'FT-CRG-900',
            'category' => ProductCategory::Cargo->value,
            'price' => 2450,
            'stock' => 8,
            'is_active' => true,
            'is_featured' => true,
            'image' => '/images/fentec/bikes/frame-04.jpg',
            'short_description' => 'Heavy-duty electric cargo bike.',
            'description' => 'Engineered for urban deliveries and heavy loads.',
            'specs' => [
                'motor' => '750W Cargo Hub',
                'range_km' => 120,
            ],
        ])
        ->assertRedirect(route('admin.products.index'));

    $product = Product::query()->where('sku', 'FT-CRG-900')->firstOrFail();
    expect($product->is_active)->toBeTrue();

    $this->actingAs($admin)
        ->patch(route('admin.products.toggle-active', $product))
        ->assertRedirect();

    expect($product->fresh()->is_active)->toBeFalse();
});

test('authenticated admin can update order status and cancelling restores stock', function () {
    $admin = User::factory()->create();
    $product = Product::factory()->create(['stock' => 5]);
    $order = Order::factory()->create(['status' => OrderStatus::Pending]);

    OrderItem::factory()->create([
        'order_id' => $order->id,
        'product_id' => $product->id,
        'quantity' => 2,
        'unit_price' => $product->price,
        'line_total' => $product->price * 2,
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.orders.status', $order), [
            'status' => OrderStatus::Confirmed->value,
        ])
        ->assertRedirect();

    expect($order->fresh()->status)->toBe(OrderStatus::Confirmed);
    expect($product->fresh()->stock)->toBe(5);

    $this->actingAs($admin)
        ->patch(route('admin.orders.status', $order), [
            'status' => OrderStatus::Cancelled->value,
        ])
        ->assertRedirect();

    expect($order->fresh()->status)->toBe(OrderStatus::Cancelled);
    expect($product->fresh()->stock)->toBe(7);
});
