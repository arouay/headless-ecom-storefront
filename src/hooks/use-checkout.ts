'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Order } from '@/types/order';
import type { ShippingRate } from '@/types/shipping';
import type { ApiResponse } from '@/types/api';

export function useShippingRates() {
  return useMutation({
    mutationFn: (data: { country_code: string; weight_grams: number }) =>
      api
        .post<ApiResponse<ShippingRate[]>>('/checkout/shipping-rates', data)
        .then((r) => r.data.data),
  });
}

export function usePlaceOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      cart_id: string;
      shipping_address_id: string;
      billing_address_id: string;
      shipping_rate_id: string;
      payment_provider: string;
      customer_email: string;
      customer_phone?: string;
    }) =>
      api
        .post<ApiResponse<Order>>('/checkout', data)
        .then((r) => r.data.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      qc.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useCreatePaymentIntent() {
  return useMutation({
    mutationFn: ({
      orderId,
      provider,
      returnUrl,
      cancelUrl,
    }: {
      orderId: string;
      provider?: string;
      returnUrl?: string;
      cancelUrl?: string;
    }) =>
      api
        .post(`/payments/${orderId}/intent`, { provider, returnUrl, cancelUrl })
        .then((r) => r.data.data),
  });
}
