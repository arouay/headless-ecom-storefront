'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Product, ProductSearchParams } from '@/types/product';
import type { PaginatedResponse, ApiResponse } from '@/types/api';

export function useProducts(params: ProductSearchParams = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () =>
      api
        .get<PaginatedResponse<Product>>('/products', { params })
        .then((r) => r.data),
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () =>
      api
        .get<ApiResponse<Product>>(`/products/${slug}`)
        .then((r) => r.data.data),
    enabled: !!slug,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () =>
      api
        .get<PaginatedResponse<Product>>('/products', {
          params: { sort: 'featured', limit: 8 },
        })
        .then((r) => r.data),
  });
}
