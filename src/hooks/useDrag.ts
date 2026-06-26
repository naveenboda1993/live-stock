'use client';

import { useCallback, useRef } from 'react';
import { useOverlayStore } from '@/store/overlayStore';

export function useDrag(widgetId: string) {
  const updateWidget = useOverlayStore((s) => s.updateWidget);
  const setActiveWidget = useOverlayStore((s) => s.setActiveWidget);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setActiveWidget(widgetId);
      const widget = useOverlayStore.getState().widgets.find((w) => w.id === widgetId);
      if (!widget) return;

      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: widget.x,
        origY: widget.y,
      };

      const onMove = (ev: MouseEvent) => {
        if (!dragRef.current) return;
        const dx = ev.clientX - dragRef.current.startX;
        const dy = ev.clientY - dragRef.current.startY;
        updateWidget(widgetId, {
          x: Math.max(0, dragRef.current.origX + dx),
          y: Math.max(0, dragRef.current.origY + dy),
        });
      };

      const onUp = () => {
        dragRef.current = null;
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [widgetId, updateWidget, setActiveWidget]
  );

  return { onMouseDown };
}
