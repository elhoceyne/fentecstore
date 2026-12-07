import { Link, usePage } from '@inertiajs/react';
import {
    CheckCircle2,
    ClipboardList,
    LogIn,
    Package,
    ShoppingBag,
    XCircle,
} from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { formatPrice } from '@/lib/format';
import { home, login } from '@/routes';
import { index as adminOrdersIndex } from '@/routes/admin/orders';
import { index as adminProductsIndex } from '@/routes/admin/products';
import { index as cartIndex } from '@/routes/cart';
import { track as trackOrderRoute } from '@/routes/orders';
import type { SharedStoreProps } from '@/types/store';

interface StoreLayoutProps extends PropsWithChildren {
    activeNav?: 'catalog' | 'cart' | 'track' | 'admin-orders' | 'admin-products';
}

export default function StoreLayout({
    children,
    activeNav,
}: StoreLayoutProps) {
    const { auth, cartCount, cartSubtotal, flash } =
        usePage<SharedStoreProps>().props;

    return (
        <div className="flex min-h-screen flex-col bg-[#F8F8F8] text-[#371712]">
            {/* Flat Architectural Top Navigation Bar */}
            <header className="sticky top-0 z-40 border-b border-[#E5DFDC] bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link
                            href={home()}
                            className="flex items-center gap-2.5"
                        >
                            <img
                                src="/images/fentec/fentec_logo.png"
                                alt="FenTec Mobility"
                                className="h-9 w-auto"
                            />
                            <div className="flex flex-col leading-none">
                                <span className="text-base font-extrabold tracking-tight text-[#371712]">
                                    FENTEC{' '}
                                    <span className="text-[#FF7300]">
                                        STORE
                                    </span>
                                </span>
                                <span className="text-[10px] font-medium tracking-[0.16em] text-[#8B7A76] uppercase">
                                    Electric Mobility
                                </span>
                            </div>
                        </Link>

                        <nav className="hidden items-center gap-1 md:flex">
                            <Link
                                href={home()}
                                className={`px-3 py-5 text-sm font-medium transition-colors ${
                                    activeNav === 'catalog'
                                        ? 'border-b-2 border-[#FF7300] text-[#FF7300]'
                                        : 'text-[#5A3D38] hover:text-[#371712]'
                                }`}
                            >
                                E-Bikes Catalog
                            </Link>
                            <Link
                                href={trackOrderRoute()}
                                className={`px-3 py-5 text-sm font-medium transition-colors ${
                                    activeNav === 'track'
                                        ? 'border-b-2 border-[#FF7300] text-[#FF7300]'
                                        : 'text-[#5A3D38] hover:text-[#371712]'
                                }`}
                            >
                                Track Order
                            </Link>
                            {auth.user && (
                                <>
                                    <span className="mx-2 h-4 w-px bg-[#E5DFDC]" />
                                    <Link
                                        href={adminOrdersIndex()}
                                        className={`flex items-center gap-1.5 px-3 py-5 text-sm font-medium transition-colors ${
                                            activeNav === 'admin-orders'
                                                ? 'border-b-2 border-[#FF7300] text-[#FF7300]'
                                                : 'text-[#5A3D38] hover:text-[#371712]'
                                        }`}
                                    >
                                        <ClipboardList className="h-4 w-4" />
                                        Orders
                                    </Link>
                                    <Link
                                        href={adminProductsIndex()}
                                        className={`flex items-center gap-1.5 px-3 py-5 text-sm font-medium transition-colors ${
                                            activeNav === 'admin-products'
                                                ? 'border-b-2 border-[#FF7300] text-[#FF7300]'
                                                : 'text-[#5A3D38] hover:text-[#371712]'
                                        }`}
                                    >
                                        <Package className="h-4 w-4" />
                                        Products
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href={cartIndex()}
                            className={`flex items-center gap-2.5 border px-3.5 py-2 text-sm font-semibold transition-colors ${
                                activeNav === 'cart'
                                    ? 'border-[#FF7300] bg-[#FF7300] text-white'
                                    : 'border-[#E5DFDC] bg-white text-[#371712] hover:border-[#FF7300]'
                            }`}
                        >
                            <ShoppingBag className="h-4 w-4" />
                            <span>Cart</span>
                            <span
                                className={`inline-flex min-w-5 items-center justify-center px-1.5 py-0.5 text-xs font-bold ${
                                    activeNav === 'cart'
                                        ? 'bg-white text-[#FF7300]'
                                        : 'bg-[#FF7300] text-white'
                                }`}
                            >
                                {cartCount}
                            </span>
                            {cartSubtotal > 0 && (
                                <span className="hidden border-l border-current/20 pl-2 text-xs font-medium sm:inline">
                                    {formatPrice(cartSubtotal)}
                                </span>
                            )}
                        </Link>

                        {!auth.user && (
                            <Link
                                href={login()}
                                className="flex items-center gap-1.5 border border-[#E5DFDC] bg-[#F8F8F8] px-3 py-2 text-xs font-semibold text-[#5A3D38] transition-colors hover:border-[#371712] hover:text-[#371712]"
                            >
                                <LogIn className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">Admin</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile quick links bar */}
                <div className="flex items-center gap-4 overflow-x-auto border-t border-[#E5DFDC] bg-[#F8F8F8] px-4 py-2 text-xs font-semibold md:hidden">
                    <Link
                        href={home()}
                        className={
                            activeNav === 'catalog'
                                ? 'text-[#FF7300]'
                                : 'text-[#5A3D38]'
                        }
                    >
                        Catalog
                    </Link>
                    <Link
                        href={trackOrderRoute()}
                        className={
                            activeNav === 'track'
                                ? 'text-[#FF7300]'
                                : 'text-[#5A3D38]'
                        }
                    >
                        Track Order
                    </Link>
                    {auth.user && (
                        <>
                            <Link
                                href={adminOrdersIndex()}
                                className={
                                    activeNav === 'admin-orders'
                                        ? 'text-[#FF7300]'
                                        : 'text-[#5A3D38]'
                                }
                            >
                                Manage Orders
                            </Link>
                            <Link
                                href={adminProductsIndex()}
                                className={
                                    activeNav === 'admin-products'
                                        ? 'text-[#FF7300]'
                                        : 'text-[#5A3D38]'
                                }
                            >
                                Manage Products
                            </Link>
                        </>
                    )}
                </div>
            </header>

            {/* Flat Flash Notification Strip */}
            {(flash?.success || flash?.error) && (
                <div
                    className={`border-b ${
                        flash.error
                            ? 'border-[#C9302C] bg-[#FEF2F2] text-[#C9302C]'
                            : 'border-[#FF7300]/30 bg-[#FFF3E8] text-[#371712]'
                    }`}
                >
                    <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-4 py-2.5 text-sm font-medium sm:px-6 lg:px-8">
                        {flash.error ? (
                            <XCircle className="h-4 w-4 shrink-0 text-[#C9302C]" />
                        ) : (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7300]" />
                        )}
                        <span>{flash.error ?? flash.success}</span>
                    </div>
                </div>
            )}

            {/* Main Page Content */}
            <main className="flex-1">{children}</main>

            {/* Flat Homogeneous Footer */}
            <footer className="border-t border-[#E5DFDC] bg-white">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <img
                            src="/images/fentec/fentec_logo.png"
                            alt="FenTec Mobility"
                            className="h-7 w-auto"
                        />
                        <div className="text-xs text-[#8B7A76]">
                            <span className="font-bold text-[#371712]">
                                FenTec Store
                            </span>{' '}
                            — Official Electric Bike & Mobility Storefront.
                        </div>
                    </div>
                    <div className="flex items-center gap-5 text-xs font-medium text-[#5A3D38]">
                        <Link
                            href={home()}
                            className="hover:text-[#FF7300]"
                        >
                            All E-Bikes
                        </Link>
                        <Link
                            href={cartIndex()}
                            className="hover:text-[#FF7300]"
                        >
                            Cart
                        </Link>
                        <Link
                            href={trackOrderRoute()}
                            className="hover:text-[#FF7300]"
                        >
                            Track Order
                        </Link>
                        <a
                            href="https://fentecmobility.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#FF7300]"
                        >
                            fentecmobility.com
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
