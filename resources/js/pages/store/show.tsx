import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    BatteryCharging,
    Check,
    Gauge,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingBag,
    Truck,
    Weight,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import ProductImageCarousel from '@/components/product-image-carousel';
import StoreLayout from '@/layouts/store-layout';
import { useI18n } from '@/lib/i18n';
import { home } from '@/routes';
import { store as addToCartRoute } from '@/routes/cart/items';
import { show as productShow } from '@/routes/products';
import type { StoreProduct } from '@/types/store';

interface ProductShowProps {
    product: StoreProduct;
    relatedProducts: StoreProduct[];
}

export default function ProductShow({
    product,
    relatedProducts,
}: ProductShowProps) {
    const { t, price, categoryLabel } = useI18n();
    const gallery =
        product.gallery && product.gallery.length > 0
            ? product.gallery
            : [product.image];
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);

    const outOfStock = product.stock <= 0;

    function handleAddToCart() {
        setAdding(true);
        router.post(
            addToCartRoute.url(),
            { product_id: product.id, quantity },
            {
                preserveScroll: true,
                onFinish: () => setAdding(false),
            },
        );
    }

    const specRows = [
        { label: t.store.specMotor, value: product.specs?.motor },
        { label: t.store.specBattery, value: product.specs?.battery },
        {
            label: t.store.specRange,
            value: product.specs?.range_km
                ? `${product.specs.range_km} km`
                : null,
        },
        {
            label: t.store.specTopSpeed,
            value: product.specs?.top_speed_kmh
                ? `${product.specs.top_speed_kmh} km/h`
                : null,
        },
        {
            label: t.store.specWeight,
            value: product.specs?.weight_kg
                ? `${product.specs.weight_kg} kg`
                : null,
        },
        { label: t.store.specCharging, value: product.specs?.charging_time },
        { label: t.store.specBrakes, value: product.specs?.brakes },
        { label: t.store.specWheels, value: product.specs?.wheel_size },
        { label: t.store.specFrame, value: product.specs?.frame },
    ].filter((row) => row.value);

    return (
        <StoreLayout activeNav="catalog">
            <Head title={`${product.name} — FenTec Store`} />

            {/* Airy Breadcrumb Bar */}
            <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 pt-8 pb-4 text-xs font-medium text-[#8B7A76] sm:px-8 lg:px-10">
                <div className="flex items-center gap-2.5">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-3.5 py-1.5 font-bold text-[#371712] transition-colors hover:bg-[#371712] hover:text-white"
                    >
                        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                        {t.store.backToCatalog}
                    </Link>
                    <span className="text-[#FF7300]">
                        {categoryLabel(
                            product.category,
                            product.category_label,
                        )}
                    </span>
                    <span>/</span>
                    <span className="text-[#371712]">{product.name}</span>
                </div>
                <span className="hidden font-mono text-[11px] sm:inline">
                    SKU: {product.sku}
                </span>
            </div>

            {/* Open 2-Column Hero — Floating Studio Gallery + Open White-Ocean Typography */}
            <section className="mx-auto max-w-[1440px] px-6 py-6 sm:px-8 lg:px-10">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-7">
                        <ProductImageCarousel
                            images={gallery}
                            alt={product.name}
                            aspectClass="aspect-[16/11]"
                            autoPlayOnHover={false}
                            showThumbnails
                        />
                    </div>

                    <div className="flex flex-col justify-between lg:col-span-5">
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold tracking-[0.12em] text-[#FF7300] uppercase">
                                    {categoryLabel(
                                        product.category,
                                        product.category_label,
                                    )}
                                </span>
                                <span
                                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${
                                        outOfStock
                                            ? 'bg-[#FEF2F2] text-[#C9302C]'
                                            : 'bg-[#EEFBF2] text-[#15803D]'
                                    }`}
                                >
                                    {outOfStock
                                        ? t.store.outOfStock
                                        : `${product.stock} ${t.store.inStock}`}
                                </span>
                            </div>

                            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#371712] sm:text-4xl">
                                {product.name}
                            </h1>

                            <div className="mt-5 flex items-baseline gap-3">
                                <span className="text-3xl font-extrabold text-[#371712]">
                                    {price(product.price)}
                                </span>
                                {product.compare_at_price && (
                                    <>
                                        <span className="text-base font-medium text-[#8B7A76] line-through">
                                            {price(
                                                product.compare_at_price,
                                            )}
                                        </span>
                                        <span className="rounded-full bg-[#FFF3E8] px-3 py-0.5 text-xs font-bold text-[#FF7300]">
                                            {t.store.save}{' '}
                                            {price(
                                                product.compare_at_price -
                                                    product.price,
                                            )}
                                        </span>
                                    </>
                                )}
                            </div>

                            <p className="mt-5 text-sm leading-relaxed text-[#5A3D38]">
                                {product.short_description}
                            </p>

                            {/* 4-Metric Soft Tonal Pills */}
                            <div className="mt-7 grid grid-cols-2 gap-3">
                                <div className="rounded-2xl bg-[#F7F5F4] p-4">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <BatteryCharging className="h-3.5 w-3.5 text-[#FF7300]" />
                                        {t.store.range}
                                    </div>
                                    <div className="mt-1 text-sm font-bold text-[#371712]">
                                        {product.specs?.range_km
                                            ? `${product.specs.range_km} km`
                                            : '—'}
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-[#F7F5F4] p-4">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <Gauge className="h-3.5 w-3.5 text-[#FF7300]" />
                                        {t.store.topSpeed}
                                    </div>
                                    <div className="mt-1 text-sm font-bold text-[#371712]">
                                        {product.specs?.top_speed_kmh
                                            ? `${product.specs.top_speed_kmh} km/h`
                                            : '—'}
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-[#F7F5F4] p-4">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <Zap className="h-3.5 w-3.5 text-[#FF7300]" />
                                        {t.store.motor}
                                    </div>
                                    <div className="mt-1 truncate text-sm font-bold text-[#371712]">
                                        {product.specs?.motor ?? '—'}
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-[#F7F5F4] p-4">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <Weight className="h-3.5 w-3.5 text-[#FF7300]" />
                                        {t.store.weight}
                                    </div>
                                    <div className="mt-1 text-sm font-bold text-[#371712]">
                                        {product.specs?.weight_kg
                                            ? `${product.specs.weight_kg} kg`
                                            : '—'}
                                    </div>
                                </div>
                            </div>

                            {/* Quantity Stepper + Add to Cart */}
                            <div className="mt-7 flex items-stretch gap-3">
                                <div className="flex items-center rounded-full bg-[#F6F4F2] p-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((q) =>
                                                Math.max(1, q - 1),
                                            )
                                        }
                                        disabled={outOfStock || quantity <= 1}
                                        aria-label="-"
                                        className="rounded-full p-3 text-[#371712] transition-colors hover:bg-white disabled:opacity-40"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="w-10 text-center text-sm font-bold text-[#371712]">
                                        {quantity}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((q) =>
                                                Math.min(product.stock, q + 1),
                                            )
                                        }
                                        disabled={
                                            outOfStock ||
                                            quantity >= product.stock
                                        }
                                        aria-label="+"
                                        className="rounded-full p-3 text-[#371712] transition-colors hover:bg-white disabled:opacity-40"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    disabled={outOfStock || adding}
                                    onClick={handleAddToCart}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF7300] px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_12px_28px_-8px_rgba(255,115,0,0.48)] transition-all duration-200 hover:bg-[#CC5C00] disabled:cursor-not-allowed disabled:bg-[#EFECE9] disabled:text-[#8B7A76] disabled:shadow-none"
                                >
                                    <ShoppingBag className="h-4 w-4" />
                                    {adding
                                        ? t.store.adding
                                        : outOfStock
                                          ? t.store.outOfStock
                                          : t.store.addToCart}
                                </button>
                            </div>
                        </div>

                        {/* Soft Guarantees */}
                        <div className="mt-8 space-y-2.5 rounded-3xl bg-[#F7F5F4]/80 p-5 text-xs text-[#5A3D38]">
                            <div className="flex items-center gap-2.5">
                                <Truck className="h-4 w-4 shrink-0 text-[#FF7300]" />
                                <span>{t.store.freeDelivery}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF7300]" />
                                <span>{t.store.warranty}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Check className="h-4 w-4 shrink-0 text-[#FF7300]" />
                                <span>{t.store.paymentOptions}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Soft Shadow-Separated Overview & Technical Specifications */}
            <section className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8 lg:px-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="fentec-panel rounded-3xl p-8 sm:p-10 lg:col-span-5">
                        <h2 className="text-xl font-extrabold text-[#371712]">
                            {t.store.engineeringOverview}
                        </h2>
                        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#5A3D38]">
                            {product.description}
                        </p>
                    </div>

                    <div className="fentec-panel rounded-3xl p-8 sm:p-10 lg:col-span-7">
                        <h2 className="text-xl font-extrabold text-[#371712]">
                            {t.store.technicalSpecs}
                        </h2>
                        <div className="mt-5 space-y-2">
                            {specRows.map((row) => (
                                <div
                                    key={row.label}
                                    className="grid grid-cols-2 rounded-2xl bg-[#F7F5F4]/70 px-4 py-3 text-sm"
                                >
                                    <span className="font-medium text-[#8B7A76]">
                                        {row.label}
                                    </span>
                                    <span className="font-semibold text-[#371712]">
                                        {row.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Related Active Models — Floating Rounded Images */}
                {relatedProducts.length > 0 && (
                    <div className="mt-16">
                        <div className="mb-8 flex items-center justify-between">
                            <h2 className="text-2xl font-extrabold tracking-tight text-[#371712]">
                                {t.store.moreActiveModels}
                            </h2>
                            <Link
                                href={home()}
                                className="rounded-full bg-[#FFF3E8] px-4 py-2 text-xs font-bold tracking-wider text-[#FF7300] uppercase transition-colors hover:bg-[#FF7300] hover:text-white"
                            >
                                {t.store.viewAllEbikes}
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedProducts.map((item) => (
                                <Link
                                    key={item.id}
                                    href={productShow(item.slug)}
                                    className="group flex flex-col"
                                >
                                    <div className="fentec-image-float flex aspect-[16/10] items-center justify-center overflow-hidden rounded-3xl bg-white p-5">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                                        />
                                    </div>
                                    <div className="px-2 pt-4">
                                        <span className="text-[10px] font-bold tracking-wider text-[#FF7300] uppercase">
                                            {categoryLabel(
                                                item.category,
                                                item.category_label,
                                            )}
                                        </span>
                                        <div className="mt-1 font-bold text-[#371712] group-hover:text-[#FF7300]">
                                            {item.name}
                                        </div>
                                        <div className="mt-1 text-sm font-extrabold text-[#371712]">
                                            {price(item.price)}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </StoreLayout>
    );
}
