export interface ShippingRate {
  id: string;
  zone_id: string;
  name: string;
  min_weight_grams: number;
  max_weight_grams: number;
  price: number;
  estimated_days_min: number;
  estimated_days_max: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TrackingEvent {
  timestamp: string;
  status: string;
  location: string | null;
  description: string;
}

export interface TrackingInfo {
  trackingNumber: string;
  carrier: string;
  status: string;
  estimatedDelivery: string | null;
  events: TrackingEvent[];
}
