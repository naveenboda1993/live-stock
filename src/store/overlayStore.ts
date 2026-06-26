'use client';

import { create } from 'zustand';
import type { OverlayWidget } from '@/types';
import { DEFAULT_WIDGETS, STORAGE_KEYS } from '@/utils/constants';

function persistWidgets(widgets: OverlayWidget[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.WIDGETS, JSON.stringify(widgets));
  }
}

function defaultWidgets(): OverlayWidget[] {
  return DEFAULT_WIDGETS.map((w, i) => ({
    ...w,
    x: 20 + (i % 3) * 380,
    y: 80 + Math.floor(i / 3) * 380,
    width: 360,
    height: 360,
    collapsed: false,
  }));
}

interface OverlayState {
  widgets: OverlayWidget[];
  activeWidgetId: string | null;
  hydrated: boolean;

  addWidget: () => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, patch: Partial<OverlayWidget>) => void;
  setActiveWidget: (id: string | null) => void;
  toggleCollapse: (id: string) => void;
  hydrate: () => void;
}

export const useOverlayStore = create<OverlayState>((set) => ({
  widgets: [],
  activeWidgetId: null,
  hydrated: false,

  addWidget: () =>
    set((state) => {
      const id = `chart-${Date.now()}`;
      const widget: OverlayWidget = {
        id,
        type: 'chart',
        title: 'New Chart',
        symbol: 'AAPL',
        x: 100 + Math.random() * 200,
        y: 100 + Math.random() * 200,
        width: 360,
        height: 360,
        collapsed: false,
      };
      const next = [...state.widgets, widget];
      persistWidgets(next);
      return { widgets: next };
    }),

  removeWidget: (id) =>
    set((state) => {
      const next = state.widgets.filter((w) => w.id !== id);
      persistWidgets(next);
      return { widgets: next, activeWidgetId: null };
    }),

  updateWidget: (id, patch) =>
    set((state) => {
      const next = state.widgets.map((w) => (w.id === id ? { ...w, ...patch } : w));
      persistWidgets(next);
      return { widgets: next };
    }),

  setActiveWidget: (id) => set({ activeWidgetId: id }),

  hydrate: () => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WIDGETS);
      if (saved) {
        const parsed = JSON.parse(saved) as OverlayWidget[];
        set({ widgets: parsed, hydrated: true });
      } else {
        set({ widgets: defaultWidgets(), hydrated: true });
      }
    } catch {
      set({ widgets: defaultWidgets(), hydrated: true });
    }
  },

  toggleCollapse: (id) =>
    set((state) => {
      const next = state.widgets.map((w) =>
        w.id === id ? { ...w, collapsed: !w.collapsed } : w
      );
      persistWidgets(next);
      return { widgets: next };
    }),
}));
