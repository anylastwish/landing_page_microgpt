"use client";

import { useRef, useEffect, useState } from "react";
import { useFrameAnimation } from "@/hooks/useFrameAnimation";
import { useCanvasRenderer } from "@/hooks/useCanvasRenderer";
import { getCurrentChapter, mapRange } from "@/lib/scrollMapping";

import HeroOverlay from "@/components/overlays/HeroOverlay";
import Header from "@/components/Header";
import ChipRevealOverlay from "@/components/overlays/ChipRevealOverlay";
import ChaosOverlay from "@/components/overlays/ChaosOverlay";
import DisintegrationOverlay from "@/components/overlays/DisintegrationOverlay";
import FinalOverlay from "@/components/overlays/FinalOverlay";
import ChapterIndicator from "@/components/ChapterIndicator";
import ScrollHint from "@/components/ScrollHint";

/**
 * Scroll inertia constants.
 *
 * LERP_FACTOR  — how quickly the displayed frame chases the scroll target.
 *                Lower = heavier, draggier feel.
 *                0.035 = very heavy drag (user must scroll far to move frames)
 * THRESHOLD    — stop lerping when gap is this small (prevents micro-jitter).
 */
const LERP_FACTOR = 0.035;
const THRESHOLD   = 0.0004;

export default function ChipScroll() {
  const canvasRef     = useRef<HTMLCanvasElement>(null);
  const displayRef    = useRef(0);   // smoothed progress — drives canvas & overlays
  const targetRef     = useRef(0);   // raw scroll progress — updated on scroll event
  const [displayProgress, setDisplayProgress] = useState(0);

  const { drawFrame, drawFirstFrame } = useFrameAnimation(canvasRef);

  // Canvas sizing — on resize, redraw current frame
  useCanvasRenderer(canvasRef, () => {
    drawFrame(displayRef.current);
  });

  // Draw frame 0 once canvas is sized
  useEffect(() => {
    const t = setTimeout(() => drawFirstFrame(), 200);
    return () => clearTimeout(t);
  }, [drawFirstFrame]);

  useEffect(() => {
    let rafId: number | null = null;
    let lastStateValue = -1;

    // ── Read raw scroll position ──────────────────────────────────────────
    function getRawProgress(): number {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return 0;
      return Math.max(0, Math.min(1, window.scrollY / max));
    }

    // ── Scroll handler — only updates the TARGET, never draws directly ────
    function onScroll() {
      targetRef.current = getRawProgress();
    }

    // ── rAF loop — lerps displayRef toward targetRef, then draws ─────────
    function tick() {
      const target  = targetRef.current;
      const current = displayRef.current;
      const diff    = target - current;

      if (Math.abs(diff) > THRESHOLD) {
        // Exponential approach: moves LERP_FACTOR of remaining distance each frame
        displayRef.current = current + diff * LERP_FACTOR;
      } else {
        displayRef.current = target; // snap when close enough
      }

      const p = displayRef.current;

      // Draw canvas — direct, no React
      drawFrame(p);

      // Sync React state only when value has changed meaningfully
      // Round to 3 decimal places (~1000 distinct values) to limit re-renders
      const rounded = Math.round(p * 1000) / 1000;
      if (rounded !== lastStateValue) {
        lastStateValue = rounded;
        setDisplayProgress(p);
      }

      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    onScroll(); // initialise target from current scroll position

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [drawFrame]);

  const showScrollHint = displayProgress < 0.02;

  // Vignette fades in gently as experience begins
  const vignetteOpacity =
    displayProgress < 0.04
      ? mapRange(displayProgress, 0, 0.04) * 0.5
      : 0.5;

  return (
    <>
      <Header progress={displayProgress} />
      {/* Scroll Container — 2500vh + non-linear frame mapping = heavy cinematic pacing */}
      <div className="relative h-[2500vh] w-full" style={{ background: "#050505" }}>
        {/* ── Sticky viewport ─────────────────────────────────────────────── */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">

          {/* Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ background: "#050505" }}
          />

          {/* Radial vignette — cinematic edge darkening */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: vignetteOpacity,
              background:
                "radial-gradient(ellipse at center, transparent 35%, rgba(5,5,5,0.85) 100%)",
            }}
          />

          {/* ── Text overlays — driven by smoothed displayProgress ───────── */}
          <HeroOverlay           progress={displayProgress} />
          <ChipRevealOverlay     progress={displayProgress} />
          <ChaosOverlay          progress={displayProgress} />
          <DisintegrationOverlay progress={displayProgress} />
          <FinalOverlay          progress={displayProgress} />
        </div>
      </div>

      {/* Fixed UI chrome */}
      <ChapterIndicator progress={displayProgress} />
      <ScrollHint visible={showScrollHint} />
    </>
  );
}
