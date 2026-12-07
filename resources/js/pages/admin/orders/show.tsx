import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, MapPin, Package } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import {
    formatOrderDate,
    formatPrice,
    statusColorClass,
} from '@/lib/format';
import {
    index as adminOrdersIndex,
    status as adminOrderStatus,
} from '@/routes/admin/orders';
import type { OrderData, StatusOption } from '@/types/store';

interface AdminOrderShowProps {
    order: OrderData;
    statuses: StatusOption[];
}

export default function AdminOrderShow({
    order,
    statuses,
}: AdminOrderShowProps) {
    function updateStatus(status: string) {
        router.patch(
            adminOrderStatus.url(order.id),
            { status },
            { preserveScroll: true },
        );
    }

    return (
        <StoreLayout activeNav="admin-orders">
            <Head title={`Manage ${order.order_number} — FenTec Store`} />

            <div className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
                    <div>
                        <Link
                            href={adminOrdersIndex()}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B7A76] hover:text-[#FF7300]"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to Orders
                        </Link>
                        <div className="mt-2 flex items-center gap-3">
                            <h1 className="text-2xl font-extrabold tracking-tight text-[#371712]">
                                {order.order_number}
                            </h1>
                            <span
                                className={`border px-2.5 py-0.5 text-xs font-bold uppercase ${statusColorClass(order.status)}`}
                            >
                                {order.status_label}
                            </span>
                        </div>
                        <p className="mt-1 text-xs text-[#8B7A76]">
                            Created {formatOrderDate(order.created_at)}
                        </p>
                    </div>

                    <div className="text-right">
                        <div className="text-xs font-bold text-[#8B7A76] uppercase">
                            Total Amount
                        </div>
                        <div className="text-2xl font-extrabold text-[#371712]">
                            {formatPrice(order.total)}
                        </div>
                    </div>
                </div>
            </div>

            <section className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
                {/* One-Click Flat Status Updater */}
                <div className="border border-[#E5DFDC] bg-white p-6">
                    <div className="text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                        Update Fulfillment Status
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-6">
                        {statuses.map((st) => (
                            <button
                                key={st.value}
                                type="button"
                                onClick={() => updateStatus(st.value)}
                                className={`border px-3 py-2 text-xs font-bold uppercase transition-colors ${
                                    order.status === st.value
                                        ? 'border-[#FF7300] bg-[#FF7300] text-white'
                                        : 'border-[#E5DFDC] bg-[#F8F8F8] text-[#371712] hover:border-[#FF7300]'
                                }`}
                            >
                                {st.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Customer & Shipping Info */}
                <div className="grid grid-cols-1 border border-[#E5DFDC] bg-white sm:grid-cols-2 divide-y divide-[#E5DFDC] sm:divide-x sm:divide-y-0">
                    <div className="p-6">
                        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <MapPin className="h-3.5 w-3.5" />
                            Customer & Delivery
                        </div>
                        <div className="mt-3 space-y-1 text-sm">
                            <div className="font-bold text-[#371712]">
                                {order.customer_name}
                            </div>
                            <div className="text-[#5A3D38]">
                                {order.customer_email}
                            </div>
                            <div className="text-[#5A3D38]">
                                {order.customer_phone}
                            </div>
                            <div className="pt-2 text-[#371712]">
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
                            Payment & Customer Notes
                        </div>
                        <div className="mt-3 space-y-1.5 text-sm">
                            <div>
                                <span className="text-[#8B7A76]">
                                    Payment:{' '}
                                </span>
                                <span className="font-semibold text-[#371712] capitalize">
                                    {order.payment_method.replaceAll('_', ' ')}
                                </span>
                            </div>
                            <div>
                                <span className="text-[#8B7A76]">Notes: </span>
                                <span className="text-[#5A3D38]">
                                    {order.notes || 'None'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Line Items */}
                <div className="border border-[#E5DFDC] bg-white">
                    <div className="border-b border-[#E5DFDC] bg-[#F8F8F8] px-6 py-3 text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                        Order Line Items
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
