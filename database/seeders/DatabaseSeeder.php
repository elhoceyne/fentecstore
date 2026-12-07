<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->firstOrCreate(
            ['email' => 'admin@fentecmobility.com'],
            [
                'name' => 'FenTec Admin',
                'password' => 'password',
                'email_verified_at' => now(),
            ],
        );

        $this->call([
            ProductSeeder::class,
            OrderSeeder::class,
        ]);
    }
}
