'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Campaign, CampaignWithProducts } from '@/types/campaign';
import type { ApiResponse } from '@/types/api';

export function useCampaigns() {
  return useQuery({
    queryKey: ['campaigns'],
    queryFn: () =>
      api.get<ApiResponse<Campaign[]>>('/campaigns').then((r) => r.data.data),
  });
}

export function useCampaign(slug: string) {
  return useQuery({
    queryKey: ['campaign', slug],
    queryFn: () =>
      api
        .get<ApiResponse<CampaignWithProducts>>(`/campaigns/${slug}`)
        .then((r) => r.data.data),
    enabled: !!slug,
  });
}
