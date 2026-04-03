'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Review, ReviewSummary } from '@/types/review';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

export function useProductReviews(
  productId: string,
  params: { page?: number; limit?: number } = {},
) {
  return useQuery({
    queryKey: ['reviews', productId, params],
    queryFn: () =>
      api
        .get<PaginatedResponse<Review>>(`/reviews/products/${productId}`, {
          params,
        })
        .then((r) => r.data),
    enabled: !!productId,
  });
}

export function useReviewSummary(productId: string) {
  return useQuery({
    queryKey: ['review-summary', productId],
    queryFn: () =>
      api
        .get<ApiResponse<ReviewSummary>>(`/reviews/products/${productId}/summary`)
        .then((r) => r.data.data),
    enabled: !!productId,
  });
}

export function useCreateReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      product_id: string;
      title: string;
      body: string;
      rating: number;
    }) => api.post<ApiResponse<Review>>('/reviews', data).then((r) => r.data.data),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ['reviews', vars.product_id] });
      qc.invalidateQueries({ queryKey: ['review-summary', vars.product_id] });
    },
  });
}
