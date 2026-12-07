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
import { formatPrice } from '@/lib/format';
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
            <Head title="Cart & Checkout — FenTec Store" />

            <div className="border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
                    <div>
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B7A76] hover:text-[#FF7300]"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Continue Shopping
                        </Link>
                        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#371712]">
                            Shopping Cart & Checkout
                        </h1>
                    </div>
                    {cart.items.length > 0 && (
                        <button
                            type="button"
                            onClick={clearCart}
                            className="border border-[#E5DFDC] bg-white px-3 py-1.5 text-xs font-semibold text-[#5A3D38] transition-colors hover:border-[#C9302C] hover:text-[#C9302C]"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>
            </div>

            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {cart.items.length === 0 ? (
                    <div className="border border-[#E5DFDC] bg-white px-6 py-16 text-center">
                        <ShoppingBag className="mx-auto h-10 w-10 text-[#8B7A76]" />
                        <h2 className="mt-3 text-lg font-bold text-[#371712]">
                            Your cart is currently empty
                        </h2>
                        <p className="mt-1 text-sm text-[#8B7A76]">
                            Explore our active electric bikes and scooters to start an order.
                        </p>
                        <Link
                            href={home()}
                            className="mt-6 inline-flex items-center gap-2 border border-[#FF7300] bg-[#FF7300] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#CC5C00]"
                        >
                            Browse E-Bikes
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 border border-[#E5DFDC] bg-white lg:grid-cols-12">
                        {/* Left: Cart Items */}
                        <div className="border-b border-[#E5DFDC] lg:col-span-7 lg:border-r lg:border-b-0">
                            <div className="border-b border-[#E5DFDC] bg-[#F8F8F8] px-6 py-3 text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                Order Items ({cart.count})
                            </div>

                            <div className="divide-y divide-[#E5DFDC]">
                                {cart.items.map((item) => (
                                    <div
                                        key={item.product_id}
                                        className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center"
                                    >
                                        <Link
                                            href={productShow(item.slug)}
                                            className="flex h-20 w-28 shrink-0 items-center justify-center border border-[#E5DFDC] bg-white p-2"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-full w-full object-contain"
                                            />
                                        </Link>

                                        <div className="min-w-0 flex-1">
                                            <div className="text-[11px] font-bold tracking-wider text-[#FF7300] uppercase">
                                                {item.category_label} ·{' '}
                                                {item.sku}
                                            </div>
                                            <Link
                                                href={productShow(item.slug)}
                                                className="mt-0.5 block text-base font-bold text-[#371712] hover:text-[#FF7300]"
                                            >
                                                {item.name}
                                            </Link>
                                            <div className="mt-1 text-xs text-[#8B7A76]">
                                                {formatPrice(item.price)} each ·{' '}
                                                {item.stock} available
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                                            <div className="flex items-center border border-[#E5DFDC] bg-[#F8F8F8]">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product_id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    aria-label="Decrease quantity"
                                                    className="px-2.5 py-2 text-[#371712] hover:bg-white"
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
                                                    aria-label="Increase quantity"
                                                    className="px-2.5 py-2 text-[#371712] hover:bg-white disabled:opacity-40"
                                                >
                                                    <Plus className="h-3.5 w-3.5" />
                                                </button>
                                            </div>

                                            <div className="w-24 text-right text-sm font-extrabold text-[#371712]">
                                                {formatPrice(item.line_total)}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeItem(item.product_id)
                                                }
                                                aria-label={`Remove ${item.name}`}
                                                className="p-1.5 text-[#8B7A76] transition-colors hover:text-[#C9302C]"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals Strip */}
                            <div className="border-t border-[#E5DFDC] bg-[#F8F8F8] p-6">
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between text-[#5A3D38]">
                                        <span>Subtotal</span>
                                        <span className="font-semibold text-[#371712]">
                                            {formatPrice(cart.subtotal)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-[#5A3D38]">
                                        <span>Delivery & Assembly</span>
                                        <span className="font-semibold text-[#15803D]">
                                            Free
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-t border-[#E5DFDC] pt-3 text-lg font-extrabold text-[#371712]">
                                        <span>Total</span>
                                        <span>{formatPrice(cart.total)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Checkout Form */}
                        <div className="lg:col-span-5">
                            <div className="border-b border-[#E5DFDC] bg-[#F8F8F8] px-6 py-3 text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                Delivery & Order Confirmation
                            </div>

                            <form
                                onSubmit={handleCheckout}
                                className="space-y-4 p-6"
                            >
                                {(errors as Record<string, string>).cart && (
                                    <div className="border border-[#C9302C] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#C9302C]">
                                        {(errors as Record<string, string>).cart}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        Full Name *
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
                                        placeholder="e.g. Karim Benali"
                                        className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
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
                                            Email *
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
                                            placeholder="you@example.com"
                                            className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                        />
                                        {errors.customer_email && (
                                            <p className="mt-1 text-xs text-[#C9302C]">
                                                {errors.customer_email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                            Phone *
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
                                            placeholder="+213 550 00 00 00"
                                            className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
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
                                        Shipping Address *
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
                                        placeholder="Street address, building, apartment"
                                        className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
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
                                            City *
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
                                            placeholder="Algiers"
                                            className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                        />
                                        {errors.shipping_city && (
                                            <p className="mt-1 text-xs text-[#C9302C]">
                                                {errors.shipping_city}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                            Region / Wilaya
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
                                            placeholder="Optional"
                                            className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        Payment Method *
                                    </label>
                                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                                        {[
                                            {
                                                value: 'cash_on_delivery',
                                                label: 'Cash on Delivery',
                                            },
                                            {
                                                value: 'bank_transfer',
                                                label: 'Bank Transfer',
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
                                                className={`border px-3 py-2.5 text-xs font-bold uppercase transition-colors ${
                                                    data.payment_method ===
                                                    option.value
                                                        ? 'border-[#FF7300] bg-[#FFF3E8] text-[#FF7300]'
                                                        : 'border-[#E5DFDC] bg-white text-[#5A3D38] hover:border-[#371712]'
                                                }`}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                        Delivery Notes
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={data.notes}
                                        onChange={(e) =>
                                            setData('notes', e.target.value)
                                        }
                                        placeholder="Preferred delivery window or instructions..."
                                        className="mt-1.5 w-full border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-sm text-[#371712] focus:border-[#FF7300] focus:bg-white focus:outline-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full border border-[#FF7300] bg-[#FF7300] px-6 py-3.5 text-sm font-extrabold tracking-wider text-white uppercase transition-colors hover:border-[#CC5C00] hover:bg-[#CC5C00] disabled:opacity-60"
                                >
                                    {processing
                                        ? 'Placing Order...'
                                        : `Place Order · ${formatPrice(cart.total)}`}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </section>
        </StoreLayout>
    );
}
