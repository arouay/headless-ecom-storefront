import { create } from 'zustand';
import type { Customer } from '@/types/customer';

interface AuthState {
  customer: Customer | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuth: (customer: Customer, accessToken: string, refreshToken: string) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  customer: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,

  setAuth: (customer, accessToken, refreshToken) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('customer', JSON.stringify(customer));
      localStorage.setItem('access_token', accessToken);
      localStorage.setItem('refresh_token', refreshToken);
    }
    set({ customer, accessToken, refreshToken, isAuthenticated: true });
  },

  setTokens: (accessToken, refreshToken) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', accessToken);
      localStorage.setItem('refresh_token', refreshToken);
    }
    set({ accessToken, refreshToken });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('customer');
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
    set({ customer: null, accessToken: null, refreshToken: null, isAuthenticated: false });
  },

  hydrate: () => {
    if (typeof window === 'undefined') return;
    try {
      const customer = JSON.parse(localStorage.getItem('customer') || 'null');
      const accessToken = localStorage.getItem('access_token');
      const refreshToken = localStorage.getItem('refresh_token');
      if (customer && accessToken) {
        set({ customer, accessToken, refreshToken, isAuthenticated: true });
      }
    } catch {
      // Corrupted storage, ignore
    }
  },
}));
