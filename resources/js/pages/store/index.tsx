import { Head, Link, router, usePage } from '@inertiajs/react';
import { Check, Heart, Search, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductImageCarousel from '@/components/product-image-carousel';
import StoreLayout from '@/layouts/store-layout';
import { useI18n } from '@/lib/i18n';
import { home } from '@/routes';
import {
    destroy as removeFromCartRoute,
    store as addToCartRoute,
} from '@/routes/cart/items';
import { show as productShow } from '@/routes/products';
import type {
    CategoryOption,
    SharedStoreProps,
    StoreProduct,
} from '@/types/store';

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

const FAVORITES_KEY = 'fentec_favorites';

export default function StoreIndex({
    products,
    categories,
    totalActiveCount,
    filters,
}: StoreIndexProps) {
    const { cartProductIds = [] } = usePage<SharedStoreProps>().props;
    const { t, price, categoryLabel } = useI18n();
    const [search, setSearch] = useState(filters.search);
    const [busyId, setBusyId] = useState<number | null>(null);
    const [favorites, setFavorites] = useState<number[]>([]);

    useEffect(() => {
        try {
            const stored = window.localStorage.getItem(FAVORITES_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setFavorites(parsed.map(Number));
                }
            }
        } catch {
            // Ignore storage errors
        }
    }, []);

    function toggleFavorite(productId: number) {
        setFavorites((prev) => {
            const next = prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId];
            try {
                window.localStorage.setItem(
                    FAVORITES_KEY,
                    JSON.stringify(next),
                );
            } catch {
                // Ignore storage errors
            }
            return next;
        });
    }

    function toggleCart(product: StoreProduct) {
        if (product.stock <= 0 && !cartProductIds.includes(product.id)) {
            return;
        }

        setBusyId(product.id);

        if (cartProductIds.includes(product.id)) {
            router.delete(removeFromCartRoute.url(product.id), {
                preserveScroll: true,
                onFinish: () => setBusyId(null),
            });
            return;
        }

        router.post(
            addToCartRoute.url(),
            { product_id: product.id, quantity: 1 },
            {
                preserveScroll: true,
                onFinish: () => setBusyId(null),
            },
        );
    }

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

    return (
        <StoreLayout activeNav="catalog">
            <Head title={`FenTec Store — ${t.store.title}`} />

            {/* Responsive Catalog Header & Controls */}
            <section className="mx-auto max-w-[1440px] px-5 pt-8 pb-4 sm:px-8 lg:px-12 2xl:px-16">
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#371712] sm:text-3xl xl:text-4xl">
                        {t.store.title}
                    </h1>

                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                        <form
                            onSubmit={handleSearchSubmit}
                            className="flex items-center rounded-full bg-[#F6F4F2] p-1 shadow-[0_6px_20px_-12px_rgba(55,23,18,0.10)] transition-shadow focus-within:bg-white focus-within:shadow-[0_10px_28px_-10px_rgba(255,115,0,0.20)]"
                        >
                            <Search className="ms-3 h-4 w-4 text-[#8B7A76]" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={t.store.searchPlaceholder}
                                className="w-full bg-transparent px-2.5 py-1.5 text-sm text-[#371712] placeholder-[#8B7A76] focus:outline-none sm:w-52"
                            />
                            <button
                                type="submit"
                                className="rounded-full bg-[#371712] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#FF7300]"
                            >
                                {t.store.find}
                            </button>
                        </form>

                        <select
                            value={filters.sort || 'featured'}
                            onChange={(e) =>
                                applyFilter({ sort: e.target.value })
                            }
                            aria-label={t.store.sortFeatured}
                            className="rounded-full bg-[#F6F4F2] px-4 py-2.5 text-xs font-bold text-[#371712] shadow-[0_6px_20px_-12px_rgba(55,23,18,0.10)] focus:bg-white focus:outline-none"
                        >
                            <option value="featured">
                                {t.store.sortFeatured}
                            </option>
                            <option value="price_asc">
                                {t.store.sortPriceAsc}
                            </option>
                            <option value="price_desc">
                                {t.store.sortPriceDesc}
                            </option>
                            <option value="newest">
                                {t.store.sortNewest}
                            </option>
                        </select>
                    </div>
                </div>

                {/* Soft Rounded Category Pills */}
                <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
                    <button
                        type="button"
                        onClick={() => applyFilter({ category: '' })}
                        className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                            filters.category === ''
                                ? 'bg-[#FF7300] text-white shadow-[0_6px_18px_-6px_rgba(255,115,0,0.45)]'
                                : 'bg-[#F6F4F2] text-[#5A3D38] hover:bg-[#EFECE9] hover:text-[#371712]'
                        }`}
                    >
                        {t.categories.all} ({totalActiveCount})
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.value}
                            type="button"
                            onClick={() =>
                                applyFilter({ category: cat.value })
                            }
                            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                                filters.category === cat.value
                                    ? 'bg-[#FF7300] text-white shadow-[0_6px_18px_-6px_rgba(255,115,0,0.45)]'
                                    : 'bg-[#F6F4F2] text-[#5A3D38] hover:bg-[#EFECE9] hover:text-[#371712]'
                            }`}
                        >
                            {categoryLabel(cat.value, cat.label)} (
                            {cat.count ?? 0})
                        </button>
                    ))}
                </div>
            </section>

            {/* Minimal White-Ocean Product Grid — Floating Image + Clean Title, DZD Price, Favorite & Cart Toggles */}
            <section className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-12 2xl:px-16">
                {products.length === 0 ? (
                    <div className="fentec-panel rounded-3xl px-8 py-20 text-center">
                        <p className="text-base font-semibold text-[#371712]">
                            {t.store.noProducts}
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch('');
                                applyFilter({
                                    category: '',
                                    search: '',
                                    sort: 'featured',
                                });
                            }}
                            className="mt-5 rounded-full bg-[#FF7300] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_8px_20px_-6px_rgba(255,115,0,0.45)] transition-colors hover:bg-[#CC5C00]"
                        >
                            {t.store.resetFilters}
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3 2xl:grid-cols-4">
                        {products.map((product) => {
                            const outOfStock = product.stock <= 0;
                            const isFav = favorites.includes(product.id);
                            const inCart = cartProductIds.includes(product.id);

                            return (
                                <article
                                    key={product.id}
                                    className="group flex flex-col px-2 sm:px-3"
                                >
                                    {/* Floating Rounded Studio Carousel */}
                                    <ProductImageCarousel
                                        images={
                                            product.gallery &&
                                            product.gallery.length > 0
                                                ? product.gallery
                                                : [product.image]
                                        }
                                        alt={product.name}
                                        href={productShow(product.slug)}
                                        autoPlayOnHover
                                        badge={
                                            product.compare_at_price ? (
                                                <span className="pointer-events-none absolute top-3.5 start-3.5 z-10 rounded-full bg-[#FF7300] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-[0_6px_14px_-4px_rgba(255,115,0,0.45)]">
                                                    {t.store.save}{' '}
                                                    {price(
                                                        product.compare_at_price -
                                                            product.price,
                                                    )}
                                                </span>
                                            ) : null
                                        }
                                    />

                                    {/* Clean Title + DZD Price + Two Always-Visible Balanced Icon Toggles */}
                                    <div className="flex items-start justify-between gap-3 px-2 pt-4">
                                        <div className="min-w-0 flex-1">
                                            <Link
                                                href={productShow(product.slug)}
                                                className="block truncate text-base font-extrabold tracking-tight text-[#371712] transition-colors hover:text-[#FF7300] sm:text-lg"
                                            >
                                                {product.name}
                                            </Link>
                                            <div className="mt-1 flex flex-wrap items-baseline gap-2">
                                                <span className="text-base font-extrabold text-[#371712]">
                                                    {price(product.price)}
                                                </span>
                                                {product.compare_at_price && (
                                                    <span className="text-xs font-medium text-[#8B7A76] line-through">
                                                        {price(
                                                            product.compare_at_price,
                                                        )}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Always-Visible Favorite & Cart Icon Toggles */}
                                        <div className="flex shrink-0 items-center gap-2 pt-0.5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleFavorite(product.id)
                                                }
                                                aria-label={`Favorite ${product.name}`}
                                                aria-pressed={isFav}
                                                data-favorite-toggle={
                                                    product.id
                                                }
                                                className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ${
                                                    isFav
                                                        ? 'bg-[#FFF3E8] text-[#FF7300] shadow-[0_6px_16px_-6px_rgba(255,115,0,0.35)]'
                                                        : 'bg-[#F6F4F2] text-[#5A3D38] hover:bg-[#FFF3E8] hover:text-[#FF7300]'
                                                }`}
                                            >
                                                <Heart
                                                    className={`h-4 w-4 ${isFav ? 'fill-[#FF7300]' : ''}`}
                                                />
                                            </button>

                                            <button
                                                type="button"
                                                disabled={
                                                    (outOfStock && !inCart) ||
                                                    busyId === product.id
                                                }
                                                onClick={() =>
                                                    toggleCart(product)
                                                }
                                                aria-label={
                                                    inCart
                                                        ? `Remove ${product.name} from cart`
                                                        : `Add ${product.name} to cart`
                                                }
                                                aria-pressed={inCart}
                                                data-cart-toggle={product.id}
                                                className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${
                                                    inCart
                                                        ? 'bg-[#FF7300] text-white shadow-[0_6px_18px_-4px_rgba(255,115,0,0.45)] hover:bg-[#CC5C00]'
                                                        : 'bg-[#371712] text-white hover:bg-[#FF7300]'
                                                }`}
                                            >
                                                {inCart ? (
                                                    <Check className="h-4 w-4" />
                                                ) : (
                                                    <ShoppingBag className="h-4 w-4" />
                                                )}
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
