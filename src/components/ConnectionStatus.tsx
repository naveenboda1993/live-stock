'use client';

import { useStockStore } from '@/store/stockStore';
import type { ConnectionStatus as CS } from '@/types';

const STATUS_CONFIG: Record<CS, { label: string; color: string; dot: string }> = {
  connected: { label: 'Live', color: 'text-green-400', dot: 'bg-green-400' },
  connecting: { label: 'Connecting', color: 'text-yellow-400', dot: 'bg-yellow-400' },
  disconnected: { label: 'Disconnected', color: 'text-red-400', dot: 'bg-red-400' },
  error: { label: 'Error', color: 'text-red-400', dot: 'bg-red-400' },
};

export const ConnectionStatusBadge = () => {
  const status = useStockStore((s) => s.connectionStatus);
  const cfg = STATUS_CONFIG[status];

  return (
    <div className={`flex items-center gap-1.5 text-xs ${cfg.color}`}>
      <span className={`h-2 w-2 rounded-full ${cfg.dot} animate-pulse`} />
      <span className="hidden sm:inline">{cfg.label}</span>
    </div>
  );
};
