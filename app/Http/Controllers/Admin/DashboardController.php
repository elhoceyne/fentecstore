<?php

namespace App\Http\Controllers\Admin;

use App\Enums\OrderStatus;
use App\Enums\ProductCategory;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $totalOrders = Order::query()->count();
        $nonCancelledOrdersQuery = Order::query()->where('status', '!=', OrderStatus::Cancelled);
        $totalRevenue = (float) (clone $nonCancelledOrdersQuery)->sum('total');
        $nonCancelledCount = (clone $nonCancelledOrdersQuery)->count();
        $averageOrderValue = $nonCancelledCount > 0
            ? round($totalRevenue / $nonCancelledCount, 2)
            : 0.0;

        $statusCountsRaw = Order::query()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $statusBreakdown = array_map(
            fn (OrderStatus $status): array => [
                'value' => $status->value,
                'label' => $status->label(),
                'count' => (int) ($statusCountsRaw[$status->value] ?? 0),
            ],
            OrderStatus::cases(),
        );

        $categoryStatsRaw = Product::query()
            ->selectRaw('category, count(*) as total_models, sum(case when is_active = 1 then 1 else 0 end) as active_models, sum(stock) as total_stock')
            ->groupBy('category')
            ->get()
            ->keyBy(fn (Product $row): string => $row->category->value);

        $categoryBreakdown = array_map(
            function (ProductCategory $category) use ($categoryStatsRaw): array {
                $row = $categoryStatsRaw->get($category->value);

                return [
                    'value' => $category->value,
                    'label' => $category->label(),
                    'total_models' => (int) ($row?->getAttribute('total_models') ?? 0),
                    'active_models' => (int) ($row?->getAttribute('active_models') ?? 0),
                    'total_stock' => (int) ($row?->getAttribute('total_stock') ?? 0),
                ];
            },
            ProductCategory::cases(),
        );

        $recentOrders = Order::query()
            ->withCount('items')
            ->latest()
            ->limit(6)
            ->get()
            ->map(fn (Order $order): array => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer_name' => $order->customer_name,
                'shipping_city' => $order->shipping_city,
                'items_count' => $order->items_count,
                'status' => $order->status->value,
                'status_label' => $order->status->label(),
                'total' => $order->total,
                'created_at' => $order->created_at?->toIso8601String(),
            ]);

        $attentionProducts = Product::query()
            ->where(function ($query): void {
                $query->where('stock', '<=', 5)
                    ->orWhere('is_active', false);
            })
            ->orderBy('is_active')
            ->orderBy('stock')
            ->limit(6)
            ->get()
            ->map(fn (Product $product): array => [
                'id' => $product->id,
                'name' => $product->name,
                'sku' => $product->sku,
                'category' => $product->category->value,
                'price' => $product->price,
                'stock' => $product->stock,
                'is_active' => $product->is_active,
                'image' => $product->image,
            ]);

        return Inertia::render('admin/dashboard', [
            'metrics' => [
                'total_revenue' => $totalRevenue,
                'total_orders' => $totalOrders,
                'pending_orders' => (int) ($statusCountsRaw[OrderStatus::Pending->value] ?? 0),
                'active_products' => Product::query()->where('is_active', true)->count(),
                'total_products' => Product::query()->count(),
                'low_stock_products' => Product::query()->where('stock', '<=', 5)->count(),
                'average_order_value' => $averageOrderValue,
            ],
            'statusBreakdown' => $statusBreakdown,
            'categoryBreakdown' => $categoryBreakdown,
            'recentOrders' => $recentOrders,
            'attentionProducts' => $attentionProducts,
        ]);
    }
}
