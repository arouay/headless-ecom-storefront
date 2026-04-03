export interface CartItem {
  id: string;
  cart_id: string;
  variant_id: string;
  quantity: number;
  unit_price: number;
  created_at: string;
  updated_at: string;
  product_name: string;
  product_slug: string;
  variant_sku: string;
  variant_name: string | null;
}

export interface Cart {
  id: string;
  customer_id: string | null;
  session_id: string | null;
  status: 'active' | 'converted' | 'abandoned' | 'expired';
  coupon_code: string | null;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
  items: CartItem[];
  subtotal: number;
}
