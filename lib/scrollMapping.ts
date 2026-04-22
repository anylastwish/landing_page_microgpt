export type Chapter = {
  id: number;
  label: string;
  start: number; // normalized 0–1
  end: number;   // normalized 0–1
};

export const CHAPTERS: Chapter[] = [
  { id: 1, label: "Hero",           start: 0.000, end: 0.100 },
  { id: 2, label: "Chip Reveal",    start: 0.100, end: 0.350 },
  { id: 3, label: "Paper Chaos",    start: 0.350, end: 0.550 },
  { id: 4, label: "Disintegration", start: 0.550, end: 0.730 },
  { id: 5, label: "Final Reveal",   start: 0.730, end: 1.000 },
];

/**
 * Piecewise-linear frame mapping — aligned to chapter frame boundaries.
 *
 *   p=0.00 → f=0    Hero start
 *   p=0.10 → f=80   Hero end   (80 frames, 10% scroll)
 *   p=0.35 → f=240  Chip end   (160 frames, 25% scroll — most scroll per frame)
 *   p=0.55 → f=470  Chaos end  (230 frames, 20% scroll)
 *   p=0.73 → f=650  Disint end (180 frames, 18% scroll)
 *   p=1.00 → f=899  Final end  (249 frames, 27% scroll)
 */
const FRAME_SEGMENTS = [
  { p: 0.00, f: 0   },
  { p: 0.10, f: 80  },
  { p: 0.35, f: 240 },
  { p: 0.55, f: 470 },
  { p: 0.73, f: 650 },
  { p: 1.00, f: 899 },
] as const;

export function scrollToFrameIndex(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < FRAME_SEGMENTS.length - 1; i++) {
    const a = FRAME_SEGMENTS[i];
    const b = FRAME_SEGMENTS[i + 1];
    if (p <= b.p) {
      const t = (p - a.p) / (b.p - a.p);
      return Math.round(a.f + t * (b.f - a.f));
    }
  }
  return 899;
}

/**
 * Returns the current chapter based on scroll progress.
 */
export function getCurrentChapter(progress: number): Chapter {
  for (const chapter of CHAPTERS) {
    if (progress >= chapter.start && progress <= chapter.end) {
      return chapter;
    }
  }
  return CHAPTERS[CHAPTERS.length - 1];
}

/**
 * Returns local progress within a chapter (0–1).
 */
export function getChapterProgress(progress: number, chapter: Chapter): number {
  const range = chapter.end - chapter.start;
  if (range <= 0) return 0;
  return Math.max(0, Math.min(1, (progress - chapter.start) / range));
}

/**
 * Linear interpolation helper.
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Maps a global scroll progress to a local overlay progress within a given range.
 * Returns 0 before rangeStart, 1 after rangeEnd, linearly interpolated between.
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number = 0,
  outMax: number = 1
): number {
  if (inMax === inMin) return outMin;
  const t = (value - inMin) / (inMax - inMin);
  return outMin + Math.max(0, Math.min(1, t)) * (outMax - outMin);
}
