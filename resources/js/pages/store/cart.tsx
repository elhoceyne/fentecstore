import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { useI18n } from '@/lib/i18n';
import { home } from '@/routes';
import { clear as cartClearRoute } from '@/routes/cart';
import {
    destroy as cartItemDestroy,
    update as cartItemUpdate,
} from '@/routes/cart/items';
import { store as checkoutStore } from '@/routes/checkout';
import { show as productShow } from '@/routes/products';
import type { CartSummary } from '@/types/store';

interface CartPageProps {
    cart: CartSummary;
}

export default function CartPage({ cart }: CartPageProps) {
    const { t, price, categoryLabel } = useI18n();
    const { data, setData, post, processing, errors } = useForm({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        shipping_address: '',
        shipping_city: '',
        shipping_region: '',
        payment_method: 'cash_on_delivery',
        notes: '',
    });

    function updateQuantity(productId: number, quantity: number) {
        router.patch(
            cartItemUpdate.url(productId),
            { quantity },
            { preserveScroll: true },
        );
    }

    function removeItem(productId: number) {
        router.delete(cartItemDestroy.url(productId), { preserveScroll: true });
    }

    function clearCart() {
        router.delete(cartClearRoute.url(), { preserveScroll: true });
    }

    function handleCheckout(e: React.FormEvent) {
        e.preventDefault();
        post(checkoutStore.url());
    }

    return (
        <StoreLayout activeNav="cart">
            <Head title={`${t.cart.title} — FenTec Store`} />

            <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-6 sm:px-8 lg:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F2] px-3.5 py-1.5 text-xs font-bold text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white"
                        >
                            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                            {t.cart.continueShopping}
                        </Link>
                        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#371712]">
                            {t.cart.title}
                        </h1>
                    </div>
                    {cart.items.length > 0 && (
                        <button
                            type="button"
                            onClick={clearCart}
                            className="rounded-full bg-[#F6F4F2] px-4 py-2 text-xs font-bold text-[#5A3D38] transition-colors hover:bg-[#FEF2F2] hover:text-[#C9302C]"
                        >
                            {t.cart.clearCart}
                        </button>
                    )}
                </div>
            </section>

            <section className="mx-auto max-w-[1440px] px-6 pb-12 sm:px-8 lg:px-10">
                {cart.items.length === 0 ? (
                    <div className="fentec-panel rounded-3xl px-8 py-20 text-center">
                        <ShoppingBag className="mx-auto h-11 w-11 text-[#8B7A76]" />
                        <h2 className="mt-4 text-xl font-bold text-[#371712]">
                            {t.cart.emptyTitle}
                        </h2>
                        <p className="mt-2 text-sm text-[#8B7A76]">
                            {t.cart.emptySubtitle}
                        </p>
                        <Link
                            href={home()}
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF7300] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-[0_10px_24px_-8px_rgba(255,115,0,0.45)] transition-colors hover:bg-[#CC5C00]"
                        >
                            {t.cart.browseEbikes}
                            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        {/* Cart Items */}
                        <div className="fentec-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
                            <h2 className="text-sm font-extrabold tracking-wider text-[#5A3D38] uppercase">
                                {t.cart.orderItems} ({cart.count})
                            </h2>

                            <div className="mt-6 space-y-5">
                                {cart.items.map((item) => (
                                    <div
                                        key={item.product_id}
                                        className="flex flex-col gap-4 rounded-2xl bg-[#F8F6F5]/80 p-4 sm:flex-row sm:items-center"
                                    >
                                        <Link
                                            href={productShow(item.slug)}
                                            className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-[0_6px_18px_-10px_rgba(55,23,18,0.12)]"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-full w-full object-contain"
                                            />
                                        </Link>

                                        <div className="min-w-0 flex-1">
                                            <div className="text-[11px] font-bold tracking-wider text-[#FF7300] uppercase">
                                                {categoryLabel(
                                                    item.category,
                                                    item.category_label,
                                                )}{' '}
                                                · {item.sku}
                                            </div>
                                            <Link
                                                href={productShow(item.slug)}
                                                className="mt-0.5 block text-base font-bold text-[#371712] hover:text-[#FF7300]"
                                            >
                                                {item.name}
                                            </Link>
                                            <div className="mt-1 text-xs text-[#8B7A76]">
                                                {price(item.price)}{' '}
                                                {t.cart.each} · {item.stock}{' '}
                                                {t.cart.available}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                                            <div className="flex items-center rounded-full bg-white p-1 shadow-[0_4px_12px_-6px_rgba(55,23,18,0.12)]">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product_id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    aria-label="-"
                                                    className="rounded-full p-2 text-[#371712] hover:bg-[#F6F4F2]"
                                                >
                                                    <Minus className="h-3.5 w-3.5" />
                                                </button>
                                                <span className="w-8 text-center text-xs font-bold text-[#371712]">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    disabled={
                                                        item.quantity >=
                                                        item.stock
                                                    }
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product_id,
                                                            item.quantity + 1,
                                                        )
                                                    }
                                                    aria-label="+"
                                                    className="rounded-full p-2 text-[#371712] hover:bg-[#F6F4F2] disabled:opacity-40"
                                                >
                                                    <Plus className="h-3.5 w-3.5" />
                                                </button>
                                            </div>

                                            <div className="w-24 text-end text-sm font-extrabold text-[#371712]">
                                                {price(item.line_total)}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeItem(item.product_id)
                                                }
                                                aria-label={item.name}
                                                className="rounded-full p-2 text-[#8B7A76] transition-colors hover:bg-[#FEF2F2] hover:text-[#C9302C]"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Soft Totals Summary */}
                            <div className="mt-6 space-y-2.5 rounded-2xl bg-[#F7F5F4] p-6 text-sm">
                                <div className="flex justify-between text-[#5A3D38]">
                                    <span>{t.cart.subtotal}</span>
                                    <span className="font-semibold text-[#371712]">
                                        {price(cart.subtotal)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-[#5A3D38]">
                                    <span>{t.cart.deliveryAssembly}</span>
                                    <span className="font-semibold text-[#15803D]">
                                        {t.cart.free}
                                    </span>
                                </div>
                                <div className="flex justify-between pt-3 text-xl font-extrabold text-[#371712]">
                                    <span>{t.cart.total}</span>
                                    <span>{price(cart.total)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Checkout Form */}
                        <div className="fentec-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
                            <h2 className="text-sm font-extrabold tracking-wider text-[#5A3D38] uppercase">
                                {t.cart.deliverySection}
                            </h2>

                            <form
                                onSubmit={handleCheckout}
                                className="mt-6 space-y-4"
                            >
                                {(errors as Record<string, string>).cart && (
                                    <div className="rounded-2xl bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#C9302C]">
                                        {(errors as Record<string, string>).cart}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        {t.cart.fullName}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={data.customer_name}
                                        onChange={(e) =>
                                            setData(
                                                'customer_name',
                                                e.target.value,
                                            )
                                        }
                                        className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                    />
                                    {errors.customer_name && (
                                        <p className="mt-1 text-xs text-[#C9302C]">
                                            {errors.customer_name}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                            {t.cart.email}
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={data.customer_email}
                                            onChange={(e) =>
                                                setData(
                                                    'customer_email',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                        />
                                        {errors.customer_email && (
                                            <p className="mt-1 text-xs text-[#C9302C]">
                                                {errors.customer_email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                            {t.cart.phone}
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={data.customer_phone}
                                            onChange={(e) =>
                                                setData(
                                                    'customer_phone',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                        />
                                        {errors.customer_phone && (
                                            <p className="mt-1 text-xs text-[#C9302C]">
                                                {errors.customer_phone}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        {t.cart.address}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={data.shipping_address}
                                        onChange={(e) =>
                                            setData(
                                                'shipping_address',
                                                e.target.value,
                                            )
                                        }
                                        className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                    />
                                    {errors.shipping_address && (
                                        <p className="mt-1 text-xs text-[#C9302C]">
                                            {errors.shipping_address}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                            {t.cart.city}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.shipping_city}
                                            onChange={(e) =>
                                                setData(
                                                    'shipping_city',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                        />
                                        {errors.shipping_city && (
                                            <p className="mt-1 text-xs text-[#C9302C]">
                                                {errors.shipping_city}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                            {t.cart.region}
                                        </label>
                                        <input
                                            type="text"
                                            value={data.shipping_region}
                                            onChange={(e) =>
                                                setData(
                                                    'shipping_region',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder={t.cart.optional}
                                            className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        {t.cart.paymentMethod}
                                    </label>
                                    <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                                        {[
                                            {
                                                value: 'cash_on_delivery',
                                                label: t.payment.cash_on_delivery,
                                            },
                                            {
                                                value: 'bank_transfer',
                                                label: t.payment.bank_transfer,
                                            },
                                        ].map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() =>
                                                    setData(
                                                        'payment_method',
                                                        option.value,
                                                    )
                                                }
                                                className={`rounded-2xl px-3.5 py-3 text-xs font-bold uppercase transition-all ${
                                                    data.payment_method ===
                                                    option.value
                                                        ? 'bg-[#FFF3E8] text-[#FF7300] shadow-[0_6px_18px_-6px_rgba(255,115,0,0.3)]'
                                                        : 'bg-[#F6F4F2] text-[#5A3D38] hover:text-[#371712]'
                                                }`}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        {t.cart.notes}
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={data.notes}
                                        onChange={(e) =>
                                            setData('notes', e.target.value)
                                        }
                                        placeholder={t.cart.notesPlaceholder}
                                        className="mt-1.5 w-full rounded-2xl bg-[#F6F4F2] px-4 py-3 text-sm text-[#371712] transition-all focus:bg-white focus:shadow-[0_0_0_2px_#FF7300] focus:outline-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-full bg-[#FF7300] px-6 py-4 text-sm font-extrabold tracking-wider text-white uppercase shadow-[0_12px_28px_-8px_rgba(255,115,0,0.48)] transition-all duration-200 hover:bg-[#CC5C00] disabled:opacity-60"
                                >
                                    {processing
                                        ? t.cart.placingOrder
                                        : `${t.cart.placeOrder} · ${price(cart.total)}`}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </section>
        </StoreLayout>
    );
}
