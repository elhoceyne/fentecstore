import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';
import Heading from '@/components/heading';
import { useI18n } from '@/lib/i18n';

export default function Appearance() {
    const { t } = useI18n();

    return (
        <>
            <Head title={t.settings.appearanceHead} />

            <h1 className="sr-only">{t.settings.appearanceHead}</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title={t.settings.appearanceHead}
                    description={t.settings.appearanceDesc}
                />
                <AppearanceTabs />
            </div>
        </>
    );
}
