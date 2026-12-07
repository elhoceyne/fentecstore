import { Head, useForm } from '@inertiajs/react';
import { Search } from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { lookup as orderLookupRoute } from '@/routes/orders';

export default function TrackOrder() {
    const { data, setData, post, processing, errors } = useForm({
        order_number: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(orderLookupRoute.url());
    }

    return (
        <StoreLayout activeNav="track">
            <Head title="Track Order — FenTec Store" />

            <section className="mx-auto max-w-xl px-4 py-16 sm:px-6">
                <div className="border border-[#E5DFDC] bg-white p-8">
                    <div className="text-xs font-bold tracking-[0.14em] text-[#FF7300] uppercase">
                        Order Status Lookup
                    </div>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#371712]">
                        Track Your FenTec Order
                    </h1>
                    <p className="mt-2 text-sm text-[#5A3D38]">
                        Enter your order reference number (e.g.{' '}
                        <span className="font-mono font-semibold text-[#371712]">
                            FT-20261207-A104K
                        </span>
                        ) to view live fulfillment status.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <div>
                            <label className="block text-xs font-bold tracking-wider text-[#5A3D38] uppercase">
                                Order Reference Number
                            </label>
                            <div className="mt-1.5 flex items-center border border-[#E5DFDC] bg-[#F8F8F8] focus-within:border-[#FF7300] focus-within:bg-white">
                                <Search className="ml-3 h-4 w-4 text-[#8B7A76]" />
                                <input
                                    type="text"
                                    required
                                    value={data.order_number}
                                    onChange={(e) =>
                                        setData('order_number', e.target.value)
                                    }
                                    placeholder="FT-YYYYMMDD-XXXXX"
                                    className="w-full bg-transparent px-3 py-3 text-sm font-mono text-[#371712] uppercase focus:outline-none"
                                />
                            </div>
                            {errors.order_number && (
                                <p className="mt-1.5 text-xs font-medium text-[#C9302C]">
                                    {errors.order_number}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full border border-[#FF7300] bg-[#FF7300] px-6 py-3 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#CC5C00] disabled:opacity-60"
                        >
                            {processing ? 'Checking...' : 'Track Order'}
                        </button>
                    </form>
                </div>
            </section>
        </StoreLayout>
    );
}
