'use client';

import { useEffect, useRef } from 'react';
import { getSocket, disconnectSocket } from '@/services/socket';
import { useStockStore } from '@/store/stockStore';
import type { Stock, MarketStatus } from '@/types';

export function useSocket() {
  const initialized = useRef(false);
  const {
    setStocks,
    updateStocks,
    setConnectionStatus,
    setMarketStatus,
    addToast,
    stocks,
  } = useStockStore();

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const socket = getSocket();

    socket.on('connect', () => {
      setConnectionStatus('connected');
      addToast({ message: 'Connected to live market', type: 'success' });
    });

    socket.on('disconnect', () => {
      setConnectionStatus('disconnected');
      addToast({ message: 'Disconnected from market', type: 'warning' });
    });

    socket.on('connect_error', () => {
      setConnectionStatus('error');
    });

    socket.on('reconnecting', () => {
      setConnectionStatus('connecting');
    });

    socket.on('reconnect', () => {
      setConnectionStatus('connected');
      addToast({ message: 'Reconnected to live market', type: 'success' });
    });

    socket.on('stocks:init', (initialStocks: Stock[]) => {
      setStocks(initialStocks);
    });

    socket.on('stocks:update', (updatedStocks: Stock[]) => {
      updateStocks(updatedStocks);
    });

    socket.on('market:status', (status: MarketStatus) => {
      setMarketStatus(status);
    });

    socket.on('stocks:bigMover', (movers: Stock[]) => {
      for (const stock of movers) {
        const existing = stocks.find((s) => s.symbol === stock.symbol);
        if (existing) {
          addToast({
            message: `${stock.symbol} moved ${stock.changePercent >= 0 ? 'up' : 'down'} ${Math.abs(stock.changePercent).toFixed(2)}%`,
            type: Math.abs(stock.changePercent) > 3 ? 'error' : 'info',
          });
        }
      }
    });

    return () => {
      disconnectSocket();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
