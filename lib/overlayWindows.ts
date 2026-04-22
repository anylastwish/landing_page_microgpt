/**
 * Strict non-overlapping visibility windows.
 *
 * Frame → Progress mapping (via FRAME_SEGMENTS in scrollMapping.ts):
 *   f=0   → p=0.00  (Hero start)
 *   f=80  → p=0.10  (Hero end / Chip start)
 *   f=240 → p=0.35  (Chip end / Chaos start)
 *   f=470 → p=0.55  (Chaos end / Disintegration start)
 *   f=650 → p=0.73  (Disintegration end / Final start)
 *   f=899 → p=1.00  (Final end)
 */

export interface OverlayWindow {
  start: number;
  fadeInEnd: number;
  fadeOutStart: number;
  end: number;
}

export const WINDOWS = {
  // Hero: f=1→50 fade out, f=51→80 gap
  // Text entry is via mount animation (not scroll), so start≈0
  hero: {
    start:        0.000,
    fadeInEnd:    0.000, // mount handles entry
    fadeOutStart: 0.002, // starts fading at frame ~1 when scroll begins
    end:          0.063, // fully gone by frame 50
  } satisfies OverlayWindow,

  // Chip: f=81→220 text, f=221→230 fade, f=231→240 gap
  chip: {
    start:        0.100,
    fadeInEnd:    0.103,
    fadeOutStart: 0.319, // frame 220
    end:          0.336, // frame 230
  } satisfies OverlayWindow,

  // Chaos: f=241→420 text, f=421→440 fade, f=441→470 gap
  chaos: {
    start:        0.350,
    fadeInEnd:    0.354,
    fadeOutStart: 0.507, // frame 420
    end:          0.524, // frame 440
  } satisfies OverlayWindow,

  // Disintegration: f=471→570 text, fade, f=571→650 gap
  disintegration: {
    start:        0.549,
    fadeInEnd:    0.553,
    fadeOutStart: 0.650, // frame 570
    end:          0.662, // ~frame 580
  } satisfies OverlayWindow,

  // Final: f=651→899 (never fades out)
  final: {
    start:        0.730,
    fadeInEnd:    0.733,
    fadeOutStart: 2.000,
    end:          2.000,
  } satisfies OverlayWindow,
} as const;

export function windowTransform(
  p: number,
  win: OverlayWindow
): { opacity: number; y: number; blur: number } {
  // Use strict < for start so p=0 still renders Hero
  if (p < win.start || p >= win.end) {
    return { opacity: 0, y: p < win.start ? 24 : -20, blur: 0 };
  }
  if (p <= win.fadeInEnd) {
    if (win.fadeInEnd === win.start) return { opacity: 1, y: 0, blur: 0 };
    const t = (p - win.start) / (win.fadeInEnd - win.start);
    return { opacity: t, y: (1 - t) * 24, blur: (1 - t) * 8 };
  }
  if (p <= win.fadeOutStart) return { opacity: 1, y: 0, blur: 0 };
  const t = (p - win.fadeOutStart) / (win.end - win.fadeOutStart);
  return { opacity: 1 - t, y: -t * 20, blur: 0 };
}

/** Local progress 0→1 across a window's hold range (fadeInEnd→fadeOutStart). */
export function localProgress(p: number, win: OverlayWindow): number {
  if (p <= win.fadeInEnd) return 0;
  if (p >= win.fadeOutStart) return 1;
  return (p - win.fadeInEnd) / (win.fadeOutStart - win.fadeInEnd);
}
