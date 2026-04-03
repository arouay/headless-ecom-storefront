export interface Campaign {
  id: string;
  name: string;
  slug: string;
  description?: string;
  banner_image_url?: string;
  is_active: boolean;
  starts_at: string;
  ends_at?: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface CampaignProduct {
  product_id: string;
  name: string;
  slug: string;
  primary_image_url?: string;
  base_price: number;
  sort_order: number;
}

export interface CampaignWithProducts extends Campaign {
  products: CampaignProduct[];
}
