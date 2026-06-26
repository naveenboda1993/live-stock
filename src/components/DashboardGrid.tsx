'use client';

import { useOverlayStore } from '@/store/overlayStore';
import { OverlayWidget } from './OverlayWidget';

export const DashboardGrid = () => {
  const widgets = useOverlayStore((s) => s.widgets);
  const hydrated = useOverlayStore((s) => s.hydrated);
  const addWidget = useOverlayStore((s) => s.addWidget);

  if (!hydrated) {
    return (
      <div className="relative flex-1" style={{ minHeight: 'calc(100vh - 64px)' }}>
        <div className="flex items-center justify-center h-full">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-700 border-t-blue-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1" style={{ minHeight: 'calc(100vh - 64px)' }}>
      {widgets.map((widget) => (
        <OverlayWidget key={widget.id} widget={widget} />
      ))}
      {widgets.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
          <svg className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-sm mb-4">No widgets on your dashboard</p>
          <button
            onClick={addWidget}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Add Widget
          </button>
        </div>
      )}
    </div>
  );
};
