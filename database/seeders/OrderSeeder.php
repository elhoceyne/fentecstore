<?php

namespace Database\Seeders;

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        if (Order::query()->exists()) {
            return;
        }

        $urban = Product::query()->where('slug', 'fentec-urban-s1')->first();
        $scooter = Product::query()->where('slug', 'fentec-mobility-scooter-gt')->first();
        $atlas = Product::query()->where('slug', 'fentec-atlas-trail-pro')->first();

        if (! $urban || ! $scooter || ! $atlas) {
            return;
        }

        $orderOne = Order::query()->create([
            'order_number' => 'FT-20261207-A104K',
            'customer_name' => 'Karim Benali',
            'customer_email' => 'karim.benali@example.com',
            'customer_phone' => '+213 550 12 34 56',
            'shipping_address' => '24 Rue Didouche Mourad',
            'shipping_city' => 'Algiers',
            'shipping_region' => 'Algiers',
            'payment_method' => 'cash_on_delivery',
            'status' => OrderStatus::Processing,
            'subtotal' => $urban->price + $scooter->price,
            'shipping_cost' => 0,
            'total' => $urban->price + $scooter->price,
            'notes' => 'Please call 30 minutes before delivery.',
        ]);

        $orderOne->items()->createMany([
            [
                'product_id' => $urban->id,
                'product_name' => $urban->name,
                'product_sku' => $urban->sku,
                'product_image' => $urban->image,
                'unit_price' => $urban->price,
                'quantity' => 1,
                'line_total' => $urban->price,
            ],
            [
                'product_id' => $scooter->id,
                'product_name' => $scooter->name,
                'product_sku' => $scooter->sku,
                'product_image' => $scooter->image,
                'unit_price' => $scooter->price,
                'quantity' => 1,
                'line_total' => $scooter->price,
            ],
        ]);

        $orderTwo = Order::query()->create([
            'order_number' => 'FT-20261206-B902M',
            'customer_name' => 'Yasmine Khelifi',
            'customer_email' => 'yasmine.khelifi@example.com',
            'customer_phone' => '+213 661 88 90 12',
            'shipping_address' => '12 Boulevard de la Soummam',
            'shipping_city' => 'Oran',
            'shipping_region' => 'Oran',
            'payment_method' => 'bank_transfer',
            'status' => OrderStatus::Delivered,
            'subtotal' => $atlas->price,
            'shipping_cost' => 0,
            'total' => $atlas->price,
            'notes' => null,
        ]);

        $orderTwo->items()->create([
            'product_id' => $atlas->id,
            'product_name' => $atlas->name,
            'product_sku' => $atlas->sku,
            'product_image' => $atlas->image,
            'unit_price' => $atlas->price,
            'quantity' => 1,
            'line_total' => $atlas->price,
        ]);
    }
}
