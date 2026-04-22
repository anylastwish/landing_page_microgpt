export type FrameLoadProgress = {
  loaded: number;
  total: number;
  percent: number;
};

const TOTAL_FRAMES = 900;
const frames: HTMLImageElement[] = new Array(TOTAL_FRAMES);
let loadedCount = 0;

export function getFrames(): HTMLImageElement[] {
  return frames;
}

export function getTotalFrames(): number {
  return TOTAL_FRAMES;
}

export function preloadFrames(
  onProgress: (progress: FrameLoadProgress) => void,
  onComplete: () => void,
  onError: (err: string) => void
): () => void {
  let cancelled = false;
  loadedCount = 0;

  const BATCH_SIZE = 20;
  let currentBatch = 0;

  function getFramePath(index: number): string {
    const num = String(index + 1).padStart(3, "0");
    return `/frames/ezgif-frame-${num}.jpg`;
  }

  function loadBatch(startIndex: number) {
    if (cancelled) return;

    const end = Math.min(startIndex + BATCH_SIZE, TOTAL_FRAMES);
    let batchDone = 0;
    const batchSize = end - startIndex;

    for (let i = startIndex; i < end; i++) {
      const img = new Image();
      const idx = i;

      img.onload = () => {
        if (cancelled) return;
        frames[idx] = img;
        loadedCount++;
        batchDone++;

        onProgress({
          loaded: loadedCount,
          total: TOTAL_FRAMES,
          percent: Math.round((loadedCount / TOTAL_FRAMES) * 100),
        });

        if (batchDone === batchSize) {
          currentBatch++;
          const nextStart = currentBatch * BATCH_SIZE;
          if (nextStart < TOTAL_FRAMES) {
            requestAnimationFrame(() => loadBatch(nextStart));
          } else if (loadedCount === TOTAL_FRAMES) {
            onComplete();
          }
        }
      };

      img.onerror = () => {
        if (cancelled) return;
        // Gracefully handle missing frame — use a blank placeholder
        const blank = new Image();
        frames[idx] = blank;
        loadedCount++;
        batchDone++;

        onProgress({
          loaded: loadedCount,
          total: TOTAL_FRAMES,
          percent: Math.round((loadedCount / TOTAL_FRAMES) * 100),
        });

        if (batchDone === batchSize) {
          currentBatch++;
          const nextStart = currentBatch * BATCH_SIZE;
          if (nextStart < TOTAL_FRAMES) {
            requestAnimationFrame(() => loadBatch(nextStart));
          } else if (loadedCount === TOTAL_FRAMES) {
            onComplete();
          }
        }
      };

      img.src = getFramePath(i);
    }
  }

  loadBatch(0);

  return () => {
    cancelled = true;
  };
}
