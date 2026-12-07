import { Link, router, usePage } from '@inertiajs/react';
import {
    CheckCircle2,
    ClipboardList,
    LayoutDashboard,
    LogIn,
    LogOut,
    Menu,
    Package,
    Settings,
    ShoppingBag,
    X,
    XCircle,
} from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { dashboard, home, login, logout } from '@/routes';
import { index as adminOrdersIndex } from '@/routes/admin/orders';
import { index as adminProductsIndex } from '@/routes/admin/products';
import { index as cartIndex } from '@/routes/cart';
import { update as localeUpdate } from '@/routes/locale';
import { track as trackOrderRoute } from '@/routes/orders';
import { edit as editProfile } from '@/routes/profile';
import type { AppLocale, SharedStoreProps } from '@/types/store';

interface StoreLayoutProps extends PropsWithChildren {
    activeNav?:
        | 'catalog'
        | 'cart'
        | 'track'
        | 'admin-dashboard'
        | 'admin-orders'
        | 'admin-products';
}

const LOCALE_OPTIONS: Array<{ code: AppLocale; label: string }> = [
    { code: 'ar', label: 'عربي' },
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
];

export default function StoreLayout({
    children,
    activeNav,
}: StoreLayoutProps) {
    const { auth, cartCount, flash } = usePage<SharedStoreProps>().props;
    const { locale, t } = useI18n();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    function switchLocale(nextLocale: AppLocale) {
        if (nextLocale === locale) {
            return;
        }

        router.post(
            localeUpdate.url(),
            { locale: nextLocale },
            { preserveScroll: true },
        );
    }

    return (
        <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#371712]">
            {/* Subtle Compact Floating Frosted-Glass Pill Navbar */}
            <div className="sticky top-3 z-40 px-3 sm:px-6 lg:px-8">
                <header className="fentec-glass mx-auto flex h-12 w-full max-w-4xl items-center justify-between gap-2 rounded-full px-3 sm:px-4">
                    <div className="flex items-center gap-3 lg:gap-5">
                        <Link
                            href={home()}
                            className="flex shrink-0 items-center gap-2 ps-1"
                        >
                            <img
                                src="/images/fentec/fentec_logo.png"
                                alt="FenTec Mobility"
                                className="h-6 w-auto"
                            />
                            <span className="text-sm font-extrabold tracking-tight text-[#371712]">
                                FENTEC{' '}
                                <span className="text-[#FF7300]">
                                    {t.brand.store}
                                </span>
                            </span>
                        </Link>

                        <nav className="hidden items-center gap-1 lg:flex">
                            <Link
                                href={home()}
                                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                    activeNav === 'catalog'
                                        ? 'bg-[#FF7300] text-white'
                                        : 'text-[#5A3D38] hover:bg-white/70 hover:text-[#371712]'
                                }`}
                            >
                                {t.nav.catalog}
                            </Link>
                            <Link
                                href={trackOrderRoute()}
                                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                    activeNav === 'track'
                                        ? 'bg-[#FF7300] text-white'
                                        : 'text-[#5A3D38] hover:bg-white/70 hover:text-[#371712]'
                                }`}
                            >
                                {t.nav.trackOrder}
                            </Link>
                            {auth.user && (
                                <>
                                    <Link
                                        href={dashboard()}
                                        className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                            activeNav === 'admin-dashboard'
                                                ? 'bg-[#FF7300] text-white'
                                                : 'text-[#5A3D38] hover:bg-white/70 hover:text-[#371712]'
                                        }`}
                                    >
                                        <LayoutDashboard className="h-3.5 w-3.5" />
                                        {t.nav.dashboard}
                                    </Link>
                                    <Link
                                        href={adminOrdersIndex()}
                                        className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                            activeNav === 'admin-orders'
                                                ? 'bg-[#FF7300] text-white'
                                                : 'text-[#5A3D38] hover:bg-white/70 hover:text-[#371712]'
                                        }`}
                                    >
                                        <ClipboardList className="h-3.5 w-3.5" />
                                        {t.nav.orders}
                                    </Link>
                                    <Link
                                        href={adminProductsIndex()}
                                        className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                            activeNav === 'admin-products'
                                                ? 'bg-[#FF7300] text-white'
                                                : 'text-[#5A3D38] hover:bg-white/70 hover:text-[#371712]'
                                        }`}
                                    >
                                        <Package className="h-3.5 w-3.5" />
                                        {t.nav.products}
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2">
                        {/* Compact Language Switcher */}
                        <div
                            className="flex items-center rounded-full bg-[#F6F4F2]/80 p-0.5"
                            dir="ltr"
                            role="group"
                            aria-label="Language"
                        >
                            {LOCALE_OPTIONS.map((item) => (
                                <button
                                    key={item.code}
                                    type="button"
                                    onClick={() => switchLocale(item.code)}
                                    className={`rounded-full px-2 py-1 text-[10px] font-bold transition-all duration-200 ${
                                        locale === item.code
                                            ? 'bg-[#FF7300] text-white'
                                            : 'text-[#5A3D38] hover:text-[#371712]'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {/* Compact Cart Button */}
                        <Link
                            href={cartIndex()}
                            aria-label={t.nav.cart}
                            className={`flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold transition-all duration-200 ${
                                activeNav === 'cart'
                                    ? 'bg-[#FF7300] text-white'
                                    : 'bg-white/85 text-[#371712] hover:bg-[#FFF4EB] hover:text-[#FF7300]'
                            }`}
                        >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span
                                className={`inline-flex min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                                    activeNav === 'cart'
                                        ? 'bg-white text-[#FF7300]'
                                        : 'bg-[#FF7300] text-white'
                                }`}
                            >
                                {cartCount}
                            </span>
                        </Link>

                        {auth.user ? (
                            <div className="hidden items-center gap-1 sm:flex">
                                <Link
                                    href={editProfile()}
                                    title={t.settings.title}
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#5A3D38] transition-colors hover:bg-[#FFF4EB] hover:text-[#FF7300]"
                                >
                                    <Settings className="h-3.5 w-3.5" />
                                </Link>
                                <Link
                                    href={logout()}
                                    method="post"
                                    as="button"
                                    title={t.nav.logout}
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white"
                                >
                                    <LogOut className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        ) : (
                            <Link
                                href={login()}
                                title={t.nav.admin}
                                className="hidden h-8 items-center gap-1 rounded-full bg-white/80 px-2.5 text-[11px] font-bold text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white sm:flex"
                            >
                                <LogIn className="h-3.5 w-3.5" />
                                <span className="hidden lg:inline">
                                    {t.nav.admin}
                                </span>
                            </Link>
                        )}

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            aria-label="Menu"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#371712] lg:hidden"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-4 w-4" />
                            ) : (
                                <Menu className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </header>

                {/* Compact Frosted Glass Mobile Dropdown */}
                {mobileMenuOpen && (
                    <nav className="fentec-glass mx-auto mt-2 flex max-w-4xl flex-col gap-1 rounded-3xl p-3 text-xs font-bold lg:hidden">
                        <Link
                            href={home()}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`rounded-2xl px-4 py-2.5 ${
                                activeNav === 'catalog'
                                    ? 'bg-[#FF7300] text-white'
                                    : 'text-[#371712] hover:bg-white/70'
                            }`}
                        >
                            {t.nav.catalog}
                        </Link>
                        <Link
                            href={trackOrderRoute()}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`rounded-2xl px-4 py-2.5 ${
                                activeNav === 'track'
                                    ? 'bg-[#FF7300] text-white'
                                    : 'text-[#371712] hover:bg-white/70'
                            }`}
                        >
                            {t.nav.trackOrder}
                        </Link>
                        {auth.user ? (
                            <>
                                <Link
                                    href={dashboard()}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`rounded-2xl px-4 py-2.5 ${
                                        activeNav === 'admin-dashboard'
                                            ? 'bg-[#FF7300] text-white'
                                            : 'text-[#371712] hover:bg-white/70'
                                    }`}
                                >
                                    {t.nav.dashboard}
                                </Link>
                                <Link
                                    href={adminOrdersIndex()}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`rounded-2xl px-4 py-2.5 ${
                                        activeNav === 'admin-orders'
                                            ? 'bg-[#FF7300] text-white'
                                            : 'text-[#371712] hover:bg-white/70'
                                    }`}
                                >
                                    {t.nav.orders}
                                </Link>
                                <Link
                                    href={adminProductsIndex()}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`rounded-2xl px-4 py-2.5 ${
                                        activeNav === 'admin-products'
                                            ? 'bg-[#FF7300] text-white'
                                            : 'text-[#371712] hover:bg-white/70'
                                    }`}
                                >
                                    {t.nav.products}
                                </Link>
                                <Link
                                    href={editProfile()}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-2xl px-4 py-2.5 text-[#371712] hover:bg-white/70"
                                >
                                    {t.settings.title}
                                </Link>
                            </>
                        ) : (
                            <Link
                                href={login()}
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-2xl px-4 py-2.5 text-[#5A3D38] hover:bg-white/70"
                            >
                                {t.nav.admin}
                            </Link>
                        )}
                    </nav>
                )}
            </div>

            {/* Soft Pill Flash Notification */}
            {(flash?.success || flash?.error) && (
                <div className="mx-auto w-full max-w-[1440px] px-5 pt-5 sm:px-8 lg:px-12 2xl:px-16">
                    <div
                        className={`flex items-center gap-3 rounded-2xl px-5 py-3 text-sm font-medium shadow-[0_8px_24px_-12px_rgba(55,23,18,0.12)] ${
                            flash.error
                                ? 'bg-[#FEF2F2] text-[#C9302C]'
                                : 'bg-[#FFF5EC] text-[#371712]'
                        }`}
                    >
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
            <main className="animate-fentec-in flex-1">{children}</main>

            {/* Airy Shadow-Separated Footer */}
            <footer className="mt-14 bg-white shadow-[0_-12px_40px_-24px_rgba(55,23,18,0.09)]">
                <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12 2xl:px-16">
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
                            — {t.brand.footerTagline}
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5A3D38]">
                        <Link href={home()} className="hover:text-[#FF7300]">
                            {t.nav.allEbikes}
                        </Link>
                        <Link
                            href={cartIndex()}
                            className="hover:text-[#FF7300]"
                        >
                            {t.nav.cart}
                        </Link>
                        <Link
                            href={trackOrderRoute()}
                            className="hover:text-[#FF7300]"
                        >
                            {t.nav.trackOrder}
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
