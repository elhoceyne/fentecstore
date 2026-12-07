import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowUpRight,
    BatteryCharging,
    Gauge,
    Search,
    ShoppingBag,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import StoreLayout from '@/layouts/store-layout';
import { formatPrice } from '@/lib/format';
import { home } from '@/routes';
import { store as addToCartRoute } from '@/routes/cart/items';
import { show as productShow } from '@/routes/products';
import type { CategoryOption, StoreProduct } from '@/types/store';

interface StoreIndexProps {
    products: StoreProduct[];
    categories: CategoryOption[];
    totalActiveCount: number;
    filters: {
        category: string;
        search: string;
        sort: string;
    };
}

export default function StoreIndex({
    products,
    categories,
    totalActiveCount,
    filters,
}: StoreIndexProps) {
    const [search, setSearch] = useState(filters.search);
    const [addingId, setAddingId] = useState<number | null>(null);

    function applyFilter(next: {
        category?: string;
        search?: string;
        sort?: string;
    }) {
        const params = {
            category: next.category ?? filters.category,
            search: next.search ?? search,
            sort: next.sort ?? filters.sort,
        };

        const query: Record<string, string> = {};
        if (params.category) query.category = params.category;
        if (params.search) query.search = params.search;
        if (params.sort && params.sort !== 'featured') query.sort = params.sort;

        router.get(home.url({ query }), {}, { preserveState: true, replace: true });
    }

    function handleSearchSubmit(e: React.FormEvent) {
        e.preventDefault();
        applyFilter({ search });
    }

    function handleAddToCart(productId: number) {
        setAddingId(productId);
        router.post(
            addToCartRoute.url(),
            { product_id: productId, quantity: 1 },
            {
                preserveScroll: true,
                onFinish: () => setAddingId(null),
            },
        );
    }

    return (
        <StoreLayout activeNav="catalog">
            <Head title="FenTec Store — Electric Bikes & Mobility" />

            {/* Flat Top Catalog Toolbar */}
            <section className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#FF7300] uppercase">
                                <span className="inline-block h-1.5 w-1.5 bg-[#FF7300]" />
                                Direct Factory Store · {totalActiveCount} Active Models
                            </div>
                            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#371712] sm:text-3xl">
                                Electric Bikes & Urban Mobility
                            </h1>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            <form
                                onSubmit={handleSearchSubmit}
                                className="flex items-center border border-[#E5DFDC] bg-[#F8F8F8] focus-within:border-[#FF7300]"
                            >
                                <Search className="ml-3 h-4 w-4 text-[#8B7A76]" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search model or SKU..."
                                    className="w-full bg-transparent px-2.5 py-2 text-sm text-[#371712] placeholder-[#8B7A76] focus:outline-none sm:w-56"
                                />
                                <button
                                    type="submit"
                                    className="border-l border-[#E5DFDC] bg-white px-3 py-2 text-xs font-semibold text-[#371712] transition-colors hover:bg-[#FF7300] hover:text-white"
                                >
                                    Find
                                </button>
                            </form>

                            <select
                                value={filters.sort || 'featured'}
                                onChange={(e) =>
                                    applyFilter({ sort: e.target.value })
                                }
                                aria-label="Sort products"
                                className="border border-[#E5DFDC] bg-white px-3 py-2 text-sm font-medium text-[#371712] focus:border-[#FF7300] focus:outline-none"
                            >
                                <option value="featured">Sort: Featured</option>
                                <option value="price_asc">
                                    Price: Low to High
                                </option>
                                <option value="price_desc">
                                    Price: High to Low
                                </option>
                                <option value="newest">Newest Models</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Flat Category Filter Tabs */}
                <div className="border-t border-[#E5DFDC] bg-[#F8F8F8]">
                    <div className="mx-auto flex max-w-7xl items-center overflow-x-auto px-4 sm:px-6 lg:px-8">
                        <button
                            type="button"
                            onClick={() => applyFilter({ category: '' })}
                            className={`shrink-0 border-b-2 px-4 py-3 text-xs font-bold tracking-wide uppercase transition-colors ${
                                filters.category === ''
                                    ? 'border-[#FF7300] bg-white text-[#FF7300]'
                                    : 'border-transparent text-[#5A3D38] hover:text-[#371712]'
                            }`}
                        >
                            All ({totalActiveCount})
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                type="button"
                                onClick={() =>
                                    applyFilter({ category: cat.value })
                                }
                                className={`shrink-0 border-b-2 px-4 py-3 text-xs font-bold tracking-wide uppercase transition-colors ${
                                    filters.category === cat.value
                                        ? 'border-[#FF7300] bg-white text-[#FF7300]'
                                        : 'border-transparent text-[#5A3D38] hover:text-[#371712]'
                                }`}
                            >
                                {cat.label} ({cat.count ?? 0})
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flat Architectural Hairline Product Grid (Zero Floating Cards) */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {products.length === 0 ? (
                    <div className="border border-[#E5DFDC] bg-white px-6 py-16 text-center">
                        <p className="text-base font-semibold text-[#371712]">
                            No active e-bikes match your current filter.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch('');
                                applyFilter({ category: '', search: '', sort: 'featured' });
                            }}
                            className="mt-4 border border-[#FF7300] bg-[#FF7300] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#CC5C00]"
                        >
                            Reset Catalog Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 border-t border-l border-[#E5DFDC] sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => {
                            const outOfStock = product.stock <= 0;

                            return (
                                <article
                                    key={product.id}
                                    className="group flex flex-col border-r border-b border-[#E5DFDC] bg-white transition-colors hover:bg-[#FFFDFB]"
                                >
                                    {/* Top Metadata Bar */}
                                    <div className="flex items-center justify-between border-b border-[#E5DFDC] px-5 py-3 text-[11px] font-semibold tracking-wider uppercase">
                                        <span className="text-[#FF7300]">
                                            {product.category_label}
                                        </span>
                                        <span className="text-[#8B7A76]">
                                            {product.sku}
                                        </span>
                                    </div>

                                    {/* Pure Studio Image Stage */}
                                    <Link
                                        href={productShow(product.slug)}
                                        className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-white p-5"
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                        {product.compare_at_price && (
                                            <span className="absolute top-3 left-3 bg-[#FF7300] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                                                Save{' '}
                                                {formatPrice(
                                                    product.compare_at_price -
                                                        product.price,
                                                )}
                                            </span>
                                        )}
                                    </Link>

                                    {/* Flat Product Content */}
                                    <div className="flex flex-1 flex-col border-t border-[#E5DFDC] p-5">
                                        <div className="flex items-start justify-between gap-3">
                                            <Link
                                                href={productShow(product.slug)}
                                                className="text-lg font-bold tracking-tight text-[#371712] transition-colors hover:text-[#FF7300]"
                                            >
                                                {product.name}
                                            </Link>
                                            <div className="text-right">
                                                <div className="text-lg font-extrabold text-[#371712]">
                                                    {formatPrice(product.price)}
                                                </div>
                                                {product.compare_at_price && (
                                                    <div className="text-xs font-medium text-[#8B7A76] line-through">
                                                        {formatPrice(
                                                            product.compare_at_price,
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <p className="mt-2 line-clamp-2 text-sm text-[#5A3D38]">
                                            {product.short_description}
                                        </p>

                                        {/* Flat Spec Strip */}
                                        <div className="mt-4 grid grid-cols-3 divide-x divide-[#E5DFDC] border border-[#E5DFDC] bg-[#F8F8F8] text-center">
                                            <div className="px-2 py-2">
                                                <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-[#8B7A76] uppercase">
                                                    <BatteryCharging className="h-3 w-3 text-[#FF7300]" />
                                                    Range
                                                </div>
                                                <div className="mt-0.5 text-xs font-bold text-[#371712]">
                                                    {product.specs?.range_km
                                                        ? `${product.specs.range_km} km`
                                                        : '—'}
                                                </div>
                                            </div>
                                            <div className="px-2 py-2">
                                                <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-[#8B7A76] uppercase">
                                                    <Gauge className="h-3 w-3 text-[#FF7300]" />
                                                    Top Speed
                                                </div>
                                                <div className="mt-0.5 text-xs font-bold text-[#371712]">
                                                    {product.specs
                                                        ?.top_speed_kmh
                                                        ? `${product.specs.top_speed_kmh} km/h`
                                                        : '—'}
                                                </div>
                                            </div>
                                            <div className="px-2 py-2">
                                                <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-[#8B7A76] uppercase">
                                                    <Zap className="h-3 w-3 text-[#FF7300]" />
                                                    Stock
                                                </div>
                                                <div
                                                    className={`mt-0.5 text-xs font-bold ${
                                                        outOfStock
                                                            ? 'text-[#C9302C]'
                                                            : 'text-[#371712]'
                                                    }`}
                                                >
                                                    {outOfStock
                                                        ? 'Sold Out'
                                                        : `${product.stock} ready`}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Flat Action Row */}
                                        <div className="mt-5 grid grid-cols-2 gap-2 pt-1">
                                            <Link
                                                href={productShow(product.slug)}
                                                className="flex items-center justify-center gap-1.5 border border-[#371712] bg-white px-3 py-2.5 text-xs font-bold tracking-wider text-[#371712] uppercase transition-colors hover:bg-[#371712] hover:text-white"
                                            >
                                                Details
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </Link>
                                            <button
                                                type="button"
                                                disabled={
                                                    outOfStock ||
                                                    addingId === product.id
                                                }
                                                onClick={() =>
                                                    handleAddToCart(product.id)
                                                }
                                                className="flex items-center justify-center gap-1.5 border border-[#FF7300] bg-[#FF7300] px-3 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-[#CC5C00] hover:bg-[#CC5C00] disabled:cursor-not-allowed disabled:border-[#E5DFDC] disabled:bg-[#E5DFDC] disabled:text-[#8B7A76]"
                                            >
                                                <ShoppingBag className="h-3.5 w-3.5" />
                                                {addingId === product.id
                                                    ? 'Adding...'
                                                    : outOfStock
                                                      ? 'Out of Stock'
                                                      : 'Add to Cart'}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </StoreLayout>
    );
}
