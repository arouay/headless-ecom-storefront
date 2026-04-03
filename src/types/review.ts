export interface Review {
  id: string;
  product_id: string;
  customer_id: string;
  title: string;
  body: string;
  rating: number;
  status: 'pending' | 'approved' | 'rejected';
  is_verified_purchase: boolean;
  customer_first_name?: string;
  created_at: string;
  updated_at: string;
}

export interface ReviewSummary {
  product_id: string;
  avg_rating: number;
  count: number;
  distribution: Record<number, number>;
}
