export const STOCK_SYMBOLS = ['AAPL', 'TSLA', 'GOOG', 'MSFT', 'NVDA', 'AMZN', 'META', 'AMD'] as const;

export const DEFAULT_WIDGETS = [
  { id: 'chart-1', type: 'chart' as const, title: 'AAPL Chart', symbol: 'AAPL' },
  { id: 'chart-2', type: 'chart' as const, title: 'TSLA Chart', symbol: 'TSLA' },
  { id: 'stock-list', type: 'stock-list' as const, title: 'Stock List' },
  { id: 'watchlist', type: 'watchlist' as const, title: 'Watchlist' },
  { id: 'market-overview', type: 'market-overview' as const, title: 'Market Overview' },
];

export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4000';

export const STORAGE_KEYS = {
  WATCHLIST: 'stock-watchlist',
  WIDGETS: 'stock-widgets',
  THEME: 'stock-theme',
} as const;
