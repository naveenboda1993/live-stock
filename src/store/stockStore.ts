'use client';

import { create } from 'zustand';
import type { Stock, ConnectionStatus, Toast, MarketStatus } from '@/types';
import { STORAGE_KEYS } from '@/utils/constants';

interface StockState {
  stocks: Stock[];
  selectedStock: Stock | null;
  watchlist: string[];
  connectionStatus: ConnectionStatus;
  marketStatus: MarketStatus;
  toasts: Toast[];
  searchQuery: string;
  hydrated: boolean;

  setStocks: (stocks: Stock[]) => void;
  updateStocks: (updates: Stock[]) => void;
  selectStock: (stock: Stock | null) => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setMarketStatus: (status: MarketStatus) => void;
  addToast: (toast: Omit<Toast, 'id' | 'timestamp'>) => void;
  removeToast: (id: string) => void;
  setSearchQuery: (query: string) => void;
  hydrate: () => void;

  toggleWatchlist: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
}

export const useStockStore = create<StockState>((set, get) => ({
  stocks: [],
  selectedStock: null,
  watchlist: ['AAPL', 'TSLA'],
  connectionStatus: 'disconnected',
  marketStatus: { isOpen: false },
  toasts: [],
  searchQuery: '',
  hydrated: false,

  setStocks: (stocks) => set({ stocks }),

  updateStocks: (updates) =>
    set((state) => {
      const stockMap = new Map(state.stocks.map((s) => [s.symbol, s]));
      for (const update of updates) {
        const existing = stockMap.get(update.symbol);
        if (existing) {
          stockMap.set(update.symbol, {
            ...existing,
            ...update,
            history: update.history || existing.history,
            candlesticks: update.candlesticks || existing.candlesticks,
          });
        } else {
          stockMap.set(update.symbol, update);
        }
      }
      return {
        stocks: Array.from(stockMap.values()),
        selectedStock: state.selectedStock
          ? stockMap.get(state.selectedStock.symbol) || state.selectedStock
          : null,
      };
    }),

  selectStock: (stock) => set({ selectedStock: stock }),

  setConnectionStatus: (status) => set({ connectionStatus: status }),

  setMarketStatus: (status) => set({ marketStatus: status }),

  addToast: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id, timestamp: Date.now() }],
    }));
    setTimeout(() => {
      get().removeToast(id);
    }, 5000);
  },

  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  hydrate: () => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        set({ watchlist: parsed, hydrated: true });
      } else {
        set({ hydrated: true });
      }
    } catch {
      set({ hydrated: true });
    }
  },

  toggleWatchlist: (symbol) =>
    set((state) => {
      const exists = state.watchlist.includes(symbol);
      const next = exists
        ? state.watchlist.filter((s) => s !== symbol)
        : [...state.watchlist, symbol];
      localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(next));
      return { watchlist: next };
    }),

  isInWatchlist: (symbol) => get().watchlist.includes(symbol),
}));
