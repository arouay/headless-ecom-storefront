'use client';

import { useQuery } from '@tanstack/react-query';
import { useLocale } from 'next-intl';
import api from '@/lib/api';
import type { Announcement } from '@/types/announcement';
import type { ApiResponse } from '@/types/api';

export function useAnnouncements() {
  const locale = useLocale();
  return useQuery({
    queryKey: ['announcements', locale],
    queryFn: () =>
      api
        .get<ApiResponse<Announcement[]>>('/announcements', { params: { language: locale } })
        .then((r) => r.data.data),
    staleTime: 60_000,
  });
}
