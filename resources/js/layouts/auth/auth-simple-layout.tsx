import { Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { home } from '@/routes';
import { update as localeUpdate } from '@/routes/locale';
import type { AuthLayoutProps } from '@/types';
import type { AppLocale } from '@/types/store';

const LOCALE_OPTIONS: Array<{ code: AppLocale; label: string }> = [
    { code: 'ar', label: 'عربي' },
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
];

export default function AuthSimpleLayout({
    children,
    title,
}: AuthLayoutProps) {
    const { locale, t } = useI18n();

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
        <div className="flex min-h-svh flex-col bg-white text-[#371712]">
            {/* Compact Floating Frosted Glass Pill Bar */}
            <div className="sticky top-3 z-40 px-4 sm:px-6">
                <header className="fentec-glass mx-auto flex h-12 max-w-2xl items-center justify-between rounded-full px-3 sm:px-4">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-[#5A3D38] transition-colors hover:bg-[#371712] hover:text-white"
                    >
                        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                        {t.auth.backToStore}
                    </Link>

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
                </header>
            </div>

            <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
                <div className="fentec-panel w-full max-w-md rounded-3xl p-7 sm:p-10">
                    <div className="flex flex-col gap-7">
                        <div className="flex flex-col items-center gap-3 text-center">
                            <Link
                                href={home()}
                                className="flex items-center gap-2.5"
                            >
                                <img
                                    src="/images/fentec/fentec_logo.png"
                                    alt="FenTec Mobility"
                                    className="h-9 w-auto"
                                />
                                <span className="text-lg font-extrabold tracking-tight text-[#371712]">
                                    FENTEC{' '}
                                    <span className="text-[#FF7300]">
                                        {t.brand.store}
                                    </span>
                                </span>
                            </Link>

                            <h1 className="text-2xl font-extrabold tracking-tight text-[#371712]">
                                {title}
                            </h1>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
