import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useI18n } from '@/lib/i18n';
import { toUrl } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { t } = useI18n();

    const sidebarNavItems = [
        { title: t.settings.profile, href: edit() },
        { title: t.settings.security, href: editSecurity() },
        { title: t.settings.appearance, href: editAppearance() },
    ];

    return (
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 2xl:px-16">
            <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-[#371712]">
                {t.settings.title}
            </h1>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                {/* Frosted Glass Sidebar */}
                <aside className="fentec-glass sticky top-28 rounded-3xl p-3 lg:col-span-3">
                    <nav
                        className="flex flex-row gap-1.5 overflow-x-auto lg:flex-col"
                        aria-label={t.settings.title}
                    >
                        {sidebarNavItems.map((item, index) => {
                            const active = isCurrentOrParentUrl(item.href);

                            return (
                                <Link
                                    key={`${toUrl(item.href)}-${index}`}
                                    href={item.href}
                                    className={`shrink-0 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                                        active
                                            ? 'bg-[#FF7300] text-white shadow-[0_8px_20px_-6px_rgba(255,115,0,0.45)]'
                                            : 'text-[#5A3D38] hover:bg-white/80 hover:text-[#371712]'
                                    }`}
                                >
                                    {item.title}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                <div className="fentec-panel rounded-3xl p-8 sm:p-10 lg:col-span-9">
                    <section className="max-w-xl space-y-10">
                        {children}
                    </section>
                </div>
            </div>
        </div>
    );
}
