import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, MapPin, Package } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import {
    formatOrderDate,
    formatPrice,
    statusColorClass,
} from '@/lib/format';
import { home } from '@/routes';
import type { OrderData } from '@/types/store';

interface OrderShowProps {
    order: OrderData;
}

const PROGRESS_STEPS = [
    { key: 'pending', label: 'Pending' },
    { key: 'confirmed', label: 'Confirmed' },
    { key: 'processing', label: 'Processing' },
    { key: 'shipped', label: 'Shipped' },
    { key: 'delivered', label: 'Delivered' },
];

export default function OrderShow({ order }: OrderShowProps) {
    const activeIndex = PROGRESS_STEPS.findIndex(
        (step) => step.key === order.status,
    );

    return (
        <StoreLayout activeNav="track">
            <Head title={`Order ${order.order_number} — FenTec Store`} />

            <div className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
                    <div>
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B7A76] hover:text-[#FF7300]"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Return to E-Bike Catalog
                        </Link>
                        <div className="mt-2 flex items-center gap-3">
                            <h1 className="text-2xl font-extrabold tracking-tight text-[#371712]">
                                Order {order.order_number}
                            </h1>
                            <span
                                className={`border px-2.5 py-0.5 text-xs font-bold uppercase ${statusColorClass(order.status)}`}
                            >
                                {order.status_label}
                            </span>
                        </div>
                        <p className="mt-1 text-xs text-[#8B7A76]">
                            Placed on {formatOrderDate(order.created_at)}
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="text-xs font-bold tracking-wider text-[#8B7A76] uppercase">
                            Order Total
                        </div>
                        <div className="text-2xl font-extrabold text-[#371712]">
                            {formatPrice(order.total)}
                        </div>
                    </div>
                </div>
            </div>

            <section className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
                {/* Flat Status Progress Bar */}
                {order.status !== 'cancelled' && (
                    <div className="grid grid-cols-5 border border-[#E5DFDC] bg-white divide-x divide-[#E5DFDC]">
                        {PROGRESS_STEPS.map((step, index) => {
                            const completed =
                                activeIndex >= 0 && index <= activeIndex;
                            return (
                                <div
                                    key={step.key}
                                    className={`px-3 py-4 text-center ${
                                        completed
                                            ? 'border-b-2 border-b-[#FF7300] bg-[#FFFBF8]'
                                            : 'bg-white'
                                    }`}
                                >
                                    <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase">
                                        {completed && (
                                            <CheckCircle2 className="h-3.5 w-3.5 text-[#FF7300]" />
                                        )}
                                        <span
                                            className={
                                                completed
                                                    ? 'text-[#371712]'
                                                    : 'text-[#8B7A76]'
                                            }
                                        >
                                            {step.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Shipping & Payment Details */}
                <div className="grid grid-cols-1 border border-[#E5DFDC] bg-white sm:grid-cols-2 divide-y divide-[#E5DFDC] sm:divide-x sm:divide-y-0">
                    <div className="p-6">
                        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <MapPin className="h-3.5 w-3.5" />
                            Customer & Shipping
                        </div>
                        <div className="mt-3 space-y-1 text-sm text-[#371712]">
                            <div className="font-bold">
                                {order.customer_name}
                            </div>
                            <div className="text-[#5A3D38]">
                                {order.customer_email} · {order.customer_phone}
                            </div>
                            <div className="pt-1 text-[#5A3D38]">
                                {order.shipping_address}, {order.shipping_city}
                                {order.shipping_region
                                    ? `, ${order.shipping_region}`
                                    : ''}
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <Package className="h-3.5 w-3.5" />
                            Payment & Notes
                        </div>
                        <div className="mt-3 space-y-1 text-sm text-[#371712]">
                            <div>
                                <span className="text-[#8B7A76]">Method: </span>
                                <span className="font-semibold capitalize">
                                    {order.payment_method.replaceAll('_', ' ')}
                                </span>
                            </div>
                            <div>
                                <span className="text-[#8B7A76]">
                                    Delivery:{' '}
                                </span>
                                <span className="font-semibold text-[#15803D]">
                                    Free Direct Delivery
                                </span>
                            </div>
                            {order.notes && (
                                <p className="pt-1 text-xs text-[#5A3D38]">
                                    Note: {order.notes}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Line Items Table */}
                <div className="border border-[#E5DFDC] bg-white">
                    <div className="border-b border-[#E5DFDC] bg-[#F8F8F8] px-6 py-3 text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                        Ordered Vehicles
                    </div>
                    <div className="divide-y divide-[#E5DFDC]">
                        {(order.items ?? []).map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 px-6 py-4"
                            >
                                <div className="flex items-center gap-4">
                                    {item.product_image && (
                                        <div className="flex h-14 w-20 items-center justify-center border border-[#E5DFDC] bg-white p-1.5">
                                            <img
                                                src={item.product_image}
                                                alt={item.product_name}
                                                className="h-full w-full object-contain"
                                            />
                                        </div>
                                    )}
                                    <div>
                                        <div className="text-sm font-bold text-[#371712]">
                                            {item.product_name}
                                        </div>
                                        <div className="text-xs text-[#8B7A76]">
                                            {item.product_sku} ·{' '}
                                            {formatPrice(item.unit_price)} ×{' '}
                                            {item.quantity}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-sm font-extrabold text-[#371712]">
                                    {formatPrice(item.line_total)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
