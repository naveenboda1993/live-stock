'use client';

import { useEffect } from 'react';
import { useStockStore } from '@/store/stockStore';
import { useOverlayStore } from '@/store/overlayStore';

export function useHydration() {
  useEffect(() => {
    useStockStore.getState().hydrate();
    useOverlayStore.getState().hydrate();
  }, []);
}
