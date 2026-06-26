'use client';

import { memo, useMemo } from 'react';
import { useStockStore } from '@/store/stockStore';
import { formatPrice, formatPercent, isPositive } from '@/utils/format';

export const MarketOverview = memo(function MarketOverview() {
  const stocks = useStockStore((s) => s.stocks);
  const marketStatus = useStockStore((s) => s.marketStatus);

  const overview = useMemo(() => {
    if (stocks.length === 0) return null;
    const advancers = stocks.filter((s) => s.change > 0).length;
    const decliners = stocks.filter((s) => s.change < 0).length;
    const unchanged = stocks.filter((s) => s.change === 0).length;
    const totalVolume = stocks.reduce((sum, s) => sum + s.volume, 0);
    const avgChange = stocks.reduce((sum, s) => sum + s.changePercent, 0) / stocks.length;
    return { advancers, decliners, unchanged, totalVolume, avgChange };
  }, [stocks]);

  if (!overview) {
    return (
      <div className="flex items-center justify-center py-8 text-gray-500 text-sm">
        Loading market data...
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${marketStatus.isOpen ? 'bg-green-400' : 'bg-red-400'}`} />
        <span className="text-sm text-gray-400">
          Market {marketStatus.isOpen ? 'Open' : 'Closed'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-gray-800/50 p-3">
          <div className="text-xs text-gray-500">Advancers</div>
          <div className="text-lg font-bold text-green-400">{overview.advancers}</div>
        </div>
        <div className="rounded-lg bg-gray-800/50 p-3">
          <div className="text-xs text-gray-500">Decliners</div>
          <div className="text-lg font-bold text-red-400">{overview.decliners}</div>
        </div>
        <div className="rounded-lg bg-gray-800/50 p-3">
          <div className="text-xs text-gray-500">Unchanged</div>
          <div className="text-lg font-bold text-gray-400">{overview.unchanged}</div>
        </div>
        <div className="rounded-lg bg-gray-800/50 p-3">
          <div className="text-xs text-gray-500">Avg Change</div>
          <div className={`text-lg font-bold tabular-nums ${isPositive(overview.avgChange) ? 'text-green-400' : 'text-red-400'}`}>
            {formatPercent(overview.avgChange)}
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-gray-800/50 p-3">
        <div className="text-xs text-gray-500">Total Volume</div>
        <div className="text-lg font-bold text-white tabular-nums">
          {(overview.totalVolume / 1_000_000).toFixed(1)}M
        </div>
      </div>
    </div>
  );
});
