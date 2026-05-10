export interface Announcement {
  id: string;
  message: string;
  is_active: boolean;
  market_id: string | null;
  language_code: string | null;
  display_order: number;
  cycle_interval_ms: number;
  created_at: string;
  updated_at: string;
}
