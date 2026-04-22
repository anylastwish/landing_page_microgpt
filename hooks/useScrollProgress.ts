"use client";

import { useEffect, useRef } from "react";

/**
 * Returns a ref that always holds the latest normalized scroll progress (0–1).
 * Uses a scroll event listener on window — no React state, no re-renders.
 * Calls onProgress callback on every scroll event via requestAnimationFrame.
 */
export function useScrollProgress(
  onProgress: (progress: number) => void
): void {
  const rafRef = useRef<number | null>(null);
  const latestProgress = useRef<number>(0);

  useEffect(() => {
    function handleScroll() {
      if (rafRef.current !== null) return; // Throttle to one RAF per frame

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const scrollTop = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
        const clamped = Math.max(0, Math.min(1, progress));

        if (clamped !== latestProgress.current) {
          latestProgress.current = clamped;
          onProgress(clamped);
        }
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Fire once to initialize
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [onProgress]);
}
