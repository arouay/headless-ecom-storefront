'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { ShippingRate } from '@/types/shipping';
import type { ApiResponse } from '@/types/api';

export interface CheckoutResult {
  orderId: string;
  orderNumber: string;
  grandTotal: number;
}

interface PaymentIntentResponse {
  payment: {
    id: string;
    order_id: string;
    provider: string;
    provider_payment_id: string | null;
    status: string;
    amount: number;
    currency: string;
  };
  clientSecret?: string;
  approvalUrl?: string;
}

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
        .post<ApiResponse<CheckoutResult>>('/checkout', data)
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
        .post<ApiResponse<PaymentIntentResponse>>(`/payments/${orderId}/intent`, {
          provider,
          returnUrl,
          cancelUrl,
        })
        .then((r) => r.data.data),
  });
}

export function useCapturePayment() {
  return useMutation({
    mutationFn: (orderId: string) =>
      api.post(`/payments/${orderId}/capture`).then((r) => r.data.data),
  });
}
