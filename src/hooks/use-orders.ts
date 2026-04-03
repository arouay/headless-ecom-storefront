'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Order } from '@/types/order';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

export function useOrders(params: { page?: number; limit?: number } = {}) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () =>
      api
        .get<PaginatedResponse<Order>>('/orders', { params })
        .then((r) => r.data),
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () =>
      api.get<ApiResponse<Order>>(`/orders/${id}`).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useCancelOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      api
        .post<ApiResponse<Order>>(`/orders/${id}/cancel`)
        .then((r) => r.data.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }),
  });
}
