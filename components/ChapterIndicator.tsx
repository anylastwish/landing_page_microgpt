"use client";

import { CHAPTERS, getCurrentChapter } from "@/lib/scrollMapping";

interface ChapterIndicatorProps {
  progress: number;
}

export default function ChapterIndicator({ progress }: ChapterIndicatorProps) {
  const current = getCurrentChapter(progress);

  return (
    <div
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3"
      style={{
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      {/* Progress bar */}
      <div className="hidden sm:flex flex-col gap-0.5">
        {CHAPTERS.map((ch) => (
          <div
            key={ch.id}
            className="w-16 h-0.5 rounded-full transition-all duration-500"
            style={{
              background:
                ch.id === current.id
                  ? "rgba(255,255,255,0.9)"
                  : "rgba(255,255,255,0.15)",
              width: ch.id === current.id ? "40px" : "20px",
            }}
          />
        ))}
      </div>

      {/* Chapter number */}
      <div className="text-right">
        <span
          className="block font-mono text-xs tracking-widest transition-all duration-300"
          style={{ color: "rgba(255,255,255,0.9)" }}
        >
          {String(current.id).padStart(2, "0")}
        </span>
        <span
          className="block font-mono text-xs tracking-widest"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          / {String(CHAPTERS.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
