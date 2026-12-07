import { Head, useForm } from '@inertiajs/react';
import { Search } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { useI18n } from '@/lib/i18n';
import { lookup as orderLookupRoute } from '@/routes/orders';

export default function TrackOrder() {
    const { t } = useI18n();
    const { data, setData, post, processing, errors } = useForm({
        order_number: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(orderLookupRoute.url());
    }

    return (
        <StoreLayout activeNav="track">
            <Head title={`${t.nav.trackOrder} — FenTec Store`} />

            <section className="mx-auto max-w-xl px-6 py-20 sm:px-8">
                <div className="fentec-panel rounded-3xl p-8 sm:p-10">
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#371712]">
                        {t.track.title}
                    </h1>
                    <p className="mt-2 text-sm text-[#5A3D38]">
                        {t.track.subtitle}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                        <div>
                            <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                {t.track.label}
                            </label>
                            <div className="mt-2 flex items-center rounded-2xl bg-[#F6F4F2] px-4 transition-all focus-within:bg-white focus-within:shadow-[0_0_0_2px_#FF7300]">
                                <Search className="h-4 w-4 text-[#8B7A76]" />
                                <input
                                    type="text"
                                    required
                                    value={data.order_number}
                                    onChange={(e) =>
                                        setData('order_number', e.target.value)
                                    }
                                    placeholder="FT-YYYYMMDD-XXXXX"
                                    className="w-full bg-transparent px-3 py-3.5 font-mono text-sm text-[#371712] uppercase focus:outline-none"
                                />
                            </div>
                            {errors.order_number && (
                                <p className="mt-2 text-xs font-medium text-[#C9302C]">
                                    {errors.order_number}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-full bg-[#FF7300] px-6 py-3.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_12px_28px_-8px_rgba(255,115,0,0.48)] transition-colors hover:bg-[#CC5C00] disabled:opacity-60"
                        >
                            {processing ? t.track.checking : t.track.submit}
                        </button>
                    </form>
                </div>
            </section>
        </StoreLayout>
    );
}
