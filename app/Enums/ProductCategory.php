<?php

namespace App\Enums;

enum ProductCategory: string
{
    case City = 'city';
    case Mountain = 'mountain';
    case Folding = 'folding';
    case Cargo = 'cargo';
    case FatTire = 'fat-tire';
    case Scooter = 'scooter';

    public function label(): string
    {
        return match ($this) {
            self::City => 'City Commuter',
            self::Mountain => 'Mountain & Trail',
            self::Folding => 'Folding Compact',
            self::Cargo => 'Cargo & Utility',
            self::FatTire => 'All-Terrain Fat Tire',
            self::Scooter => 'Electric Scooter',
        };
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $category): array => [
                'value' => $category->value,
                'label' => $category->label(),
            ],
            self::cases(),
        );
    }
}
