export interface WishlistItem {
  id: string;
  wishlist_id: string;
  product_id: string;
  variant_id: string | null;
  created_at: string;
  updated_at: string;
  product_name: string;
  product_slug: string;
  primary_image_url: string | null;
  variant_price: number | null;
}

export interface Wishlist {
  id: string;
  customer_id: string;
  name: string;
  created_at: string;
  updated_at: string;
  items: WishlistItem[];
}
