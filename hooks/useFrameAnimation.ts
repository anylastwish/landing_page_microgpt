"use client";

import { useRef, useCallback } from "react";
import { scrollToFrameIndex } from "@/lib/scrollMapping";
import { getFrames } from "@/lib/frameLoader";

/**
 * Returns a stable drawFrame function.
 * Converts scroll progress → frame index → draws on canvas.
 * All state held in refs — zero React re-renders.
 */
export function useFrameAnimation(
  canvasRef: React.RefObject<HTMLCanvasElement | null>
) {
  // Start at -1 so frame 0 is always drawn on first call
  const currentFrameRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);

  const renderFrame = useCallback(
    (targetIndex: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      if (!force && targetIndex === currentFrameRef.current) return;
      currentFrameRef.current = targetIndex;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const frames = getFrames();
        const img = frames[targetIndex];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const { width: cw, height: ch } = canvas;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        // Cover scaling — fill viewport, crop edges
        const scale = Math.max(cw / iw, ch / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, dw, dh);
      });
    },
    [canvasRef]
  );

  const drawFrame = useCallback(
    (progress: number) => {
      const targetIndex = scrollToFrameIndex(progress);
      renderFrame(targetIndex);
    },
    [renderFrame]
  );

  const drawFirstFrame = useCallback(() => {
    renderFrame(0, true);
  }, [renderFrame]);

  return { drawFrame, drawFirstFrame };
}
