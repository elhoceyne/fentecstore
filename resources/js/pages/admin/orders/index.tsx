import { Head, Link, router } from '@inertiajs/react';
import { ArrowUpRight, Search } from 'lucide-react';
import { useState } from 'react';
import StoreLayout from '@/layouts/store-layout';
import { formatOrderDate, statusColorClass } from '@/lib/format';
import { useI18n } from '@/lib/i18n';
import {
    index as adminOrdersIndex,
    show as adminOrderShow,
    status as adminOrderStatus,
} from '@/routes/admin/orders';
import type { OrderData, StatusOption } from '@/types/store';

interface AdminOrdersIndexProps {
    orders: OrderData[];
    stats: {
        total_orders: number;
        pending: number;
        active: number;
        delivered: number;
        revenue: number;
    };
    statuses: StatusOption[];
    filters: {
        status: string;
        search: string;
    };
}

export default function AdminOrdersIndex({
    orders,
    stats,
    statuses,
    filters,
}: AdminOrdersIndexProps) {
    const { t, price, statusLabel } = useI18n();
    const [search, setSearch] = useState(filters.search);

    function applyFilter(next: { status?: string; search?: string }) {
        const status = next.status ?? filters.status;
        const querySearch = next.search ?? search;

        const query: Record<string, string> = {};
        if (status && status !== 'all') query.status = status;
        if (querySearch) query.search = querySearch;

        router.get(
            adminOrdersIndex.url({ query }),
            {},
            { preserveState: true, replace: true },
        );
    }

    function handleStatusChange(orderId: number, status: string) {
        router.patch(
            adminOrderStatus.url(orderId),
            { status },
            { preserveScroll: true },
        );
    }

    return (
        <StoreLayout activeNav="admin-orders">
            <Head title={`${t.admin.ordersTitle} — FenTec Store`} />

            <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-4 sm:px-8 lg:px-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <h1 className="text-3xl font-extrabold tracking-tight text-[#371712]">
                        {t.admin.ordersTitle}
                    </h1>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            applyFilter({ search });
                        }}
                        className="flex items-center rounded-full bg-[#F6F4F2] p-1 shadow-[0_6px_22px_-12px_rgba(55,23,18,0.12)] focus-within:bg-white focus-within:shadow-[0_10px_28px_-10px_rgba(255,115,0,0.22)]"
                    >
                        <Search className="ms-3.5 h-4 w-4 text-[#8B7A76]" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={t.admin.searchOrdersPlaceholder}
                            className="w-full bg-transparent px-3 py-2 text-sm text-[#371712] placeholder-[#8B7A76] focus:outline-none sm:w-60"
                        />
                        <button
                            type="submit"
                            className="rounded-full bg-[#371712] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FF7300]"
                        >
                            {t.admin.search}
                        </button>
                    </form>
                </div>

                {/* Soft Shadow KPI Strip */}
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.totalOrders}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#371712]">
                            {stats.total_orders}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.statuses.pending}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#FF7300]">
                            {stats.pending}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.activeFulfillment}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#371712]">
                            {stats.active}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.delivered}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#15803D]">
                            {stats.delivered}
                        </div>
                    </div>
                    <div className="fentec-panel col-span-2 rounded-3xl p-5 sm:col-span-1">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.netRevenue}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#371712]">
                            {price(stats.revenue)}
                        </div>
                    </div>
                </div>

                {/* Status Filter Pills */}
                <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2">
                    <button
                        type="button"
                        onClick={() => applyFilter({ status: 'all' })}
                        className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase transition-all ${
                            filters.status === 'all' || !filters.status
                                ? 'bg-[#FF7300] text-white shadow-[0_8px_20px_-6px_rgba(255,115,0,0.45)]'
                                : 'bg-[#F6F4F2] text-[#5A3D38] hover:text-[#371712]'
                        }`}
                    >
                        {t.statuses.all}
                    </button>
                    {statuses.map((st) => (
                        <button
                            key={st.value}
                            type="button"
                            onClick={() => applyFilter({ status: st.value })}
                            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase transition-all ${
                                filters.status === st.value
                                    ? 'bg-[#FF7300] text-white shadow-[0_8px_20px_-6px_rgba(255,115,0,0.45)]'
                                    : 'bg-[#F6F4F2] text-[#5A3D38] hover:text-[#371712]'
                            }`}
                        >
                            {statusLabel(st.value, st.label)}
                        </button>
                    ))}
                </div>
            </section>

            {/* Soft Shadow Orders Table */}
            <section className="mx-auto max-w-[1440px] px-6 py-6 sm:px-8 lg:px-10">
                <div className="fentec-panel overflow-x-auto rounded-3xl p-4 sm:p-6">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colOrder}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colCustomer}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colCity}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colItems}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colTotal}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colStatus}
                                </th>
                                <th className="px-4 py-3 text-end">
                                    {t.admin.colActions}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-4 py-14 text-center text-sm text-[#8B7A76]"
                                    >
                                        {t.admin.noOrdersMatch}
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr
                                        key={order.id}
                                        className="rounded-2xl transition-colors hover:bg-[#F8F6F5]/80"
                                    >
                                        <td className="px-4 py-4">
                                            <Link
                                                href={adminOrderShow(order.id)}
                                                className="font-mono text-xs font-bold text-[#371712] hover:text-[#FF7300]"
                                            >
                                                {order.order_number}
                                            </Link>
                                            <div className="mt-0.5 text-[11px] text-[#8B7A76]">
                                                {formatOrderDate(
                                                    order.created_at,
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="font-semibold text-[#371712]">
                                                {order.customer_name}
                                            </div>
                                            <div className="text-xs text-[#8B7A76]">
                                                {order.customer_phone}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-xs font-medium text-[#5A3D38]">
                                            {order.shipping_city}
                                        </td>
                                        <td className="px-4 py-4 text-xs font-bold text-[#371712]">
                                            {order.items_count ?? 0}
                                        </td>
                                        <td className="px-4 py-4 font-extrabold text-[#371712]">
                                            {price(order.total)}
                                        </td>
                                        <td className="px-4 py-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        order.id,
                                                        e.target.value,
                                                    )
                                                }
                                                aria-label={order.order_number}
                                                className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase focus:outline-none ${statusColorClass(order.status)}`}
                                            >
                                                {statuses.map((st) => (
                                                    <option
                                                        key={st.value}
                                                        value={st.value}
                                                    >
                                                        {statusLabel(
                                                            st.value,
                                                            st.label,
                                                        )}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-4 py-4 text-end">
                                            <Link
                                                href={adminOrderShow(order.id)}
                                                className="inline-flex items-center gap-1 rounded-full bg-[#F6F4F2] px-3.5 py-2 text-xs font-bold text-[#371712] uppercase transition-colors hover:bg-[#FF7300] hover:text-white"
                                            >
                                                {t.admin.view}
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </StoreLayout>
    );
}
