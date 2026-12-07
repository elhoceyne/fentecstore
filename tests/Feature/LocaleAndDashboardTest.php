<?php

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('users can switch locale between en, fr, and ar with rtl direction', function () {
    $this->post(route('locale.update'), ['locale' => 'ar'])
        ->assertRedirect()
        ->assertSessionHas('locale', 'ar');

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'ar')
            ->where('dir', 'rtl')
        );

    $this->post(route('locale.update'), ['locale' => 'fr'])
        ->assertRedirect()
        ->assertSessionHas('locale', 'fr');

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'fr')
            ->where('dir', 'ltr')
        );
});

test('invalid locale is rejected', function () {
    $this->post(route('locale.update'), ['locale' => 'de'])
        ->assertSessionHasErrors('locale');
});

test('admin dashboard renders store metrics, breakdowns, and alerts', function () {
    $admin = User::factory()->create();

    Product::factory()->create(['is_active' => true, 'stock' => 12]);
    Product::factory()->create(['is_active' => true, 'stock' => 2]);
    Product::factory()->inactive()->create(['stock' => 4]);

    Order::factory()->create(['status' => OrderStatus::Pending, 'total' => 1500]);
    Order::factory()->create(['status' => OrderStatus::Delivered, 'total' => 2500]);
    Order::factory()->create(['status' => OrderStatus::Cancelled, 'total' => 900]);

    $this->actingAs($admin)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/dashboard')
            ->where('metrics.total_revenue', 4000)
            ->where('metrics.total_orders', 3)
            ->where('metrics.pending_orders', 1)
            ->where('metrics.active_products', 2)
            ->where('metrics.total_products', 3)
            ->where('metrics.low_stock_products', 2)
            ->has('statusBreakdown', 6)
            ->has('categoryBreakdown', 6)
            ->has('recentOrders', 3)
            ->has('attentionProducts', 2)
        );
});
