export function formatPrice(amount: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(amount);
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
            return 'border-[#FF7300] bg-[#FFF3E8] text-[#CC5C00]';
        case 'confirmed':
            return 'border-[#371712] bg-[#F2EFED] text-[#371712]';
        case 'processing':
            return 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]';
        case 'shipped':
            return 'border-[#6D28D9] bg-[#F5F3FF] text-[#6D28D9]';
        case 'delivered':
            return 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]';
        case 'cancelled':
            return 'border-[#C9302C] bg-[#FEF2F2] text-[#C9302C]';
        default:
            return 'border-border bg-muted text-foreground';
    }
}
