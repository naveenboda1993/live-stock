export interface Stock {
  symbol: string;
  name: string;
  price: number;
  previousClose: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: number;
  timestamp: number;
  history: StockHistoryPoint[];
  candlesticks: Candlestick[];
}

export interface StockHistoryPoint {
  time: number;
  price: number;
}

export interface Candlestick {
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface MarketStatus {
  isOpen: boolean;
}

export interface OverlayWidget {
  id: string;
  type: 'chart' | 'stock-list' | 'watchlist' | 'market-overview';
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  collapsed: boolean;
  symbol?: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
}

export type ConnectionStatus = 'connected' | 'disconnected' | 'connecting' | 'error';
