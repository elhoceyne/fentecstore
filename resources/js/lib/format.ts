export function formatPrice(amount: number, locale = 'ar'): string {
    const formattedNumber = new Intl.NumberFormat(
        locale === 'fr' ? 'fr-DZ' : 'en-US',
        {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        },
    ).format(Math.round(amount));

    return locale === 'ar'
        ? `${formattedNumber} دج`
        : `${formattedNumber} DZD`;
}

export function formatOrderDate(isoDate: string | null): string {
    if (!isoDate) {
        return '—';
    }

    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(isoDate));
}

export function statusColorClass(status: string): string {
    switch (status) {
        case 'pending':
            return 'bg-[#FFF3E8] text-[#CC5C00]';
        case 'confirmed':
            return 'bg-[#F3EFEA] text-[#371712]';
        case 'processing':
            return 'bg-[#EFF6FF] text-[#1D4ED8]';
        case 'shipped':
            return 'bg-[#F5F3FF] text-[#6D28D9]';
        case 'delivered':
            return 'bg-[#EEFBF2] text-[#15803D]';
        case 'cancelled':
            return 'bg-[#FEF2F2] text-[#C9302C]';
        default:
            return 'bg-muted text-foreground';
    }
}
