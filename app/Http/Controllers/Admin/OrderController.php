<?php

namespace App\Http\Controllers\Admin;

use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateOrderStatusRequest;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->string('status', 'all')->trim()->toString();
        $search = $request->string('search')->trim()->toString();

        $query = Order::query()->withCount('items');

        if ($status !== '' && $status !== 'all' && OrderStatus::tryFrom($status) !== null) {
            $query->where('status', $status);
        }

        if ($search !== '') {
            $query->where(function ($subQuery) use ($search): void {
                $subQuery
                    ->where('order_number', 'like', "%{$search}%")
                    ->orWhere('customer_name', 'like', "%{$search}%")
                    ->orWhere('customer_email', 'like', "%{$search}%")
                    ->orWhere('customer_phone', 'like', "%{$search}%");
            });
        }

        $orders = $query
            ->latest()
            ->get()
            ->map(fn (Order $order): array => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer_name' => $order->customer_name,
                'customer_email' => $order->customer_email,
                'customer_phone' => $order->customer_phone,
                'shipping_city' => $order->shipping_city,
                'payment_method' => $order->payment_method,
                'status' => $order->status->value,
                'status_label' => $order->status->label(),
                'items_count' => $order->items_count,
                'total' => $order->total,
                'created_at' => $order->created_at?->toIso8601String(),
            ]);

        $stats = [
            'total_orders' => Order::query()->count(),
            'pending' => Order::query()->where('status', OrderStatus::Pending)->count(),
            'active' => Order::query()->whereIn('status', [
                OrderStatus::Confirmed,
                OrderStatus::Processing,
                OrderStatus::Shipped,
            ])->count(),
            'delivered' => Order::query()->where('status', OrderStatus::Delivered)->count(),
            'revenue' => (float) Order::query()
                ->where('status', '!=', OrderStatus::Cancelled)
                ->sum('total'),
        ];

        return Inertia::render('admin/orders/index', [
            'orders' => $orders,
            'stats' => $stats,
            'statuses' => OrderStatus::options(),
            'filters' => [
                'status' => $status,
                'search' => $search,
            ],
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load('items');

        return Inertia::render('admin/orders/show', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer_name' => $order->customer_name,
                'customer_email' => $order->customer_email,
                'customer_phone' => $order->customer_phone,
                'shipping_address' => $order->shipping_address,
                'shipping_city' => $order->shipping_city,
                'shipping_region' => $order->shipping_region,
                'payment_method' => $order->payment_method,
                'status' => $order->status->value,
                'status_label' => $order->status->label(),
                'subtotal' => $order->subtotal,
                'shipping_cost' => $order->shipping_cost,
                'total' => $order->total,
                'notes' => $order->notes,
                'created_at' => $order->created_at?->toIso8601String(),
                'items' => $order->items->map(fn ($item): array => [
                    'id' => $item->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product_name,
                    'product_sku' => $item->product_sku,
                    'product_image' => $item->product_image,
                    'unit_price' => $item->unit_price,
                    'quantity' => $item->quantity,
                    'line_total' => $item->line_total,
                ]),
            ],
            'statuses' => OrderStatus::options(),
        ]);
    }

    public function updateStatus(UpdateOrderStatusRequest $request, Order $order): RedirectResponse
    {
        $newStatus = OrderStatus::from($request->string('status')->toString());
        $previousStatus = $order->status;

        if ($previousStatus === $newStatus) {
            return back();
        }

        DB::transaction(function () use ($order, $previousStatus, $newStatus): void {
            $order->load('items.product');

            if ($newStatus === OrderStatus::Cancelled) {
                foreach ($order->items as $item) {
                    $item->product?->increment('stock', $item->quantity);
                }
            } elseif ($previousStatus === OrderStatus::Cancelled) {
                foreach ($order->items as $item) {
                    if ($item->product && $item->product->stock >= $item->quantity) {
                        $item->product->decrement('stock', $item->quantity);
                    }
                }
            }

            $order->update(['status' => $newStatus]);
        });

        return back()->with('success', "Order {$order->order_number} marked as {$newStatus->label()}.");
    }
}
