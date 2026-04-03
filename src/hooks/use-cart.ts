'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Cart } from '@/types/cart';
import type { ApiResponse } from '@/types/api';
import { useCartUI } from '@/stores/cart-store';
import { useEffect } from 'react';

export function useCart() {
  const setItemCount = useCartUI((s) => s.setItemCount);

  const query = useQuery({
    queryKey: ['cart'],
    queryFn: () =>
      api.get<ApiResponse<Cart>>('/cart').then((r) => r.data.data),
    retry: false,
  });

  useEffect(() => {
    if (query.data) {
      const count = query.data.items.reduce((sum, i) => sum + i.quantity, 0);
      setItemCount(count);
    }
  }, [query.data, setItemCount]);

  return query;
}

export function useCreateCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      api.post<ApiResponse<Cart>>('/cart').then((r) => r.data.data),
    onSuccess: (data) => qc.setQueryData(['cart'], data),
  });
}

export function useAddToCart() {
  const qc = useQueryClient();
  const open = useCartUI((s) => s.open);
  return useMutation({
    mutationFn: (data: { variant_id: string; quantity: number }) =>
      api.post<ApiResponse<Cart>>('/cart/items', data).then((r) => r.data.data),
    onSuccess: (data) => {
      qc.setQueryData(['cart'], data);
      open();
    },
  });
}

export function useUpdateCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: string; quantity: number }) =>
      api
        .patch<ApiResponse<Cart>>(`/cart/items/${itemId}`, { quantity })
        .then((r) => r.data.data),
    onSuccess: (data) => qc.setQueryData(['cart'], data),
  });
}

export function useRemoveCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (itemId: string) =>
      api
        .delete<ApiResponse<Cart>>(`/cart/items/${itemId}`)
        .then((r) => r.data.data),
    onSuccess: (data) => qc.setQueryData(['cart'], data),
  });
}

export function useApplyCoupon() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (code: string) =>
      api
        .post<ApiResponse<Cart>>('/cart/coupon', { code })
        .then((r) => r.data.data),
    onSuccess: (data) => qc.setQueryData(['cart'], data),
  });
}

export function useRemoveCoupon() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      api
        .delete<ApiResponse<Cart>>('/cart/coupon')
        .then((r) => r.data.data),
    onSuccess: (data) => qc.setQueryData(['cart'], data),
  });
}
