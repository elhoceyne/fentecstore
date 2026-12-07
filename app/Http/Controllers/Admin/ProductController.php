<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ProductCategory;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductRequest;
use App\Http\Requests\Admin\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /** @var list<array{path: string, label: string}> */
    private const array AVAILABLE_IMAGES = [
        ['path' => '/images/fentec/bikes/frame-04.jpg', 'label' => 'FenTec Studio Profile (Taillight Lit)'],
        ['path' => '/images/fentec/bikes/frame-03.jpg', 'label' => 'FenTec Full Side Profile'],
        ['path' => '/images/fentec/bikes/frame-05.jpg', 'label' => 'FenTec Compact Angle'],
        ['path' => '/images/fentec/bikes/frame-06.jpg', 'label' => 'FenTec Utility Profile'],
        ['path' => '/images/fentec/bikes/frame-02.jpg', 'label' => 'FenTec Deck & Frame Detail'],
        ['path' => '/images/fentec/bikes/frame-01.jpg', 'label' => 'FenTec Front Wheel & Fork'],
    ];

    public function index(Request $request): Response
    {
        $status = $request->string('status', 'all')->trim()->toString();
        $category = $request->string('category')->trim()->toString();
        $search = $request->string('search')->trim()->toString();

        $query = Product::query();

        if ($status === 'active') {
            $query->where('is_active', true);
        } elseif ($status === 'inactive') {
            $query->where('is_active', false);
        }

        if ($category !== '' && ProductCategory::tryFrom($category) !== null) {
            $query->where('category', $category);
        }

        if ($search !== '') {
            $query->where(function ($subQuery) use ($search): void {
                $subQuery
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%");
            });
        }

        $products = $query
            ->latest('id')
            ->get()
            ->map(fn (Product $product): array => [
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
                'short_description' => $product->short_description,
            ]);

        $stats = [
            'total' => Product::query()->count(),
            'active' => Product::query()->where('is_active', true)->count(),
            'inactive' => Product::query()->where('is_active', false)->count(),
            'low_stock' => Product::query()->where('stock', '<=', 5)->count(),
        ];

        return Inertia::render('admin/products/index', [
            'products' => $products,
            'stats' => $stats,
            'categories' => ProductCategory::options(),
            'filters' => [
                'status' => $status,
                'category' => $category,
                'search' => $search,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/products/form', [
            'product' => null,
            'categories' => ProductCategory::options(),
            'availableImages' => self::AVAILABLE_IMAGES,
        ]);
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $baseSlug = Str::slug($validated['name']);
        $slug = $baseSlug;
        $counter = 2;

        while (Product::query()->where('slug', $slug)->exists()) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        Product::query()->create([
            ...$validated,
            'slug' => $slug,
            'is_active' => $request->boolean('is_active', true),
            'is_featured' => $request->boolean('is_featured', false),
            'gallery' => [
                $validated['image'],
                '/images/fentec/bikes/frame-04.jpg',
                '/images/fentec/bikes/frame-02.jpg',
                '/images/fentec/bikes/frame-01.jpg',
            ],
        ]);

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product created successfully.');
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('admin/products/form', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'sku' => $product->sku,
                'category' => $product->category->value,
                'price' => $product->price,
                'compare_at_price' => $product->compare_at_price,
                'stock' => $product->stock,
                'is_active' => $product->is_active,
                'is_featured' => $product->is_featured,
                'image' => $product->image,
                'short_description' => $product->short_description,
                'description' => $product->description,
                'specs' => $product->specs ?? [],
            ],
            'categories' => ProductCategory::options(),
            'availableImages' => self::AVAILABLE_IMAGES,
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $validated = $request->validated();

        $product->update([
            ...$validated,
            'is_active' => $request->boolean('is_active'),
            'is_featured' => $request->boolean('is_featured'),
        ]);

        return redirect()
            ->route('admin.products.index')
            ->with('success', "{$product->name} updated.");
    }

    public function toggleActive(Product $product): RedirectResponse
    {
        $product->update([
            'is_active' => ! $product->is_active,
        ]);

        $state = $product->is_active ? 'activated' : 'deactivated';

        return back()->with('success', "{$product->name} {$state}.");
    }

    public function destroy(Product $product): RedirectResponse
    {
        $name = $product->name;
        $product->delete();

        return redirect()
            ->route('admin.products.index')
            ->with('success', "{$name} deleted.");
    }
}
