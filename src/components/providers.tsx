'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { useEffect } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { useMarketStore } from '@/stores/market-store';

export function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  const hydrateAuth = useAuthStore((s) => s.hydrate);
  const hydrateMarket = useMarketStore((s) => s.hydrate);

  useEffect(() => {
    hydrateAuth();
    hydrateMarket();
  }, [hydrateAuth, hydrateMarket]);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
