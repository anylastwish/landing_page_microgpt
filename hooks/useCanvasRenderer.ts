"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Pure canvas renderer component (as a hook).
 * Handles canvas sizing and resize events.
 * Calls optional onResize() after each resize so callers can redraw.
 */
export function useCanvasRenderer(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  onResize?: () => void
) {
  const resizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onResizeRef = useRef(onResize);
  onResizeRef.current = onResize;

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Notify caller so it can redraw the current frame
    onResizeRef.current?.();
  }, [canvasRef]);

  useEffect(() => {
    resizeCanvas();

    function handleResize() {
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
      resizeTimerRef.current = setTimeout(() => {
        resizeCanvas();
      }, 100);
    }

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
    };
  }, [resizeCanvas]);
}

