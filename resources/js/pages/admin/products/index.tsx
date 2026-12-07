import { Head, Link, router } from '@inertiajs/react';
import {
    ExternalLink,
    Pencil,
    Plus,
    Power,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import StoreLayout from '@/layouts/store-layout';
import { useI18n } from '@/lib/i18n';
import {
    create as adminProductCreate,
    destroy as adminProductDestroy,
    edit as adminProductEdit,
    index as adminProductsIndex,
    toggleActive as adminProductToggleActive,
} from '@/routes/admin/products';
import { show as productShow } from '@/routes/products';
import type { CategoryOption, StoreProduct } from '@/types/store';

interface AdminProductsIndexProps {
    products: StoreProduct[];
    stats: {
        total: number;
        active: number;
        inactive: number;
        low_stock: number;
    };
    categories: CategoryOption[];
    filters: {
        status: string;
        category: string;
        search: string;
    };
}

export default function AdminProductsIndex({
    products,
    stats,
    categories,
    filters,
}: AdminProductsIndexProps) {
    const { t, price, categoryLabel } = useI18n();
    const [search, setSearch] = useState(filters.search);

    function applyFilter(next: {
        status?: string;
        category?: string;
        search?: string;
    }) {
        const status = next.status ?? filters.status;
        const category = next.category ?? filters.category;
        const querySearch = next.search ?? search;

        const query: Record<string, string> = {};
        if (status && status !== 'all') query.status = status;
        if (category) query.category = category;
        if (querySearch) query.search = querySearch;

        router.get(
            adminProductsIndex.url({ query }),
            {},
            { preserveState: true, replace: true },
        );
    }

    function handleToggleActive(productId: number) {
        router.patch(
            adminProductToggleActive.url(productId),
            {},
            { preserveScroll: true },
        );
    }

    function handleDelete(product: StoreProduct) {
        if (!window.confirm(t.admin.confirmDelete)) {
            return;
        }

        router.delete(adminProductDestroy.url(product.id), {
            preserveScroll: true,
        });
    }

    return (
        <StoreLayout activeNav="admin-products">
            <Head title={`${t.admin.productsTitle} — FenTec Store`} />

            <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-4 sm:px-8 lg:px-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <h1 className="text-3xl font-extrabold tracking-tight text-[#371712]">
                        {t.admin.productsTitle}
                    </h1>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                applyFilter({ search });
                            }}
                            className="flex items-center rounded-full bg-[#F6F4F2] px-3.5 py-1 shadow-[0_6px_22px_-12px_rgba(55,23,18,0.12)] focus-within:bg-white focus-within:shadow-[0_10px_28px_-10px_rgba(255,115,0,0.22)]"
                        >
                            <Search className="h-4 w-4 text-[#8B7A76]" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={t.admin.searchProductsPlaceholder}
                                className="w-44 bg-transparent px-2.5 py-2 text-sm text-[#371712] placeholder-[#8B7A76] focus:outline-none"
                            />
                        </form>

                        <select
                            value={filters.category}
                            onChange={(e) =>
                                applyFilter({ category: e.target.value })
                            }
                            aria-label={t.admin.allCategories}
                            className="rounded-full bg-[#F6F4F2] px-4 py-2.5 text-sm font-semibold text-[#371712] focus:bg-white focus:outline-none"
                        >
                            <option value="">{t.admin.allCategories}</option>
                            {categories.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {categoryLabel(cat.value, cat.label)}
                                </option>
                            ))}
                        </select>

                        <Link
                            href={adminProductCreate()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7300] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_8px_22px_-6px_rgba(255,115,0,0.45)] transition-colors hover:bg-[#CC5C00]"
                        >
                            <Plus className="h-4 w-4" />
                            {t.admin.addEbike}
                        </Link>
                    </div>
                </div>

                {/* Soft Shadow KPI Strip */}
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.totalModels}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#371712]">
                            {stats.total}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.activeOnStore}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#15803D]">
                            {stats.active}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.inactiveHidden}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#8B7A76]">
                            {stats.inactive}
                        </div>
                    </div>
                    <div className="fentec-panel rounded-3xl p-5">
                        <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                            {t.admin.lowStock}
                        </div>
                        <div className="mt-1.5 text-2xl font-extrabold text-[#FF7300]">
                            {stats.low_stock}
                        </div>
                    </div>
                </div>

                {/* Status Filter Pills */}
                <div className="mt-7 flex items-center gap-2">
                    {[
                        {
                            value: 'all',
                            label: `${t.admin.all} (${stats.total})`,
                        },
                        {
                            value: 'active',
                            label: `${t.admin.active} (${stats.active})`,
                        },
                        {
                            value: 'inactive',
                            label: `${t.admin.inactive} (${stats.inactive})`,
                        },
                    ].map((tab) => (
                        <button
                            key={tab.value}
                            type="button"
                            onClick={() => applyFilter({ status: tab.value })}
                            className={`rounded-full px-4 py-2 text-xs font-bold uppercase transition-all ${
                                (filters.status || 'all') === tab.value
                                    ? 'bg-[#FF7300] text-white shadow-[0_8px_20px_-6px_rgba(255,115,0,0.45)]'
                                    : 'bg-[#F6F4F2] text-[#5A3D38] hover:text-[#371712]'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </section>

            {/* Soft Shadow Products Table */}
            <section className="mx-auto max-w-[1440px] px-6 py-6 sm:px-8 lg:px-10">
                <div className="fentec-panel overflow-x-auto rounded-3xl p-4 sm:p-6">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colVehicle}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colCategory}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colPrice}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colStock}
                                </th>
                                <th className="px-4 py-3 text-start">
                                    {t.admin.colVisibility}
                                </th>
                                <th className="px-4 py-3 text-end">
                                    {t.admin.colActions}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-14 text-center text-sm text-[#8B7A76]"
                                    >
                                        {t.admin.noProductsFound}
                                    </td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="transition-colors hover:bg-[#F8F6F5]/80"
                                    >
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3.5">
                                                <div className="flex h-12 w-18 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_6px_16px_-10px_rgba(55,23,18,0.16)]">
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="h-full w-full object-contain"
                                                    />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-[#371712]">
                                                        {product.name}
                                                    </div>
                                                    <div className="font-mono text-[11px] text-[#8B7A76]">
                                                        {product.sku}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-xs font-semibold text-[#5A3D38]">
                                            {categoryLabel(
                                                product.category,
                                                product.category_label,
                                            )}
                                        </td>
                                        <td className="px-4 py-4 font-extrabold text-[#371712]">
                                            {price(product.price)}
                                        </td>
                                        <td className="px-4 py-4">
                                            <span
                                                className={`text-xs font-bold ${
                                                    product.stock <= 5
                                                        ? 'text-[#C9302C]'
                                                        : 'text-[#371712]'
                                                }`}
                                            >
                                                {product.stock} {t.admin.units}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleToggleActive(
                                                        product.id,
                                                    )
                                                }
                                                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase transition-colors ${
                                                    product.is_active
                                                        ? 'bg-[#EEFBF2] text-[#15803D] hover:bg-[#15803D] hover:text-white'
                                                        : 'bg-[#F6F4F2] text-[#8B7A76] hover:bg-[#371712] hover:text-white'
                                                }`}
                                            >
                                                <Power className="h-3 w-3" />
                                                {product.is_active
                                                    ? t.admin.active
                                                    : t.admin.inactive}
                                            </button>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                {product.is_active && (
                                                    <Link
                                                        href={productShow(
                                                            product.slug,
                                                        )}
                                                        className="rounded-full bg-[#F6F4F2] p-2 text-[#5A3D38] transition-colors hover:bg-[#FFF3E8] hover:text-[#FF7300]"
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5" />
                                                    </Link>
                                                )}
                                                <Link
                                                    href={adminProductEdit(
                                                        product.id,
                                                    )}
                                                    className="rounded-full bg-[#F6F4F2] p-2 text-[#371712] transition-colors hover:bg-[#FFF3E8] hover:text-[#FF7300]"
                                                >
                                                    <Pencil className="h-3.5 w-3.5" />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(product)
                                                    }
                                                    className="rounded-full bg-[#F6F4F2] p-2 text-[#8B7A76] transition-colors hover:bg-[#FEF2F2] hover:text-[#C9302C]"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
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
