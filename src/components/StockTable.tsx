'use client';

import { memo, useCallback } from 'react';
import type { Stock } from '@/types';
import { formatPrice, formatChange, formatPercent, formatVolume, formatTime, isPositive } from '@/utils/format';
import { useStocks } from '@/hooks/useStocks';

interface StockTableProps {
  onSelect: (stock: Stock) => void;
}

const StockRow = memo(function StockRow({
  stock,
  onSelect,
}: {
  stock: Stock;
  onSelect: (stock: Stock) => void;
}) {
  const positive = isPositive(stock.change);

  return (
    <tr
      onClick={() => onSelect(stock)}
      className="border-b border-gray-800 hover:bg-gray-800/50 cursor-pointer transition-colors"
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{stock.symbol}</span>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-gray-400">{stock.name}</td>
      <td className="px-4 py-3 text-sm text-white text-right tabular-nums">
        ${formatPrice(stock.price)}
      </td>
      <td className={`px-4 py-3 text-sm text-right tabular-nums ${positive ? 'text-green-400' : 'text-red-400'}`}>
        {positive ? '+' : ''}
        {formatChange(stock.change)}
      </td>
      <td className={`px-4 py-3 text-sm text-right tabular-nums ${positive ? 'text-green-400' : 'text-red-400'}`}>
        {formatPercent(stock.changePercent)}
      </td>
      <td className="px-4 py-3 text-sm text-gray-400 text-right tabular-nums">{formatVolume(stock.volume)}</td>
      <td className="px-4 py-3 text-sm text-gray-500 text-right">{formatTime(stock.timestamp)}</td>
    </tr>
  );
});

export const StockTable = memo(function StockTable({ onSelect }: StockTableProps) {
  const { filteredStocks } = useStocks();

  if (filteredStocks.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-500">
        No stocks found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-800 text-xs uppercase tracking-wider text-gray-500">
            <th className="px-4 py-3 text-left">Symbol</th>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-right">Price</th>
            <th className="px-4 py-3 text-right">Change</th>
            <th className="px-4 py-3 text-right">%</th>
            <th className="px-4 py-3 text-right">Volume</th>
            <th className="px-4 py-3 text-right">Time</th>
          </tr>
        </thead>
        <tbody>
          {filteredStocks.map((stock) => (
            <StockRow key={stock.symbol} stock={stock} onSelect={onSelect} />
          ))}
        </tbody>
      </table>
    </div>
  );
});
