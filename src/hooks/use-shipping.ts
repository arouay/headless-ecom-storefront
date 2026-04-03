'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import api from '@/lib/api';
import type { ShippingRate, TrackingInfo } from '@/types/shipping';
import type { ApiResponse } from '@/types/api';

export function useShippingRatesLookup() {
  return useMutation({
    mutationFn: (params: { country: string; weight: number }) =>
      api
        .get<ApiResponse<ShippingRate[]>>('/shipping/rates', { params })
        .then((r) => r.data.data),
  });
}

export function useTracking(trackingNumber: string) {
  return useQuery({
    queryKey: ['tracking', trackingNumber],
    queryFn: () =>
      api
        .get<ApiResponse<TrackingInfo>>(`/shipping/track/${trackingNumber}`)
        .then((r) => r.data.data),
    enabled: !!trackingNumber,
  });
}
