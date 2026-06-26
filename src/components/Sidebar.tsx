'use client';

import { useState } from 'react';
import { useOverlayStore } from '@/store/overlayStore';
import { useStockStore } from '@/store/stockStore';
import { MarketOverview } from './MarketOverview';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'watchlist', label: 'Watchlist', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
  { id: 'charts', label: 'Charts', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { id: 'market', label: 'Market', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
  { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
];

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const addWidget = useOverlayStore((s) => s.addWidget);

  return (
    <>
      <div
        className={`fixed left-0 top-16 bottom-0 z-30 flex flex-col bg-gray-950 border-r border-gray-800 transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
      >
        <div className="flex flex-col flex-1 p-2 gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
              </svg>
              {!collapsed && <span className="text-sm whitespace-nowrap">{item.label}</span>}
            </button>
          ))}
        </div>

        <div className="p-2 border-t border-gray-800">
          <button
            onClick={addWidget}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-400 hover:bg-blue-600 hover:text-white transition-colors w-full"
          >
            <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
            </svg>
            {!collapsed && <span className="text-sm whitespace-nowrap">Add Widget</span>}
          </button>
        </div>

        {!collapsed && (
          <div className="p-3 border-t border-gray-800">
            <MarketOverview />
          </div>
        )}
      </div>
      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`} />
    </>
  );
};
