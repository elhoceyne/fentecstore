export interface ProductSpecs {
    motor?: string | null;
    battery?: string | null;
    range_km?: number | string | null;
    top_speed_kmh?: number | string | null;
    weight_kg?: number | string | null;
    charging_time?: string | null;
    brakes?: string | null;
    wheel_size?: string | null;
    frame?: string | null;
}

export interface StoreProduct {
    id: number;
    name: string;
    slug: string;
    sku: string;
    category: string;
    category_label: string;
    price: number;
    compare_at_price: number | null;
    stock: number;
    is_active: boolean;
    is_featured: boolean;
    image: string;
    gallery?: string[];
    short_description: string;
    description?: string;
    specs?: ProductSpecs;
}

export interface CategoryOption {
    value: string;
    label: string;
    count?: number;
}

export interface CartItem {
    product_id: number;
    name: string;
    slug: string;
    sku: string;
    category: string;
    category_label: string;
    image: string;
    price: number;
    stock: number;
    quantity: number;
    line_total: number;
}

export interface CartSummary {
    items: CartItem[];
    count: number;
    subtotal: number;
    shipping: number;
    total: number;
}

export interface OrderItemData {
    id: number;
    product_id?: number | null;
    product_name: string;
    product_sku: string;
    product_image: string | null;
    unit_price: number;
    quantity: number;
    line_total: number;
}

export interface OrderData {
    id: number;
    order_number: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    shipping_address?: string;
    shipping_city: string;
    shipping_region?: string | null;
    payment_method: string;
    status: string;
    status_label: string;
    items_count?: number;
    subtotal?: number;
    shipping_cost?: number;
    total: number;
    notes?: string | null;
    created_at: string | null;
    items?: OrderItemData[];
}

export interface StatusOption {
    value: string;
    label: string;
}

export type AppLocale = 'en' | 'fr' | 'ar';

export interface SharedStoreProps {
    locale: AppLocale;
    dir: 'ltr' | 'rtl';
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
        } | null;
    };
    cartCount: number;
    cartSubtotal: number;
    cartProductIds: number[];
    flash?: {
        success?: string | null;
        error?: string | null;
    };
    [key: string]: unknown;
}
