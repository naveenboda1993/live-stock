'use client';

import { memo, useCallback } from 'react';
import { useDrag } from '@/hooks/useDrag';
import { useResize } from '@/hooks/useResize';
import { useOverlayStore } from '@/store/overlayStore';
import { useStockStore } from '@/store/stockStore';
import { LiveChart } from './LiveChart';
import { StockTable } from './StockTable';
import { WatchList } from './WatchList';
import { MarketOverview } from './MarketOverview';
import type { OverlayWidget as OverlayWidgetType } from '@/types';

interface OverlayWidgetProps {
  widget: OverlayWidgetType;
}

export const OverlayWidget = memo(function OverlayWidget({ widget }: OverlayWidgetProps) {
  const updateWidget = useOverlayStore((s) => s.updateWidget);
  const removeWidget = useOverlayStore((s) => s.removeWidget);
  const toggleCollapse = useOverlayStore((s) => s.toggleCollapse);
  const activeWidgetId = useOverlayStore((s) => s.activeWidgetId);
  const { onMouseDown } = useDrag(widget.id);
  const { onResizeStart } = useResize(widget.id);
  const selectStock = useStockStore((s) => s.selectStock);

  const isActive = activeWidgetId === widget.id;

  const renderContent = useCallback(() => {
    if (widget.collapsed) return null;

    switch (widget.type) {
      case 'chart': {
        const stocks = useStockStore.getState().stocks;
        const stock = stocks.find((s) => s.symbol === widget.symbol) || stocks[0];
        if (!stock) return <div className="p-4 text-gray-500 text-sm">No data</div>;
        return (
          <div className="p-2">
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-sm font-semibold text-white">{stock.symbol}</span>
              <span className={`text-sm font-bold tabular-nums ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                ${stock.price.toFixed(2)}
              </span>
            </div>
            <LiveChart stock={stock} height={widget.height - 100} />
          </div>
        );
      }
      case 'stock-list':
        return (
          <div className="overflow-auto" style={{ height: widget.height - 40 }}>
            <StockTable onSelect={selectStock} />
          </div>
        );
      case 'watchlist':
        return (
          <div className="p-3 overflow-auto" style={{ height: widget.height - 40 }}>
            <WatchList />
          </div>
        );
      case 'market-overview':
        return (
          <div className="p-3 overflow-auto" style={{ height: widget.height - 40 }}>
            <MarketOverview />
          </div>
        );
      default:
        return null;
    }
  }, [widget, selectStock]);

  return (
    <div
      className={`absolute rounded-xl border ${
        isActive ? 'border-blue-500/50 shadow-lg shadow-blue-500/10' : 'border-gray-800'
      } bg-gray-900/90 backdrop-blur-sm overflow-hidden group`}
      style={{
        left: widget.x,
        top: widget.y,
        width: widget.width,
        height: widget.collapsed ? 40 : widget.height,
        zIndex: isActive ? 10 : 1,
      }}
      onMouseDown={() => useOverlayStore.getState().setActiveWidget(widget.id)}
    >
      <div
        className="flex items-center justify-between px-3 py-2 bg-gray-800/50 cursor-move select-none"
        onMouseDown={onMouseDown}
      >
        <span className="text-xs font-medium text-gray-300 truncate">{widget.title}</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => toggleCollapse(widget.id)}
            className="rounded p-1 text-gray-500 hover:text-white hover:bg-gray-700 transition-colors"
          >
            <svg className={`h-3.5 w-3.5 transition-transform ${widget.collapsed ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button
            onClick={() => removeWidget(widget.id)}
            className="rounded p-1 text-gray-500 hover:text-red-400 hover:bg-gray-700 transition-colors"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      {renderContent()}
      {!widget.collapsed && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-0 group-hover:opacity-100 transition-opacity"
          onMouseDown={onResizeStart}
        >
          <svg className="h-4 w-4 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 22H20V20H22V22ZM22 18H18V22H22V18ZM18 22H14V18H18V22Z" />
          </svg>
        </div>
      )}
    </div>
  );
});
