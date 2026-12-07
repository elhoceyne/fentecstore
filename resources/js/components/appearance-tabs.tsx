import type { LucideIcon } from 'lucide-react';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import type { Appearance } from '@/hooks/use-appearance';
import { useAppearance } from '@/hooks/use-appearance';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export default function AppearanceToggleTab({
    className = '',
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    const { appearance, updateAppearance } = useAppearance();
    const { t } = useI18n();

    const tabs: { value: Appearance; icon: LucideIcon; label: string }[] = [
        { value: 'light', icon: Sun, label: t.settings.light },
        { value: 'dark', icon: Moon, label: t.settings.dark },
        { value: 'system', icon: Monitor, label: t.settings.system },
    ];

    return (
        <div
            className={cn(
                'inline-flex gap-1 rounded-full bg-[#F6F4F2] p-1.5',
                className,
            )}
            {...props}
        >
            {tabs.map(({ value, icon: Icon, label }) => (
                <button
                    key={value}
                    type="button"
                    onClick={() => updateAppearance(value)}
                    className={cn(
                        'flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200',
                        appearance === value
                            ? 'bg-[#FF7300] text-white shadow-[0_6px_16px_-4px_rgba(255,115,0,0.45)]'
                            : 'text-[#5A3D38] hover:bg-white/70 hover:text-[#371712]',
                    )}
                >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                </button>
            ))}
        </div>
    );
}
