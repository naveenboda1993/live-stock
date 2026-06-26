'use client';

import { memo, useMemo } from 'react';
import { useStockStore } from '@/store/stockStore';
import { formatPrice, formatChange, formatPercent, isPositive } from '@/utils/format';

export const WatchList = memo(function WatchList() {
  const stocks = useStockStore((s) => s.stocks);
  const watchlist = useStockStore((s) => s.watchlist);
  const toggleWatchlist = useStockStore((s) => s.toggleWatchlist);
  const selectStock = useStockStore((s) => s.selectStock);

  const watchedStocks = useMemo(
    () => stocks.filter((s) => watchlist.includes(s.symbol)),
    [stocks, watchlist]
  );

  if (watchedStocks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-gray-500">
        <svg className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
        <span className="text-sm">Add stocks to your watchlist</span>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {watchedStocks.map((stock) => {
        const positive = isPositive(stock.change);
        return (
          <div
            key={stock.symbol}
            onClick={() => selectStock(stock)}
            className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-gray-800/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">{stock.symbol}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-white tabular-nums">${formatPrice(stock.price)}</span>
              <span className={`text-xs font-medium tabular-nums ${positive ? 'text-green-400' : 'text-red-400'}`}>
                {formatPercent(stock.changePercent)}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWatchlist(stock.symbol);
                }}
                className="text-gray-600 hover:text-red-400 transition-colors"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
});
