import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { useI18n } from '@/lib/i18n';
import {
    index as adminProductsIndex,
    store as adminProductStore,
    update as adminProductUpdate,
} from '@/routes/admin/products';
import type { CategoryOption, StoreProduct } from '@/types/store';

interface AdminProductFormProps {
    product: StoreProduct | null;
    categories: CategoryOption[];
    availableImages: Array<{ path: string; label: string }>;
}

export default function AdminProductForm({
    product,
    categories,
    availableImages,
}: AdminProductFormProps) {
    const { t, categoryLabel } = useI18n();
    const isEditing = product !== null;

    const { data, setData, post, put, processing, errors } = useForm({
        name: product?.name ?? '',
        sku: product?.sku ?? '',
        category: product?.category ?? (categories[0]?.value || 'city'),
        price: product?.price ? String(product.price) : '',
        compare_at_price: product?.compare_at_price
            ? String(product.compare_at_price)
            : '',
        stock: product ? String(product.stock) : '10',
        is_active: product?.is_active ?? true,
        is_featured: product?.is_featured ?? false,
        image:
            product?.image ??
            availableImages[0]?.path ??
            '/images/fentec/bikes/frame-04.jpg',
        short_description: product?.short_description ?? '',
        description: product?.description ?? '',
        specs: {
            motor: product?.specs?.motor ?? '',
            battery: product?.specs?.battery ?? '',
            range_km: product?.specs?.range_km
                ? String(product.specs.range_km)
                : '',
            top_speed_kmh: product?.specs?.top_speed_kmh
                ? String(product.specs.top_speed_kmh)
                : '',
            weight_kg: product?.specs?.weight_kg
                ? String(product.specs.weight_kg)
                : '',
            charging_time: product?.specs?.charging_time ?? '',
            brakes: product?.specs?.brakes ?? '',
            wheel_size: product?.specs?.wheel_size ?? '',
            frame: product?.specs?.frame ?? '',
        },
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (isEditing && product) {
            put(adminProductUpdate.url(product.id));
        } else {
            post(adminProductStore.url());
        }
    }

    function setSpec(key: keyof typeof data.specs, value: string) {
        setData('specs', {
            ...data.specs,
            [key]: value,
        });
    }

    const inputClass =
        'mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none';

    return (
        <StoreLayout activeNav="admin-products">
            <Head
                title={
                    isEditing
                        ? `${t.admin.editProduct} ${product.name} — FenTec Store`
                        : `${t.admin.addNewEbike} — FenTec Store`
                }
            />

            <section className="mx-auto max-w-4xl px-6 py-10 sm:px-8 lg:px-10">
                <Link
                    href={adminProductsIndex()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-3.5 py-1.5 text-xs font-bold text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white"
                >
                    <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                    {t.admin.backToProducts}
                </Link>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#371712]">
                    {isEditing
                        ? `${t.admin.editProduct} ${product.name}`
                        : t.admin.addNewEbike}
                </h1>

                <form onSubmit={handleSubmit} className="mt-8 space-y-8">
                    {/* Core Product Details */}
                    <div className="fentec-panel space-y-5 rounded-3xl p-8">
                        <h2 className="text-sm font-extrabold tracking-wider text-[#FF7300] uppercase">
                            {t.admin.coreDetails}
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.admin.modelName}
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className={inputClass}
                                />
                                {errors.name && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.admin.sku}
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.sku}
                                    onChange={(e) =>
                                        setData('sku', e.target.value)
                                    }
                                    placeholder="FT-CTY-009"
                                    className={`${inputClass} font-mono`}
                                />
                                {errors.sku && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.sku}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.admin.category}
                                </label>
                                <select
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                    className={inputClass}
                                >
                                    {categories.map((cat) => (
                                        <option
                                            key={cat.value}
                                            value={cat.value}
                                        >
                                            {categoryLabel(
                                                cat.value,
                                                cat.label,
                                            )}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.admin.priceUsd}
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="1"
                                    required
                                    value={data.price}
                                    onChange={(e) =>
                                        setData('price', e.target.value)
                                    }
                                    className={inputClass}
                                />
                                {errors.price && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.price}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.admin.compareAtPrice}
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="1"
                                    value={data.compare_at_price}
                                    onChange={(e) =>
                                        setData(
                                            'compare_at_price',
                                            e.target.value,
                                        )
                                    }
                                    className={inputClass}
                                />
                                {errors.compare_at_price && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.compare_at_price}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.admin.stockLabel}
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    required
                                    value={data.stock}
                                    onChange={(e) =>
                                        setData('stock', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 pt-2">
                            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#371712]">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) =>
                                        setData('is_active', e.target.checked)
                                    }
                                    className="h-4 w-4 accent-[#FF7300]"
                                />
                                {t.admin.activeVisibleLabel}
                            </label>
                            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#371712]">
                                <input
                                    type="checkbox"
                                    checked={data.is_featured}
                                    onChange={(e) =>
                                        setData('is_featured', e.target.checked)
                                    }
                                    className="h-4 w-4 accent-[#FF7300]"
                                />
                                {t.admin.featuredLabel}
                            </label>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                {t.admin.shortDescription}
                            </label>
                            <input
                                type="text"
                                required
                                value={data.short_description}
                                onChange={(e) =>
                                    setData('short_description', e.target.value)
                                }
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                {t.admin.fullDescription}
                            </label>
                            <textarea
                                rows={4}
                                required
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Server-Fetched FenTec Asset Picker */}
                    <div className="fentec-panel space-y-5 rounded-3xl p-8">
                        <h2 className="text-sm font-extrabold tracking-wider text-[#FF7300] uppercase">
                            {t.admin.vehicleImage}
                        </h2>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {availableImages.map((img) => (
                                <button
                                    key={img.path}
                                    type="button"
                                    onClick={() => setData('image', img.path)}
                                    className={`flex flex-col rounded-2xl bg-white p-3 text-start transition-all ${
                                        data.image === img.path
                                            ? 'shadow-[0_12px_28px_-10px_rgba(255,115,0,0.4)] ring-2 ring-[#FF7300]'
                                            : 'shadow-[0_6px_18px_-10px_rgba(55,23,18,0.12)] hover:shadow-[0_10px_24px_-10px_rgba(55,23,18,0.18)]'
                                    }`}
                                >
                                    <div className="flex aspect-[16/10] items-center justify-center p-1">
                                        <img
                                            src={img.path}
                                            alt={img.label}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                    <span className="mt-2 truncate text-[11px] font-semibold text-[#371712]">
                                        {img.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Technical Specifications */}
                    <div className="fentec-panel space-y-5 rounded-3xl p-8">
                        <h2 className="text-sm font-extrabold tracking-wider text-[#FF7300] uppercase">
                            {t.store.technicalSpecs}
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specMotor}
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.motor}
                                    onChange={(e) =>
                                        setSpec('motor', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specBattery}
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.battery}
                                    onChange={(e) =>
                                        setSpec('battery', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specRange} (km)
                                </label>
                                <input
                                    type="number"
                                    value={data.specs.range_km}
                                    onChange={(e) =>
                                        setSpec('range_km', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specTopSpeed} (km/h)
                                </label>
                                <input
                                    type="number"
                                    value={data.specs.top_speed_kmh}
                                    onChange={(e) =>
                                        setSpec('top_speed_kmh', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specWeight} (kg)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={data.specs.weight_kg}
                                    onChange={(e) =>
                                        setSpec('weight_kg', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specCharging}
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.charging_time}
                                    onChange={(e) =>
                                        setSpec('charging_time', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specBrakes}
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.brakes}
                                    onChange={(e) =>
                                        setSpec('brakes', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specWheels}
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.wheel_size}
                                    onChange={(e) =>
                                        setSpec('wheel_size', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    {t.store.specFrame}
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.frame}
                                    onChange={(e) =>
                                        setSpec('frame', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Row */}
                    <div className="flex items-center justify-end gap-3">
                        <Link
                            href={adminProductsIndex()}
                            className="rounded-full bg-[#F6F4F2] px-6 py-3 text-xs font-bold text-[#5A3D38] uppercase transition-colors hover:bg-[#371712] hover:text-white"
                        >
                            {t.admin.cancel}
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-full bg-[#FF7300] px-7 py-3 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_10px_24px_-8px_rgba(255,115,0,0.45)] transition-colors hover:bg-[#CC5C00] disabled:opacity-60"
                        >
                            {processing
                                ? t.admin.saving
                                : isEditing
                                  ? t.admin.updateProduct
                                  : t.admin.createProduct}
                        </button>
                    </div>
                </form>
            </section>
        </StoreLayout>
    );
}
