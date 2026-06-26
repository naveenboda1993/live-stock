'use client';

import { useCallback, useRef } from 'react';
import { useOverlayStore } from '@/store/overlayStore';

export function useResize(widgetId: string) {
  const updateWidget = useOverlayStore((s) => s.updateWidget);
  const resizeRef = useRef<{ startX: number; startY: number; origW: number; origH: number } | null>(null);

  const onResizeStart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const widget = useOverlayStore.getState().widgets.find((w) => w.id === widgetId);
      if (!widget) return;

      resizeRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origW: widget.width,
        origH: widget.height,
      };

      const onMove = (ev: MouseEvent) => {
        if (!resizeRef.current) return;
        const dw = ev.clientX - resizeRef.current.startX;
        const dh = ev.clientY - resizeRef.current.startY;
        updateWidget(widgetId, {
          width: Math.max(200, resizeRef.current.origW + dw),
          height: Math.max(200, resizeRef.current.origH + dh),
        });
      };

      const onUp = () => {
        resizeRef.current = null;
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [widgetId, updateWidget]
  );

  return { onResizeStart };
}
