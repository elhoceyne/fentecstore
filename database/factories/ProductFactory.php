<?php

namespace Database\Factories;

use App\Enums\ProductCategory;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = 'FenTec '.fake()->unique()->word().' '.fake()->word();
        $price = fake()->numberBetween(890, 3290);

        return [
            'name' => Str::title($name),
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(100, 999),
            'sku' => 'FT-'.strtoupper(fake()->unique()->bothify('??-###')),
            'category' => fake()->randomElement(ProductCategory::cases()),
            'price' => $price,
            'compare_at_price' => fake()->boolean(30) ? $price + 250 : null,
            'stock' => fake()->numberBetween(3, 25),
            'is_active' => true,
            'is_featured' => fake()->boolean(30),
            'image' => '/images/fentec/bikes/frame-04.jpg',
            'gallery' => [
                '/images/fentec/bikes/frame-04.jpg',
                '/images/fentec/bikes/frame-03.jpg',
                '/images/fentec/bikes/frame-02.jpg',
                '/images/fentec/bikes/frame-01.jpg',
            ],
            'short_description' => fake()->sentence(12),
            'description' => fake()->paragraphs(2, true),
            'specs' => [
                'motor' => '500W Brushless Hub',
                'battery' => '48V 14Ah Lithium-Ion',
                'range_km' => 85,
                'top_speed_kmh' => 35,
                'weight_kg' => 22,
                'charging_time' => '4–5 hours',
                'brakes' => 'Hydraulic Disc Brakes',
                'wheel_size' => '26" Puncture-Resistant',
                'frame' => '6061 Aerospace Aluminum',
            ],
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_active' => false,
        ]);
    }

    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes): array => [
            'stock' => 0,
        ]);
    }
}
