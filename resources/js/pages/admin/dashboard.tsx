import { Head, Link, router } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowUpRight,
    ClipboardList,
    ExternalLink,
    Package,
    Plus,
    Power,
} from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { formatOrderDate, statusColorClass } from '@/lib/format';
import { useI18n } from '@/lib/i18n';
import { home } from '@/routes';
import {
    index as adminOrdersIndex,
    show as adminOrderShow,
} from '@/routes/admin/orders';
import {
    create as adminProductCreate,
    edit as adminProductEdit,
    index as adminProductsIndex,
    toggleActive as adminProductToggleActive,
} from '@/routes/admin/products';

interface AdminDashboardProps {
    metrics: {
        total_revenue: number;
        total_orders: number;
        pending_orders: number;
        active_products: number;
        total_products: number;
        low_stock_products: number;
        average_order_value: number;
    };
    statusBreakdown: Array<{
        value: string;
        label: string;
        count: number;
    }>;
    categoryBreakdown: Array<{
        value: string;
        label: string;
        total_models: number;
        active_models: number;
        total_stock: number;
    }>;
    recentOrders: Array<{
        id: number;
        order_number: string;
        customer_name: string;
        shipping_city: string;
        items_count: number;
        status: string;
        status_label: string;
        total: number;
        created_at: string | null;
    }>;
    attentionProducts: Array<{
        id: number;
        name: string;
        sku: string;
        category: string;
        price: number;
        stock: number;
        is_active: boolean;
        image: string;
    }>;
}

