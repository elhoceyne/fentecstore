import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, MapPin, Package } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { formatOrderDate, statusColorClass } from '@/lib/format';
import { useI18n } from '@/lib/i18n';
import { home } from '@/routes';
import type { OrderData } from '@/types/store';

interface OrderShowProps {
    order: OrderData;
}

const PROGRESS_STEPS = [
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
] as const;

export default function OrderShow({ order }: OrderShowProps) {
    const { t, price, statusLabel, paymentLabel } = useI18n();
    const activeIndex = PROGRESS_STEPS.indexOf(
        order.status as (typeof PROGRESS_STEPS)[number],
    );

    return (
        <StoreLayout activeNav="track">
            <Head
                title={`${t.track.orderPrefix} ${order.order_number} — FenTec Store`}
            />

            <section className="mx-auto max-w-5xl space-y-8 px-6 py-10 sm:px-8 lg:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-3.5 py-1.5 text-xs font-bold text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white"
                        >
                            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                            {t.track.returnCatalog}
                        </Link>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                            <h1 className="text-3xl font-extrabold tracking-tight text-[#371712]">
                                {t.track.orderPrefix} {order.order_number}
                            </h1>
                            <span
                                className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase ${statusColorClass(order.status)}`}
                            >
                                {statusLabel(order.status, order.status_label)}
                            </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#8B7A76]">
                            {t.track.placedOn}{' '}
                            {formatOrderDate(order.created_at)}
                        </p>
                    </div>
                    <div className="text-end">
                        <div className="text-xs font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.track.orderTotal}
                        </div>
                        <div className="text-3xl font-extrabold text-[#371712]">
                            {price(order.total)}
                        </div>
                    </div>
                </div>

                {/* Soft Progress Pills */}
                {order.status !== 'cancelled' && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                        {PROGRESS_STEPS.map((step, index) => {
                            const completed =
                                activeIndex >= 0 && index <= activeIndex;
                            return (
                                <div
                                    key={step}
                                    className={`rounded-2xl px-4 py-4 text-center transition-all ${
                                        completed
                                            ? 'bg-[#FFF4EB] shadow-[0_8px_22px_-10px_rgba(255,115,0,0.3)]'
                                            : 'bg-[#F7F5F4]'
                                    }`}
                                >
                                    <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase">
                                        {completed && (
                                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF7300]" />
                                        )}
                                        <span
                                            className={
                                                completed
                                                    ? 'text-[#371712]'
                                                    : 'text-[#8B7A76]'
                                            }
                                        >
                                            {statusLabel(step)}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Shipping & Payment Panels */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="fentec-panel rounded-3xl p-7">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <MapPin className="h-4 w-4" />
                            {t.track.customerShipping}
                        </div>
                        <div className="mt-4 space-y-1.5 text-sm text-[#371712]">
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

                    <div className="fentec-panel rounded-3xl p-7">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FF7300] uppercase">
                            <Package className="h-4 w-4" />
                            {t.track.paymentNotes}
                        </div>
                        <div className="mt-4 space-y-1.5 text-sm text-[#371712]">
                            <div>
                                <span className="text-[#8B7A76]">
                                    {t.track.method}:{' '}
                                </span>
                                <span className="font-semibold">
                                    {paymentLabel(order.payment_method)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[#8B7A76]">
                                    {t.track.delivery}:{' '}
                                </span>
                                <span className="font-semibold text-[#15803D]">
                                    {t.track.freeDirectDelivery}
                                </span>
                            </div>
                            {order.notes && (
                                <p className="pt-1 text-xs text-[#5A3D38]">
                                    {t.track.note}: {order.notes}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Ordered Vehicles */}
                <div className="fentec-panel rounded-3xl p-7">
                    <h2 className="text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                        {t.track.orderedVehicles}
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
