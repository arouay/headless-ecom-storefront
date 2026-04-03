'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Wishlist } from '@/types/wishlist';
import type { ApiResponse } from '@/types/api';

export function useWishlists() {
  return useQuery({
    queryKey: ['wishlists'],
    queryFn: () =>
      api.get<ApiResponse<Wishlist[]>>('/wishlists').then((r) => r.data.data),
  });
}

export function useCreateWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data?: { name?: string }) =>
      api.post<ApiResponse<Wishlist>>('/wishlists', data).then((r) => r.data.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['wishlists'] }),
  });
}

export function useDeleteWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/wishlists/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['wishlists'] }),
  });
}

export function useAddToWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      wishlistId,
      product_id,
      variant_id,
    }: {
      wishlistId: string;
      product_id: string;
      variant_id?: string;
    }) =>
      api
        .post<ApiResponse<Wishlist>>(`/wishlists/${wishlistId}/items`, {
          product_id,
          variant_id,
        })
        .then((r) => r.data.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['wishlists'] }),
  });
}

export function useRemoveFromWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      wishlistId,
      itemId,
    }: {
      wishlistId: string;
      itemId: string;
    }) => api.delete(`/wishlists/${wishlistId}/items/${itemId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['wishlists'] }),
  });
}
