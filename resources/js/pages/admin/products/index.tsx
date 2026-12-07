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
import { formatPrice } from '@/lib/format';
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
        if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
            return;
        }

        router.delete(adminProductDestroy.url(product.id), {
            preserveScroll: true,
        });
    }

    return (
        <StoreLayout activeNav="admin-products">
            <Head title="Product Management — FenTec Store" />

            <section className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <div className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                                Store Administration
                            </div>
                            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#371712]">
                                Products & Active Inventory
                            </h1>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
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
                                    placeholder="Name or SKU..."
                                    className="w-44 bg-transparent px-2.5 py-2 text-sm text-[#371712] placeholder-[#8B7A76] focus:outline-none"
                                />
                            </form>

                            <select
                                value={filters.category}
                                onChange={(e) =>
                                    applyFilter({ category: e.target.value })
                                }
                                aria-label="Filter by category"
                                className="border border-[#E5DFDC] bg-white px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:outline-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>

                            <Link
                                href={adminProductCreate()}
                                className="inline-flex items-center gap-1.5 border border-[#FF7300] bg-[#FF7300] px-4 py-2 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#CC5C00]"
                            >
                                <Plus className="h-4 w-4" />
                                Add E-Bike
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Flat Hairline Stats */}
                <div className="border-t border-[#E5DFDC]">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#E5DFDC] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Total Models
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#371712]">
                                {stats.total}
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Active on Store
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#15803D]">
                                {stats.active}
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Inactive / Hidden
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#8B7A76]">
                                {stats.inactive}
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="text-[11px] font-bold tracking-wider text-[#8B7A76] uppercase">
                                Low Stock (&le;5)
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-[#FF7300]">
                                {stats.low_stock}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Filter Tabs */}
                <div className="border-t border-[#E5DFDC] bg-[#F8F8F8]">
                    <div className="mx-auto flex max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                        {[
                            { value: 'all', label: `All (${stats.total})` },
                            {
                                value: 'active',
                                label: `Active (${stats.active})`,
                            },
                            {
                                value: 'inactive',
                                label: `Inactive (${stats.inactive})`,
                            },
                        ].map((tab) => (
                            <button
                                key={tab.value}
                                type="button"
                                onClick={() =>
                                    applyFilter({ status: tab.value })
                                }
                                className={`border-b-2 px-4 py-3 text-xs font-bold uppercase ${
                                    (filters.status || 'all') === tab.value
                                        ? 'border-[#FF7300] bg-white text-[#FF7300]'
                                        : 'border-transparent text-[#5A3D38] hover:text-[#371712]'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flat Products Table */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="overflow-x-auto border border-[#E5DFDC] bg-white">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="border-b border-[#E5DFDC] bg-[#F8F8F8] text-[11px] font-bold tracking-wider text-[#5A3D38] uppercase">
                                <th className="px-5 py-3.5">Vehicle</th>
                                <th className="px-5 py-3.5">Category</th>
                                <th className="px-5 py-3.5">Price</th>
                                <th className="px-5 py-3.5">Stock</th>
                                <th className="px-5 py-3.5">Visibility</th>
                                <th className="px-5 py-3.5 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5DFDC]">
                            {products.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-5 py-12 text-center text-sm text-[#8B7A76]"
                                    >
                                        No products found.
                                    </td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="transition-colors hover:bg-[#FFFDFB]"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3.5">
                                                <div className="flex h-12 w-16 shrink-0 items-center justify-center border border-[#E5DFDC] bg-white p-1">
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
                                        <td className="px-5 py-4 text-xs font-semibold text-[#5A3D38]">
                                            {product.category_label}
                                        </td>
                                        <td className="px-5 py-4 font-extrabold text-[#371712]">
                                            {formatPrice(product.price)}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`text-xs font-bold ${
                                                    product.stock <= 5
                                                        ? 'text-[#C9302C]'
                                                        : 'text-[#371712]'
                                                }`}
                                            >
                                                {product.stock} units
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleToggleActive(
                                                        product.id,
                                                    )
                                                }
                                                className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-bold uppercase transition-colors ${
                                                    product.is_active
                                                        ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D] hover:bg-[#DCFCE7]'
                                                        : 'border-[#E5DFDC] bg-[#F8F8F8] text-[#8B7A76] hover:border-[#371712] hover:text-[#371712]'
                                                }`}
                                            >
                                                <Power className="h-3 w-3" />
                                                {product.is_active
                                                    ? 'Active'
                                                    : 'Inactive'}
                                            </button>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                {product.is_active && (
                                                    <Link
                                                        href={productShow(
                                                            product.slug,
                                                        )}
                                                        title="View on storefront"
                                                        className="border border-[#E5DFDC] bg-white p-1.5 text-[#5A3D38] hover:border-[#FF7300] hover:text-[#FF7300]"
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5" />
                                                    </Link>
                                                )}
                                                <Link
                                                    href={adminProductEdit(
                                                        product.id,
                                                    )}
                                                    title="Edit product"
                                                    className="border border-[#E5DFDC] bg-white p-1.5 text-[#371712] hover:border-[#FF7300] hover:text-[#FF7300]"
                                                >
                                                    <Pencil className="h-3.5 w-3.5" />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(product)
                                                    }
                                                    title="Delete product"
                                                    className="border border-[#E5DFDC] bg-white p-1.5 text-[#8B7A76] hover:border-[#C9302C] hover:text-[#C9302C]"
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
