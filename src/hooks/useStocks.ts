'use client';

import { useMemo } from 'react';
import { useStockStore } from '@/store/stockStore';
import { useDebounce } from './useDebounce';

export function useStocks() {
  const stocks = useStockStore((s) => s.stocks);
  const searchQuery = useStockStore((s) => s.searchQuery);
  const debouncedQuery = useDebounce(searchQuery, 300);

  const filteredStocks = useMemo(() => {
    if (!debouncedQuery) return stocks;
    const q = debouncedQuery.toLowerCase();
    return stocks.filter(
      (s) =>
        s.symbol.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q)
    );
  }, [stocks, debouncedQuery]);

  return {
    stocks,
    filteredStocks,
    searchQuery,
  };
}
