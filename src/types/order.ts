export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string;
  product_name: string;
  variant_name: string | null;
  sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  customer_id: string;
  order_number: string;
  status: OrderStatus;
  shipping_address: Record<string, unknown>;
  billing_address: Record<string, unknown>;
  subtotal: number;
  discount_amount: number;
  shipping_cost: number;
  tax_amount: number;
  grand_total: number;
  coupon_code: string | null;
  shipping_method: string | null;
  customer_email: string;
  customer_phone: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
}
