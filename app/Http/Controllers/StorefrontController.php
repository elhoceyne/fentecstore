<?php

namespace App\Http\Controllers;

use App\Enums\ProductCategory;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function index(Request $request): Response
    {
        $category = $request->string('category')->trim()->toString();
        $search = $request->string('search')->trim()->toString();
        $sort = $request->string('sort', 'featured')->trim()->toString();

        $query = Product::query()->active();

        if ($category !== '' && ProductCategory::tryFrom($category) !== null) {
            $query->where('category', $category);
        }

        if ($search !== '') {
            $query->where(function ($subQuery) use ($search): void {
                $subQuery
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('short_description', 'like', "%{$search}%");
            });
        }

        match ($sort) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            'newest' => $query->latest(),
            default => $query->orderByDesc('is_featured')->orderBy('id'),
        };

        $products = $query->get()->map(fn (Product $product): array => $this->formatProduct($product));

        $categoryCounts = Product::query()
            ->active()
            ->selectRaw('category, count(*) as total')
            ->groupBy('category')
            ->pluck('total', 'category');

        $categories = array_map(
            fn (ProductCategory $cat): array => [
                'value' => $cat->value,
                'label' => $cat->label(),
                'count' => (int) ($categoryCounts[$cat->value] ?? 0),
            ],
            ProductCategory::cases(),
        );

        return Inertia::render('store/index', [
            'products' => $products,
            'categories' => $categories,
            'totalActiveCount' => (int) $categoryCounts->sum(),
            'filters' => [
                'category' => $category,
                'search' => $search,
                'sort' => $sort,
            ],
        ]);
    }

    public function show(Product $product): Response
    {
        if (! $product->is_active) {
            abort(404);
        }

        $related = Product::query()
            ->active()
            ->where('id', '!=', $product->id)
            ->orderByRaw('CASE WHEN category = ? THEN 0 ELSE 1 END', [$product->category->value])
            ->orderByDesc('is_featured')
            ->limit(4)
            ->get()
            ->map(fn (Product $item): array => $this->formatProduct($item));

        return Inertia::render('store/show', [
            'product' => $this->formatProduct($product),
            'relatedProducts' => $related,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function formatProduct(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'sku' => $product->sku,
            'category' => $product->category->value,
            'category_label' => $product->category->label(),
            'price' => $product->price,
            'compare_at_price' => $product->compare_at_price,
            'stock' => $product->stock,
            'is_active' => $product->is_active,
            'is_featured' => $product->is_featured,
            'image' => $product->image,
            'gallery' => $product->gallery ?? [$product->image],
            'short_description' => $product->short_description,
            'description' => $product->description,
            'specs' => $product->specs ?? [],
        ];
    }
}
