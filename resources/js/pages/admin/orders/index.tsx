import { Head, Link, router } from '@inertiajs/react';
import { ArrowUpRight, Search } from 'lucide-react';
import { useState } from 'react';
import StoreLayout from '@/layouts/store-layout';
import {
    formatOrderDate,
    formatPrice,
    statusColorClass,
} from '@/lib/format';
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
            <Head title="Order Management — FenTec Store" />

            {/* Flat Header & KPI Bar */}
            <section className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <div className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                                Store Administration
                            </div>
                            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#371712]">
                                Order Management
                            </h1>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                applyFilter({ search });
                            }}
                            className="flex items-center border border-[#E5DFDC] bg-[#F8F8F8] focus-within:border-[#FF7300]"
                        >
                            <Search className="ml-3 h-4 w-4 text-[#8B7A76]" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Order #, customer, phone..."
                                className="w-full bg-transparent px-2.5 py-2 text-sm text-[#371712] placeholder-[#8B7A76] focus:outline-none sm:w-60"
                            />
                            <button
                                type="submit"
                                className="border-l border-[#E5DFDC] bg-white px-3 py-2 text-xs font-bold text-[#371712] hover:bg-[#FF7300] hover:text-white"
                            >
                                Search
                            </button>
                        </form>
                    </div>
                </div>

                {/* Flat Hairline Metrics Strip */}
                <div className="border-t border-[#E5DFDC]">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#E5DFDC] sm:grid-cols-5 sm:divide-x sm:divide-y-0">
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Total Orders
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#371712]">
                                {stats.total_orders}
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Pending
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#FF7300]">
                                {stats.pending}
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Active Fulfillment
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#371712]">
                                {stats.active}
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Delivered
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#15803D]">
                                {stats.delivered}
                            </div>
                        </div>
                        <div className="col-span-2 px-6 py-4 sm:col-span-1">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Net Revenue
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#371712]">
                                {formatPrice(stats.revenue)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Flat Status Tabs */}
                <div className="border-t border-[#E5DFDC] bg-[#F8F8F8]">
                    <div className="mx-auto flex max-w-7xl items-center overflow-x-auto px-4 sm:px-6 lg:px-8">
                        <button
                            type="button"
                            onClick={() => applyFilter({ status: 'all' })}
                            className={`shrink-0 border-b-2 px-4 py-3 text-xs font-bold uppercase ${
                                filters.status === 'all' || !filters.status
                                    ? 'border-[#FF7300] bg-white text-[#FF7300]'
                                    : 'border-transparent text-[#5A3D38] hover:text-[#371712]'
                            }`}
                        >
                            All Orders
                        </button>
                        {statuses.map((st) => (
                            <button
                                key={st.value}
                                type="button"
                                onClick={() =>
                                    applyFilter({ status: st.value })
                                }
                                className={`shrink-0 border-b-2 px-4 py-3 text-xs font-bold uppercase ${
                                    filters.status === st.value
                                        ? 'border-[#FF7300] bg-white text-[#FF7300]'
                                        : 'border-transparent text-[#5A3D38] hover:text-[#371712]'
                                }`}
                            >
                                {st.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flat Orders Table */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="overflow-x-auto border border-[#E5DFDC] bg-white">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="border-b border-[#E5DFDC] bg-[#F8F8F8] text-[11px] font-bold tracking-wider text-[#5A3D38] uppercase">
                                <th className="px-5 py-3.5">Order #</th>
                                <th className="px-5 py-3.5">Customer</th>
                                <th className="px-5 py-3.5">City</th>
                                <th className="px-5 py-3.5">Items</th>
                                <th className="px-5 py-3.5">Total</th>
                                <th className="px-5 py-3.5">Status</th>
                                <th className="px-5 py-3.5 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5DFDC]">
                            {orders.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-5 py-12 text-center text-sm text-[#8B7A76]"
                                    >
                                        No orders found matching your criteria.
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr
                                        key={order.id}
                                        className="transition-colors hover:bg-[#FFFDFB]"
                                    >
                                        <td className="px-5 py-4">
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
                                        <td className="px-5 py-4">
                                            <div className="font-semibold text-[#371712]">
                                                {order.customer_name}
                                            </div>
                                            <div className="text-xs text-[#8B7A76]">
                                                {order.customer_phone}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-xs font-medium text-[#5A3D38]">
                                            {order.shipping_city}
                                        </td>
                                        <td className="px-5 py-4 text-xs font-bold text-[#371712]">
                                            {order.items_count ?? 0}
                                        </td>
                                        <td className="px-5 py-4 font-extrabold text-[#371712]">
                                            {formatPrice(order.total)}
                                        </td>
                                        <td className="px-5 py-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        order.id,
                                                        e.target.value,
                                                    )
                                                }
                                                aria-label={`Status for ${order.order_number}`}
                                                className={`border px-2.5 py-1 text-xs font-bold uppercase focus:outline-none ${statusColorClass(order.status)}`}
                                            >
                                                {statuses.map((st) => (
                                                    <option
                                                        key={st.value}
                                                        value={st.value}
                                                    >
                                                        {st.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <Link
                                                href={adminOrderShow(order.id)}
                                                className="inline-flex items-center gap-1 border border-[#E5DFDC] bg-white px-3 py-1.5 text-xs font-bold text-[#371712] uppercase transition-colors hover:border-[#FF7300] hover:text-[#FF7300]"
                                            >
                                                View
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
