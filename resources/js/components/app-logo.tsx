import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <div className="flex items-center gap-2.5">
            <img
                src="/images/fentec/fentec_logo.png"
                alt="FenTec Mobility"
                className="h-8 w-auto"
            />
            <div className="grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-extrabold tracking-tight text-[#371712] dark:text-white">
                    {String(name || 'FenTec Store')}
                </span>
            </div>
        </div>
    );
}
