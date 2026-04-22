"use client";

import { windowTransform, WINDOWS } from "@/lib/overlayWindows";

interface ChipRevealOverlayProps { progress: number; }

const WIN     = WINDOWS.chip;
const ARCHIVO = 'var(--font-archivo-black), "Arial Black", sans-serif';
const SF_PRO  = '"SF Pro Display", "Helvetica Neue", Arial, sans-serif';

// Frame→progress for chip: p = 0.10 + (f-80)/160 * 0.25
// Each line is 20 frames = 20/160 * 0.25 = 0.03125 progress units
const LINES = [
  { text: "To make anything work…",     xl: false },  // f=81-100:  p=0.102→0.131
  { text: "you configure registers.",   xl: true  },  // f=101-120: p=0.132→0.163
  { text: "You set bitfields.",         xl: false },  // f=121-140: p=0.164→0.194
  { text: "You map peripherals.",       xl: false },  // f=141-160: p=0.195→0.225
  { text: "You manage clock systems.",  xl: true  },  // f=161-180: p=0.226→0.256
  { text: "You handle configurations.", xl: false },  // f=181-200: p=0.257→0.288
  { text: "…and much more.",            xl: true  },  // f=201-220: p=0.289→0.319
];
const TOTAL = LINES.length;

// Chip hold window: f=81→220 → local 0→1
// Progress at f=81: 0.102  At f=220: 0.319
const LOCAL_START = 0.102;
const LOCAL_END   = 0.319;

export default function ChipRevealOverlay({ progress }: ChipRevealOverlayProps) {
  const { opacity: secOp, y: secY, blur: secBlur } = windowTransform(progress, WIN);
  if (secOp < 0.005) return null;

  // local 0→1 across exactly frames 81-220
  const local = Math.max(0, Math.min(1, (progress - LOCAL_START) / (LOCAL_END - LOCAL_START)));

  // Which line is active (each gets 1/7 of local)
  const lineCursor  = Math.min(TOTAL - 0.0001, local * TOTAL);
  const activeIndex = Math.floor(lineCursor);
  const slotT       = lineCursor - activeIndex;
  const entryT      = Math.min(1, slotT / 0.30); // line fully in at 30% of its slot

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10, opacity: secOp, transform: `translateY(${secY}px)`, filter: `blur(${secBlur}px)`, willChange: "opacity, transform" }}
    >
      {/* Right-side gradient — no box */}
      <div aria-hidden style={{
        position: "absolute", top: 0, right: 0, bottom: 0, width: "52%",
        background: "linear-gradient(to left, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.28) 60%, transparent 100%)",
        pointerEvents: "none",
      }} />

      {/* Text panel — right side, no box */}
      <div style={{
        position: "absolute", top: "50%", right: "8%",
        transform: "translateY(-50%)", maxWidth: "420px",
        width: "calc(100% - 2rem)",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {LINES.map((line, i) => {
            const isActive = i === activeIndex;
            const isPast   = i < activeIndex;

            let lineOpacity = 0, lineY = 18;
            if (isPast) {
              lineOpacity = 0.42; lineY = 0;
            } else if (isActive) {
              lineOpacity = entryT; lineY = (1 - entryT) * 18;
            }
            // future → opacity 0

            return (
              <p key={i} style={{
                fontFamily: line.xl ? ARCHIVO : SF_PRO,
                fontWeight: line.xl ? 400 : 600,
                fontSize: isActive
                  ? line.xl
                    ? "clamp(1.8rem, 4vw, 2.6rem)"
                    : "clamp(1.4rem, 3vw, 2.0rem)"
                  : "clamp(0.78rem, 1.4vw, 0.92rem)",
                color: isActive ? "#f5f5f7" : "rgba(245,245,247,0.42)",
                lineHeight: 1.3, textAlign: "right",
                opacity: lineOpacity,
                transform: `translateY(${lineY}px)`,
                willChange: "opacity, transform",
                textShadow: isActive
                  ? "0 1px 16px rgba(0,0,0,1), 0 2px 32px rgba(0,0,0,0.8)"
                  : "0 1px 8px rgba(0,0,0,0.9)",
                transition: "font-size 0.5s cubic-bezier(0.16,1,0.3,1), color 0.5s ease, opacity 0.35s ease",
                marginBottom: isActive ? "4px" : "0",
              }}>
                {line.text}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
}
