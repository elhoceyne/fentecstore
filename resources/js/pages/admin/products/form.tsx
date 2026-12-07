import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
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

    return (
        <StoreLayout activeNav="admin-products">
            <Head
                title={
                    isEditing
                        ? `Edit ${product.name} — FenTec Store`
                        : 'Add E-Bike — FenTec Store'
                }
            />

            <div className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
                    <Link
                        href={adminProductsIndex()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B7A76] hover:text-[#FF7300]"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Products
                    </Link>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#371712]">
                        {isEditing ? `Edit ${product.name}` : 'Add New E-Bike'}
                    </h1>
                </div>
            </div>

            <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                <form
                    onSubmit={handleSubmit}
                    className="divide-y divide-[#E5DFDC] border border-[#E5DFDC] bg-white"
                >
                    {/* Core Product Details */}
                    <div className="space-y-4 p-6 sm:p-8">
                        <h2 className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                            Core Product Details
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Model Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                                {errors.name && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    SKU *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.sku}
                                    onChange={(e) =>
                                        setData('sku', e.target.value)
                                    }
                                    placeholder="FT-CTY-009"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 font-mono text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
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
                                    Category *
                                </label>
                                <select
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                >
                                    {categories.map((cat) => (
                                        <option
                                            key={cat.value}
                                            value={cat.value}
                                        >
                                            {cat.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Price (USD) *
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
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                                {errors.price && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.price}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Compare At Price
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
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                                {errors.compare_at_price && (
                                    <p className="mt-1 text-xs text-[#C9302C]">
                                        {errors.compare_at_price}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Stock *
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    required
                                    value={data.stock}
                                    onChange={(e) =>
                                        setData('stock', e.target.value)
                                    }
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 pt-2">
                            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#371712]">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) =>
                                        setData('is_active', e.target.checked)
                                    }
                                    className="h-4 w-4 accent-[#FF7300]"
                                />
                                Active (Visible on public store)
                            </label>
                            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#371712]">
                                <input
                                    type="checkbox"
                                    checked={data.is_featured}
                                    onChange={(e) =>
                                        setData('is_featured', e.target.checked)
                                    }
                                    className="h-4 w-4 accent-[#FF7300]"
                                />
                                Featured model
                            </label>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                Short Description *
                            </label>
                            <input
                                type="text"
                                required
                                value={data.short_description}
                                onChange={(e) =>
                                    setData('short_description', e.target.value)
                                }
                                className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                Full Description *
                            </label>
                            <textarea
                                rows={4}
                                required
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Server-Fetched FenTec Asset Picker */}
                    <div className="space-y-4 p-6 sm:p-8">
                        <h2 className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                            Vehicle Image (FenTec Server Assets)
                        </h2>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {availableImages.map((img) => (
                                <button
                                    key={img.path}
                                    type="button"
                                    onClick={() => setData('image', img.path)}
                                    className={`flex flex-col border p-2 text-left transition-colors ${
                                        data.image === img.path
                                            ? 'border-[#FF7300] bg-[#FFFBF8]'
                                            : 'border-[#E5DFDC] bg-white hover:border-[#371712]'
                                    }`}
                                >
                                    <div className="flex aspect-[16/10] items-center justify-center bg-white p-1">
                                        <img
                                            src={img.path}
                                            alt={img.label}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                    <span className="mt-1.5 truncate text-[11px] font-semibold text-[#371712]">
                                        {img.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Technical Specifications */}
                    <div className="space-y-4 p-6 sm:p-8">
                        <h2 className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                            Technical Specifications
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Motor
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.motor}
                                    onChange={(e) =>
                                        setSpec('motor', e.target.value)
                                    }
                                    placeholder="500W Brushless Hub"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Battery
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.battery}
                                    onChange={(e) =>
                                        setSpec('battery', e.target.value)
                                    }
                                    placeholder="48V 14Ah Li-Ion"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Range (km)
                                </label>
                                <input
                                    type="number"
                                    value={data.specs.range_km}
                                    onChange={(e) =>
                                        setSpec('range_km', e.target.value)
                                    }
                                    placeholder="95"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Top Speed (km/h)
                                </label>
                                <input
                                    type="number"
                                    value={data.specs.top_speed_kmh}
                                    onChange={(e) =>
                                        setSpec('top_speed_kmh', e.target.value)
                                    }
                                    placeholder="35"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={data.specs.weight_kg}
                                    onChange={(e) =>
                                        setSpec('weight_kg', e.target.value)
                                    }
                                    placeholder="21.5"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Charging Time
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.charging_time}
                                    onChange={(e) =>
                                        setSpec('charging_time', e.target.value)
                                    }
                                    placeholder="4–5 hours"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Brakes
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.brakes}
                                    onChange={(e) =>
                                        setSpec('brakes', e.target.value)
                                    }
                                    placeholder="Hydraulic Disc 180mm"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Wheel Size
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.wheel_size}
                                    onChange={(e) =>
                                        setSpec('wheel_size', e.target.value)
                                    }
                                    placeholder='27.5" Anti-Puncture'
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#5A3D38] uppercase">
                                    Frame
                                </label>
                                <input
                                    type="text"
                                    value={data.specs.frame}
                                    onChange={(e) =>
                                        setSpec('frame', e.target.value)
                                    }
                                    placeholder="6061 Aluminum Alloy"
                                    className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Row */}
                    <div className="flex items-center justify-end gap-3 bg-[#F8F8F8] px-6 py-4 sm:px-8">
                        <Link
                            href={adminProductsIndex()}
                            className="border border-[#E5DFDC] bg-white px-5 py-2.5 text-xs font-bold text-[#5A3D38] uppercase hover:border-[#371712] hover:text-[#371712]"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="border border-[#FF7300] bg-[#FF7300] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#CC5C00] disabled:opacity-60"
                        >
                            {processing
                                ? 'Saving...'
                                : isEditing
                                  ? 'Update Product'
                                  : 'Create Product'}
                        </button>
                    </div>
                </form>
            </section>
        </StoreLayout>
    );
}
