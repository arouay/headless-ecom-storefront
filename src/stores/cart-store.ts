import { create } from 'zustand';

interface CartUIState {
  isOpen: boolean;
  itemCount: number;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setItemCount: (count: number) => void;
}

export const useCartUI = create<CartUIState>((set) => ({
  isOpen: false,
  itemCount: 0,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  setItemCount: (count) => set({ itemCount: count }),
}));
