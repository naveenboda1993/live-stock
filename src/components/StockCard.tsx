'use client';

import { memo } from 'react';
import type { Stock } from '@/types';
import { formatPrice, formatChange, formatPercent, isPositive } from '@/utils/format';

interface StockCardProps {
  stock: Stock;
  onSelect: (stock: Stock) => void;
  inWatchlist: boolean;
  onToggleWatchlist: (symbol: string) => void;
}

export const StockCard = memo(function StockCard({
  stock,
  onSelect,
  inWatchlist,
  onToggleWatchlist,
}: StockCardProps) {
  const positive = isPositive(stock.change);

  return (
    <div
      onClick={() => onSelect(stock)}
      className="group cursor-pointer rounded-xl border border-gray-800 bg-gray-900/80 p-4 hover:border-gray-700 hover:bg-gray-800/80 transition-all duration-200"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white">{stock.symbol}</span>
          <span className="text-xs text-gray-500 truncate max-w-[120px]">{stock.name}</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(stock.symbol);
          }}
          className="text-gray-600 hover:text-yellow-400 transition-colors"
        >
          <svg
            className={`h-4 w-4 ${inWatchlist ? 'text-yellow-400' : ''}`}
            fill={inWatchlist ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
        </button>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-white tabular-nums">
          ${formatPrice(stock.price)}
        </span>
        <div className={`text-right ${positive ? 'text-green-400' : 'text-red-400'}`}>
          <div className="text-sm font-semibold tabular-nums">
            {positive ? '+' : ''}
            {formatChange(stock.change)}
          </div>
          <div className="text-xs tabular-nums">{formatPercent(stock.changePercent)}</div>
        </div>
      </div>
    </div>
  );
});
