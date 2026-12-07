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
import StoreLayout from '@/layouts/store-layout';
import { formatPrice } from '@/lib/format';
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
    const gallery =
        product.gallery && product.gallery.length > 0
            ? product.gallery
            : [product.image];
    const [selectedImage, setSelectedImage] = useState(gallery[0]);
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
        { label: 'Motor', value: product.specs?.motor },
        { label: 'Battery System', value: product.specs?.battery },
        {
            label: 'Estimated Range',
            value: product.specs?.range_km
                ? `${product.specs.range_km} km`
                : null,
        },
        {
            label: 'Top Assisted Speed',
            value: product.specs?.top_speed_kmh
                ? `${product.specs.top_speed_kmh} km/h`
                : null,
        },
        {
            label: 'Total Weight',
            value: product.specs?.weight_kg
                ? `${product.specs.weight_kg} kg`
                : null,
        },
        { label: 'Charging Time', value: product.specs?.charging_time },
        { label: 'Braking System', value: product.specs?.brakes },
        { label: 'Wheels & Tires', value: product.specs?.wheel_size },
        { label: 'Frame Architecture', value: product.specs?.frame },
    ].filter((row) => row.value);

    return (
        <StoreLayout activeNav="catalog">
            <Head title={`${product.name} — FenTec Store`} />

            {/* Flat Breadcrumb Bar */}
            <div className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-xs font-medium text-[#8B7A76] sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <Link
                            href={home()}
                            className="flex items-center gap-1 font-semibold text-[#371712] hover:text-[#FF7300]"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to Catalog
                        </Link>
                        <span>/</span>
                        <span className="text-[#FF7300]">
                            {product.category_label}
                        </span>
                        <span>/</span>
                        <span className="text-[#371712]">{product.name}</span>
                    </div>
                    <span className="hidden font-mono text-[11px] sm:inline">
                        SKU: {product.sku}
                    </span>
                </div>
            </div>

            {/* Flat 2-Column Product Hero Split */}
            <section className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
                    {/* Left: Studio Gallery */}
                    <div className="flex flex-col border-b border-[#E5DFDC] lg:col-span-7 lg:border-r lg:border-b-0">
                        <div className="flex aspect-[16/11] items-center justify-center bg-white p-8 sm:p-12">
                            <img
                                src={selectedImage}
                                alt={product.name}
                                className="max-h-full w-full object-contain"
                            />
                        </div>

                        {gallery.length > 1 && (
                            <div className="grid grid-cols-4 border-t border-[#E5DFDC] divide-x divide-[#E5DFDC]">
                                {gallery.map((imgPath, idx) => (
                                    <button
                                        key={`${imgPath}-${idx}`}
                                        type="button"
                                        onClick={() =>
                                            setSelectedImage(imgPath)
                                        }
                                        className={`aspect-[16/10] bg-white p-3 transition-colors ${
                                            selectedImage === imgPath
                                                ? 'border-b-2 border-b-[#FF7300] bg-[#FFFBF8]'
                                                : 'opacity-70 hover:opacity-100'
                                        }`}
                                    >
                                        <img
                                            src={imgPath}
                                            alt={`${product.name} view ${idx + 1}`}
                                            className="h-full w-full object-contain"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Purchase & Summary Column */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                                    {product.category_label}
                                </span>
                                <span
                                    className={`border px-2 py-0.5 text-[11px] font-bold uppercase ${
                                        outOfStock
                                            ? 'border-[#C9302C] bg-[#FEF2F2] text-[#C9302C]'
                                            : 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                                    }`}
                                >
                                    {outOfStock
                                        ? 'Out of Stock'
                                        : `${product.stock} In Stock`}
                                </span>
                            </div>

                            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#371712]">
                                {product.name}
                            </h1>

                            <div className="mt-4 flex items-baseline gap-3 border-y border-[#E5DFDC] py-4">
                                <span className="text-3xl font-extrabold text-[#371712]">
                                    {formatPrice(product.price)}
                                </span>
                                {product.compare_at_price && (
                                    <>
                                        <span className="text-base font-medium text-[#8B7A76] line-through">
                                            {formatPrice(
                                                product.compare_at_price,
                                            )}
                                        </span>
                                        <span className="bg-[#FFF3E8] px-2 py-0.5 text-xs font-bold text-[#FF7300]">
                                            Save{' '}
                                            {formatPrice(
                                                product.compare_at_price -
                                                    product.price,
                                            )}
                                        </span>
                                    </>
                                )}
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-[#5A3D38]">
                                {product.short_description}
                            </p>

                            {/* 4-Metric Flat Spec Bar */}
                            <div className="mt-6 grid grid-cols-2 border-t border-l border-[#E5DFDC]">
                                <div className="border-r border-b border-[#E5DFDC] bg-[#F8F8F8] p-3">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <BatteryCharging className="h-3.5 w-3.5 text-[#FF7300]" />
                                        Range
                                    </div>
                                    <div className="mt-1 text-sm font-bold text-[#371712]">
                                        {product.specs?.range_km
                                            ? `${product.specs.range_km} km`
                                            : '—'}
                                    </div>
                                </div>
                                <div className="border-r border-b border-[#E5DFDC] bg-[#F8F8F8] p-3">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <Gauge className="h-3.5 w-3.5 text-[#FF7300]" />
                                        Top Speed
                                    </div>
                                    <div className="mt-1 text-sm font-bold text-[#371712]">
                                        {product.specs?.top_speed_kmh
                                            ? `${product.specs.top_speed_kmh} km/h`
                                            : '—'}
                                    </div>
                                </div>
                                <div className="border-r border-b border-[#E5DFDC] bg-[#F8F8F8] p-3">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <Zap className="h-3.5 w-3.5 text-[#FF7300]" />
                                        Motor
                                    </div>
                                    <div className="mt-1 truncate text-sm font-bold text-[#371712]">
                                        {product.specs?.motor ?? '—'}
                                    </div>
                                </div>
                                <div className="border-r border-b border-[#E5DFDC] bg-[#F8F8F8] p-3">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8B7A76] uppercase">
                                        <Weight className="h-3.5 w-3.5 text-[#FF7300]" />
                                        Weight
                                    </div>
                                    <div className="mt-1 text-sm font-bold text-[#371712]">
                                        {product.specs?.weight_kg
                                            ? `${product.specs.weight_kg} kg`
                                            : '—'}
                                    </div>
                                </div>
                            </div>

                            {/* Quantity + Add to Cart */}
                            <div className="mt-6 flex items-stretch gap-3">
                                <div className="flex items-center border border-[#E5DFDC] bg-[#F8F8F8]">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((q) =>
                                                Math.max(1, q - 1),
                                            )
                                        }
                                        disabled={outOfStock || quantity <= 1}
                                        aria-label="Decrease quantity"
                                        className="px-3 py-3 text-[#371712] hover:bg-white disabled:opacity-40"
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
                                        aria-label="Increase quantity"
                                        className="px-3 py-3 text-[#371712] hover:bg-white disabled:opacity-40"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    disabled={outOfStock || adding}
                                    onClick={handleAddToCart}
                                    className="flex flex-1 items-center justify-center gap-2 border border-[#FF7300] bg-[#FF7300] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:border-[#CC5C00] hover:bg-[#CC5C00] disabled:cursor-not-allowed disabled:border-[#E5DFDC] disabled:bg-[#E5DFDC] disabled:text-[#8B7A76]"
                                >
                                    <ShoppingBag className="h-4 w-4" />
                                    {adding
                                        ? 'Adding to Cart...'
                                        : outOfStock
                                          ? 'Out of Stock'
                                          : 'Add to Cart'}
                                </button>
                            </div>
                        </div>

                        {/* Flat Guarantee Strip */}
                        <div className="mt-8 space-y-2 border-t border-[#E5DFDC] pt-5 text-xs text-[#5A3D38]">
                            <div className="flex items-center gap-2">
                                <Truck className="h-4 w-4 text-[#FF7300]" />
                                <span>
                                    Free direct delivery & pre-ride assembly check
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-4 w-4 text-[#FF7300]" />
                                <span>
                                    2-year FenTec frame, motor & battery warranty
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-[#FF7300]" />
                                <span>
                                    Cash on delivery or bank transfer supported
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Overview & Technical Specifications Table */}
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 border border-[#E5DFDC] bg-white lg:grid-cols-12">
                    <div className="border-b border-[#E5DFDC] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
                        <h2 className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                            Engineering Overview
                        </h2>
                        <h3 className="mt-1 text-xl font-extrabold text-[#371712]">
                            Built for Everyday Performance
                        </h3>
                        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#5A3D38]">
                            {product.description}
                        </p>
                    </div>

                    <div className="p-6 sm:p-8 lg:col-span-7">
                        <h2 className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                            Technical Specifications
                        </h2>
                        <div className="mt-4 divide-y divide-[#E5DFDC] border-y border-[#E5DFDC]">
                            {specRows.map((row) => (
                                <div
                                    key={row.label}
                                    className="grid grid-cols-2 py-2.5 text-sm"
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

                {/* Related Active E-Bikes */}
                {relatedProducts.length > 0 && (
                    <div className="mt-10">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-extrabold tracking-tight text-[#371712]">
                                More Active Models
                            </h2>
                            <Link
                                href={home()}
                                className="text-xs font-bold tracking-wider text-[#FF7300] uppercase hover:underline"
                            >
                                View All E-Bikes
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 border-t border-l border-[#E5DFDC] sm:grid-cols-2 lg:grid-cols-4">
                            {relatedProducts.map((item) => (
                                <Link
                                    key={item.id}
                                    href={productShow(item.slug)}
                                    className="group flex flex-col border-r border-b border-[#E5DFDC] bg-white p-4 transition-colors hover:bg-[#FFFDFB]"
                                >
                                    <span className="text-[10px] font-bold tracking-wider text-[#FF7300] uppercase">
                                        {item.category_label}
                                    </span>
                                    <div className="my-3 flex aspect-[16/10] items-center justify-center bg-white">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                    </div>
                                    <div className="mt-auto border-t border-[#E5DFDC] pt-3">
                                        <div className="font-bold text-[#371712] group-hover:text-[#FF7300]">
                                            {item.name}
                                        </div>
                                        <div className="mt-1 text-sm font-extrabold text-[#371712]">
                                            {formatPrice(item.price)}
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
