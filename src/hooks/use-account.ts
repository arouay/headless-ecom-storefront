'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Customer, Address, CreateAddressInput } from '@/types/customer';
import type { ApiResponse } from '@/types/api';
import { useAuthStore } from '@/stores/auth-store';

export function useProfile() {
  return useQuery({
    queryKey: ['me'],
    queryFn: () =>
      api.get<ApiResponse<Customer>>('/me').then((r) => r.data.data),
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Pick<Customer, 'first_name' | 'last_name' | 'phone'>>) =>
      api.patch<ApiResponse<Customer>>('/me', data).then((r) => r.data.data),
    onSuccess: (data) => {
      qc.setQueryData(['me'], data);
      const store = useAuthStore.getState();
      if (store.customer) {
        store.setAuth(
          { ...store.customer, ...data },
          store.accessToken!,
          store.refreshToken!,
        );
      }
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (data: { current_password: string; new_password: string }) =>
      api.patch('/me/password', data).then((r) => r.data),
  });
}

export function useAddresses() {
  return useQuery({
    queryKey: ['addresses'],
    queryFn: () =>
      api.get<ApiResponse<Address[]>>('/addresses').then((r) => r.data.data),
  });
}

export function useCreateAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateAddressInput) =>
      api.post<ApiResponse<Address>>('/addresses', data).then((r) => r.data.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['addresses'] }),
  });
}

export function useUpdateAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateAddressInput> }) =>
      api.patch<ApiResponse<Address>>(`/addresses/${id}`, data).then((r) => r.data.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['addresses'] }),
  });
}

export function useDeleteAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/addresses/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['addresses'] }),
  });
}
