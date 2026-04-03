'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Brand } from '@/types/brand';
import type { ApiResponse } from '@/types/api';

export function useBrands() {
  return useQuery({
    queryKey: ['brands'],
    queryFn: () =>
      api.get<ApiResponse<Brand[]>>('/brands').then((r) => r.data.data),
  });
}

export function useBrand(slug: string) {
  return useQuery({
    queryKey: ['brand', slug],
    queryFn: () =>
      api.get<ApiResponse<Brand>>(`/brands/${slug}`).then((r) => r.data.data),
    enabled: !!slug,
  });
}
