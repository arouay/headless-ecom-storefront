import { create } from 'zustand';

export interface Market {
  code: string;
  name: string;
  country_code: string;
  currency_code: string;
  languages: { language_code: string; is_default: boolean }[];
}

interface MarketState {
  market: Market | null;
  setMarket: (market: Market) => void;
  hydrate: () => void;
}

const DEFAULT_MARKET: Market = {
  code: 'fr',
  name: 'France',
  country_code: 'FR',
  currency_code: 'EUR',
  languages: [{ language_code: 'fr', is_default: true }],
};

export const useMarketStore = create<MarketState>((set) => ({
  market: DEFAULT_MARKET,

  setMarket: (market) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('market', JSON.stringify(market));
    }
    set({ market });
  },

  hydrate: () => {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem('market');
      if (stored) {
        set({ market: JSON.parse(stored) });
      }
    } catch {
      // Corrupted storage, use default
    }
  },
}));