export default function AdminDashboard({
    metrics,
    statusBreakdown,
    categoryBreakdown,
    recentOrders,
    attentionProducts,
}: AdminDashboardProps) {
    const { t, price, categoryLabel, statusLabel } = useI18n();

    const maxStatusCount = Math.max(
        1,
        ...statusBreakdown.map((item) => item.count),
    );

    function handleQuickActivate(productId: number) {
        router.patch(
            adminProductToggleActive.url(productId),
            {},
            { preserveScroll: true },
        );
    }

    return (
        <StoreLayout activeNav="admin-dashboard">
            <Head title={`${t.admin.dashboardTitle} — FenTec Store`} />

            {/* Airy Top Header + Quick Action Pills + Soft Shadow KPI Grid */}
            <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-4 sm:px-8 lg:px-10">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <h1 className="text-3xl font-extrabold tracking-tight text-[#371712] sm:text-4xl">
                        {t.admin.dashboardTitle}
                    </h1>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-4 py-2.5 text-xs font-bold text-[#371712] uppercase transition-colors hover:bg-[#371712] hover:text-white"
                        >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {t.admin.viewStorefront}
                        </Link>
                        <Link
                            href={adminOrdersIndex()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-4 py-2.5 text-xs font-bold text-[#371712] uppercase transition-colors hover:bg-[#FFF3E8] hover:text-[#FF7300]"
                        >
                            <ClipboardList className="h-3.5 w-3.5" />
                            {t.admin.manageOrders}
                        </Link>
                        <Link
                            href={adminProductsIndex()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-4 py-2.5 text-xs font-bold text-[#371712] uppercase transition-colors hover:bg-[#FFF3E8] hover:text-[#FF7300]"
                        >
                            <Package className="h-3.5 w-3.5" />
                            {t.admin.manageProducts}
                        </Link>
                        <Link
                            href={adminProductCreate()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7300] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_8px_22px_-6px_rgba(255,115,0,0.45)] transition-colors hover:bg-[#CC5C00]"
                        >
                            <Plus className="h-4 w-4" />
                            {t.admin.addEbike}
                        </Link>
                    </div>
                </div>

                {/* 6-Metric Soft Shadow KPI Grid */}
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.totalRevenue}
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-[#371712]">
                            {price(metrics.total_revenue)}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.totalOrders}
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-[#371712]">
                            {metrics.total_orders}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.pendingOrders}
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-[#FF7300]">
                            {metrics.pending_orders}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.activeProducts}
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-[#15803D]">
                            {metrics.active_products}
                            <span className="text-sm font-semibold text-[#8B7A76]">
                                /{metrics.total_products}
                            </span>
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.lowStock}
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-[#C9302C]">
                            {metrics.low_stock_products}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.avgOrderValue}
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-[#371712]">
                            {price(metrics.average_order_value)}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-[1440px] space-y-8 px-6 py-6 sm:px-8 lg:px-10">
                {/* Breakdown Row */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="fentec-panel rounded-3xl p-7 lg:col-span-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-extrabold tracking-wider text-[#371712] uppercase">
                                {t.admin.orderStatusBreakdown}
                            </h2>
                            <Link
                                href={adminOrdersIndex()}
                                className="rounded-full bg-[#FFF3E8] px-3 py-1 text-xs font-bold text-[#FF7300] hover:bg-[#FF7300] hover:text-white"
                            >
                                {t.admin.viewAll}
                            </Link>
                        </div>

                        <div className="mt-6 space-y-4">
                            {statusBreakdown.map((item) => {
                                const widthPct = Math.round(
                                    (item.count / maxStatusCount) * 100,
                                );
                                return (
                                    <div key={item.value}>
                                        <div className="flex items-center justify-between text-xs font-bold">
                                            <span className="text-[#371712] uppercase">
                                                {statusLabel(
                                                    item.value,
                                                    item.label,
                                                )}
                                            </span>
                                            <span className="text-[#5A3D38]">
                                                {item.count}
                                            </span>
                                        </div>
                                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F2EFED]">
                                            <div
                                                className={`h-full rounded-full transition-all duration-300 ${
                                                    item.value === 'cancelled'
                                                        ? 'bg-[#C9302C]'
                                                        : item.value ===
                                                            'delivered'
                                                          ? 'bg-[#15803D]'
                                                          : 'bg-[#FF7300]'
                                                }`}
                                                style={{
                                                    width: `${item.count > 0 ? Math.max(8, widthPct) : 0}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="fentec-panel rounded-3xl p-7 lg:col-span-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-extrabold tracking-wider text-[#371712] uppercase">
                                {t.admin.categoryInventory}
                            </h2>
                            <Link
                                href={adminProductsIndex()}
                                className="rounded-full bg-[#FFF3E8] px-3 py-1 text-xs font-bold text-[#FF7300] hover:bg-[#FF7300] hover:text-white"
                            >
                                {t.admin.viewAll}
                            </Link>
                        </div>

                        <div className="mt-5 space-y-2.5">
                            {categoryBreakdown.map((cat) => (
                                <div
                                    key={cat.value}
                                    className="flex items-center justify-between rounded-2xl bg-[#F8F6F5] px-4 py-3 text-sm"
                                >
                                    <span className="font-bold text-[#371712]">
                                        {categoryLabel(cat.value, cat.label)}
                                    </span>
                                    <div className="flex items-center gap-3 text-xs">
                                        <span className="font-semibold text-[#5A3D38]">
                                            {cat.active_models}/
                                            {cat.total_models} {t.admin.models}
                                        </span>
                                        <span className="rounded-full bg-white px-3 py-1 font-bold text-[#371712] shadow-[0_4px_12px_-6px_rgba(55,23,18,0.12)]">
                                            {cat.total_stock}{' '}
                                            {t.admin.unitsInStock}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Row: Recent Orders + Inventory Alerts */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="fentec-panel rounded-3xl p-7 lg:col-span-7">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-extrabold tracking-wider text-[#371712] uppercase">
                                {t.admin.recentOrders}
                            </h2>
                            <Link
                                href={adminOrdersIndex()}
                                className="rounded-full bg-[#FFF3E8] px-3 py-1 text-xs font-bold text-[#FF7300] hover:bg-[#FF7300] hover:text-white"
                            >
                                {t.admin.viewAll}
                            </Link>
                        </div>

                        {recentOrders.length === 0 ? (
                            <div className="py-12 text-center text-sm text-[#8B7A76]">
                                {t.admin.noOrdersYet}
                            </div>
                        ) : (
                            <div className="mt-5 space-y-3">
                                {recentOrders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8F6F5]/80 p-4 transition-colors hover:bg-[#FFF9F4]"
                                    >
                                        <div>
                                            <Link
                                                href={adminOrderShow(order.id)}
                                                className="font-mono text-xs font-bold text-[#371712] hover:text-[#FF7300]"
                                            >
                                                {order.order_number}
                                            </Link>
                                            <div className="mt-0.5 text-xs text-[#5A3D38]">
                                                {order.customer_name} ·{' '}
                                                {order.shipping_city} ·{' '}
                                                {formatOrderDate(
                                                    order.created_at,
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${statusColorClass(order.status)}`}
                                            >
                                                {statusLabel(
                                                    order.status,
                                                    order.status_label,
                                                )}
                                            </span>
                                            <span className="text-sm font-extrabold text-[#371712]">
                                                {price(order.total)}
                                            </span>
                                            <Link
                                                href={adminOrderShow(order.id)}
                                                className="rounded-full bg-white p-2 text-[#371712] shadow-[0_4px_12px_-6px_rgba(55,23,18,0.14)] transition-colors hover:bg-[#FF7300] hover:text-white"
                                            >
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="fentec-panel rounded-3xl p-7 lg:col-span-5">
                        <div className="flex items-center justify-between">
                            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wider text-[#371712] uppercase">
                                <AlertTriangle className="h-4 w-4 text-[#FF7300]" />
                                {t.admin.inventoryAlerts}
                            </h2>
                            <Link
                                href={adminProductsIndex()}
                                className="rounded-full bg-[#FFF3E8] px-3 py-1 text-xs font-bold text-[#FF7300] hover:bg-[#FF7300] hover:text-white"
                            >
                                {t.admin.viewAll}
                            </Link>
                        </div>

                        {attentionProducts.length === 0 ? (
                            <div className="py-12 text-center text-sm text-[#8B7A76]">
                                {t.admin.allInventoryHealthy}
                            </div>
                        ) : (
                            <div className="mt-5 space-y-3">
                                {attentionProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex items-center justify-between gap-3 rounded-2xl bg-[#F8F6F5]/80 p-3.5"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_6px_16px_-10px_rgba(55,23,18,0.14)]">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-full w-full object-contain"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="truncate text-sm font-bold text-[#371712]">
                                                    {product.name}
                                                </div>
                                                <div className="text-xs text-[#8B7A76]">
                                                    {product.sku} ·{' '}
                                                    <span
                                                        className={
                                                            product.stock <= 5
                                                                ? 'font-bold text-[#C9302C]'
                                                                : ''
                                                        }
                                                    >
                                                        {product.stock}{' '}
                                                        {t.admin.units}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-1.5">
                                            {!product.is_active && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleQuickActivate(
                                                            product.id,
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 rounded-full bg-[#EEFBF2] px-3 py-1.5 text-[11px] font-bold text-[#15803D] uppercase hover:bg-[#15803D] hover:text-white"
                                                >
                                                    <Power className="h-3 w-3" />
                                                    {t.admin.activate}
                                                </button>
                                            )}
                                            <Link
                                                href={adminProductEdit(
                                                    product.id,
                                                )}
                                                className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#371712] uppercase shadow-[0_4px_12px_-6px_rgba(55,23,18,0.12)] hover:bg-[#FF7300] hover:text-white"
                                            >
                                                {t.admin.edit}
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
