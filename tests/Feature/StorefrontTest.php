<?php

use App\Enums\ProductCategory;
use App\Models\Product;
use Inertia\Testing\AssertableInertia as Assert;

test('root url renders public e-bike catalog directly with only active products', function () {
    $active = Product::factory()->create([
        'name' => 'FenTec City Runner',
        'category' => ProductCategory::City,
        'is_active' => true,
    ]);

    Product::factory()->inactive()->create([
        'name' => 'FenTec Hidden Prototype',
    ]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('store/index')
            ->has('products', 1)
            ->where('products.0.id', $active->id)
            ->where('products.0.name', 'FenTec City Runner')
        );
});

test('public catalog filters by category and search term', function () {
    Product::factory()->create([
        'name' => 'FenTec Trail Blazer',
        'category' => ProductCategory::Mountain,
        'is_active' => true,
    ]);

    Product::factory()->create([
        'name' => 'FenTec Fold Mini',
        'category' => ProductCategory::Folding,
        'is_active' => true,
    ]);

    $this->get(route('home', ['category' => 'mountain']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('products', 1)
            ->where('products.0.name', 'FenTec Trail Blazer')
        );

    $this->get(route('home', ['search' => 'Fold']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('products', 1)
            ->where('products.0.name', 'FenTec Fold Mini')
        );
});

test('active product detail page renders while inactive product returns 404', function () {
    $active = Product::factory()->create(['is_active' => true]);
    $inactive = Product::factory()->inactive()->create();

    $this->get(route('products.show', $active))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('store/show')
            ->where('product.id', $active->id)
        );

    $this->get(route('products.show', $inactive))
        ->assertNotFound();
});
