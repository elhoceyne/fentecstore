<?php

namespace App\Http\Controllers;

use App\Enums\OrderStatus;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderTrackingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('store/track-order');
    }

    public function lookup(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'order_number' => ['required', 'string', 'max:40'],
        ]);

        $orderNumber = strtoupper(trim($validated['order_number']));
        $order = Order::query()->where('order_number', $orderNumber)->first();

        if (! $order) {
            return back()->withErrors([
                'order_number' => 'No order found with that reference number.',
            ]);
        }

        return redirect()->route('orders.show', $order);
    }

    public function show(Order $order): Response
    {
        $order->load('items');

        return Inertia::render('store/order-show', [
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
}
