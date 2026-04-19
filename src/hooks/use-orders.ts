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

export function useDownloadInvoice() {
  return useMutation({
    mutationFn: async ({ id, locale }: { id: string; locale: string }) => {
      const response = await api.get(`/orders/${id}/invoice`, { responseType: 'blob', params: { locale } });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      const disposition = response.headers['content-disposition'];
      const filename = disposition?.match(/filename="(.+)"/)?.[1] || `invoice-${id}.pdf`;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    },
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
