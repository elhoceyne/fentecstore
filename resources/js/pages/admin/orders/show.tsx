import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, MapPin, Package } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { formatOrderDate, statusColorClass } from '@/lib/format';
import { useI18n } from '@/lib/i18n';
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
    const { t, price, statusLabel, paymentLabel } = useI18n();

    function updateStatus(status: string) {
        router.patch(
            adminOrderStatus.url(order.id),
            { status },
            { preserveScroll: true },
        );
    }

    return (
        <StoreLayout activeNav="admin-orders">
            <Head title={`${order.order_number} — FenTec Store`} />

            <section className="mx-auto max-w-5xl space-y-8 px-6 py-10 sm:px-8 lg:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link
                            href={adminOrdersIndex()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-3.5 py-1.5 text-xs font-bold text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white"
                        >
                            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                            {t.admin.backToOrders}
                        </Link>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                            <h1 className="text-3xl font-extrabold tracking-tight text-[#371712]">
                                {order.order_number}
                            </h1>
                            <span
                                className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase ${statusColorClass(order.status)}`}
                            >
                                {statusLabel(order.status, order.status_label)}
                            </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#8B7A76]">
                            {t.admin.created}{' '}
                            {formatOrderDate(order.created_at)}
                        </p>
                    </div>

                    <div className="text-end">
                        <div className="text-xs font-bold text-[#8B7A76] uppercase">
                            {t.admin.totalAmount}
                        </div>
                        <div className="text-3xl font-extrabold text-[#371712]">
                            {price(order.total)}
                        </div>
                    </div>
                </div>

                {/* One-Click Rounded Status Pills */}
                <div className="fentec-panel rounded-3xl p-7">
                    <div className="text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                        {t.admin.updateFulfillmentStatus}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-6">
                        {statuses.map((st) => (
                            <button
                                key={st.value}
                                type="button"
                                onClick={() => updateStatus(st.value)}
                                className={`rounded-full px-3 py-2.5 text-xs font-bold uppercase transition-all ${
                                    order.status === st.value
                                        ? 'bg-[#FF7300] text-white shadow-[0_8px_20px_-6px_rgba(255,115,0,0.45)]'
                                        : 'bg-[#F6F4F2] text-[#371712] hover:bg-[#FFF3E8] hover:text-[#FF7300]'
                                }`}
                            >
                                {statusLabel(st.value, st.label)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Customer & Shipping Info */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="fentec-panel rounded-3xl p-7">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <MapPin className="h-4 w-4" />
                            {t.admin.customerDelivery}
                        </div>
                        <div className="mt-4 space-y-1.5 text-sm">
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

                    <div className="fentec-panel rounded-3xl p-7">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <Package className="h-4 w-4" />
                            {t.admin.paymentCustomerNotes}
                        </div>
                        <div className="mt-4 space-y-1.5 text-sm">
                            <div>
                                <span className="text-[#8B7A76]">
                                    {t.track.method}:{' '}
                                </span>
                                <span className="font-semibold text-[#371712]">
                                    {paymentLabel(order.payment_method)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[#8B7A76]">
                                    {t.track.note}:{' '}
                                </span>
                                <span className="text-[#5A3D38]">
                                    {order.notes || t.admin.none}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Line Items */}
                <div className="fentec-panel rounded-3xl p-7">
                    <h2 className="text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                        {t.admin.orderLineItems}
                    </h2>
                    <div className="mt-5 space-y-3">
                        {(order.items ?? []).map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 rounded-2xl bg-[#F8F6F5] p-4"
                            >
                                <div className="flex items-center gap-4">
                                    {item.product_image && (
                                        <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_6px_16px_-10px_rgba(55,23,18,0.14)]">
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
                                            {price(item.unit_price)} ×{' '}
                                            {item.quantity}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-sm font-extrabold text-[#371712]">
                                    {price(item.line_total)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
