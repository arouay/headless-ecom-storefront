'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Category } from '@/types/category';
import type { ApiResponse, PaginatedResponse } from '@/types/api';
import type { Product } from '@/types/product';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () =>
      api.get<ApiResponse<Category[]>>('/categories').then((r) => r.data.data),
  });
}

export function useCategoryTree() {
  return useQuery({
    queryKey: ['categories', 'tree'],
    queryFn: () =>
      api
        .get<ApiResponse<Category[]>>('/categories/tree')
        .then((r) => r.data.data),
  });
}

export function useCategory(slug: string) {
  return useQuery({
    queryKey: ['category', slug],
    queryFn: () =>
      api
        .get<ApiResponse<Category>>(`/categories/${slug}`)
        .then((r) => r.data.data),
    enabled: !!slug,
  });
}

export function useCategoryProducts(
  slug: string,
  params: { page?: number; limit?: number } = {},
) {
  return useQuery({
    queryKey: ['category', slug, 'products', params],
    queryFn: () =>
      api
        .get<PaginatedResponse<Product>>(`/categories/${slug}/products`, {
          params,
        })
        .then((r) => r.data),
    enabled: !!slug,
  });
}
