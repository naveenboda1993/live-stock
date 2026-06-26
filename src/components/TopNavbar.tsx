'use client';

import { useStockStore } from '@/store/stockStore';
import { SearchBar } from './SearchBar';
import { ThemeToggle } from './ThemeToggle';
import { ConnectionStatusBadge } from './ConnectionStatus';

export const TopNavbar = () => {
  const marketStatus = useStockStore((s) => s.marketStatus);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-16 items-center gap-4 border-b border-gray-800 bg-gray-950/80 backdrop-blur-md px-4">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <span className="hidden sm:inline text-lg font-bold text-white">LiveStock</span>
      </div>

      <SearchBar />

      <div className="flex items-center gap-3 ml-auto">
        <div className={`hidden sm:flex items-center gap-1.5 text-xs ${marketStatus.isOpen ? 'text-green-400' : 'text-red-400'}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${marketStatus.isOpen ? 'bg-green-400' : 'bg-red-400'}`} />
          {marketStatus.isOpen ? 'Market Open' : 'Market Closed'}
        </div>
        <ConnectionStatusBadge />
        <ThemeToggle />
      </div>
    </header>
  );
};
