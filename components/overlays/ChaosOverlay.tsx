"use client";

import { windowTransform, WINDOWS } from "@/lib/overlayWindows";

interface ChaosOverlayProps { progress: number; }

const WIN     = WINDOWS.chaos;
const ARCHIVO = 'var(--font-archivo-black), "Arial Black", sans-serif';
const SF_PRO  = '"SF Pro Display", "Helvetica Neue", Arial, sans-serif';

// Chaos: p = 0.35 + (f-240)/230 * 0.20
// Block 1: f=241-300 → p=0.351→0.402
// Block 2: f=301-360 → p=0.402→0.454
// Block 3: f=361-420 → p=0.454→0.507
// Fade:    f=421-440 → p=0.507→0.524  (handled by window fadeOutStart)
const B1_START = 0.351, B1_END = 0.402;
const B2_START = 0.402, B2_END = 0.454;
const B3_START = 0.454, B3_END = 0.507;

function ramp(p: number, a: number, b: number) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}

export default function ChaosOverlay({ progress }: ChaosOverlayProps) {
  const { opacity: secOp, y: secY, blur: secBlur } = windowTransform(progress, WIN);
  if (secOp < 0.005) return null;

  // ── Block 1: LEFT — "Across manuals…" ────────────────────────────────────
  const b1In  = ramp(progress, B1_START, B1_START + 0.010);
  const b1Out = ramp(progress, B1_END - 0.008, B1_END);
  const b1Op  = progress < B1_END ? b1In : 1 - b1Out;
  const b1Y   = (1 - b1In) * 30;

  // ── Block 2: SPLIT left + right ──────────────────────────────────────────
  const b2InL  = ramp(progress, B2_START, B2_START + 0.012);
  const b2InR  = ramp(progress, B2_START + 0.006, B2_START + 0.018);
  const b2Out  = ramp(progress, B2_END - 0.008, B2_END);
  const b2Op   = progress < B1_END ? 0 : Math.min(Math.min(b2InL, b2InR), 1 - b2Out);
  const b2YL   = (1 - b2InL) * 28;
  const b2YR   = (1 - b2InR) * 28;

  // ── Block 3: CENTER — "Simple tasks become frustrating." ─────────────────
  const b3aIn  = ramp(progress, B3_START, B3_START + 0.010);
  const b3bIn  = ramp(progress, B3_START + 0.014, B3_START + 0.024);
  const b3cIn  = ramp(progress, B3_START + 0.028, B3_START + 0.038);
  const b3Op   = progress < B2_END ? 0 : 1; // blocks 3 stays until section fades

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10, opacity: secOp, transform: `translateY(${secY}px)`, filter: `blur(${secBlur}px)` }}
    >

      {/* Block 1 — LEFT */}
      {b1Op > 0.005 && progress < B2_START && (
        <div style={{
          position: "absolute", top: "50%", left: "8%",
          transform: `translateY(calc(-50% + ${b1Y}px))`,
          opacity: b1Op, maxWidth: "520px",
        }}>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 400,
            color: "#f5f5f7", letterSpacing: "-0.03em", lineHeight: 1.05,
            textShadow: "0 2px 24px rgba(0,0,0,0.95)" }}>
            Across manuals and pages…
          </p>
          <p style={{ fontFamily: SF_PRO, fontSize: "clamp(1.2rem, 2.8vw, 2.0rem)", fontWeight: 400,
            color: "rgba(245,245,247,0.65)", marginTop: "0.5rem", letterSpacing: "-0.01em",
            textShadow: "0 2px 18px rgba(0,0,0,0.9)" }}>
            everything is scattered.
          </p>
        </div>
      )}

      {/* Block 2 — SPLIT */}
      {b2Op > 0.005 && progress < B3_START && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "0 8%", opacity: b2Op }}>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)", fontWeight: 400,
            color: "#f5f5f7", letterSpacing: "-0.03em", transform: `translateY(${b2YL}px)`,
            textShadow: "0 2px 24px rgba(0,0,0,0.95)", maxWidth: "42%" }}>
            One step here.
          </p>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)", fontWeight: 400,
            color: "#f5f5f7", letterSpacing: "-0.03em", textAlign: "right",
            transform: `translateY(${b2YR}px)`,
            textShadow: "0 2px 24px rgba(0,0,0,0.95)", maxWidth: "42%" }}>
            Another somewhere else.
          </p>
        </div>
      )}

      {/* Block 3 — CENTER */}
      {b3Op > 0.005 && progress >= B3_START && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "0 8%" }}>
          <p style={{ fontFamily: SF_PRO, fontSize: "clamp(1.4rem, 3.5vw, 2.6rem)", fontWeight: 400,
            color: "rgba(245,245,247,0.72)", textAlign: "center", letterSpacing: "-0.01em",
            opacity: b3aIn, transform: `translateY(${(1 - b3aIn) * 28}px)`,
            textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}>
            Simple tasks become
          </p>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2rem, 5.5vw, 4.2rem)", fontWeight: 400,
            color: "#ff3b30", textAlign: "center", letterSpacing: "-0.035em",
            opacity: b3bIn, transform: `translateY(${(1 - b3bIn) * 28}px)`,
            textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
            frustrating.
          </p>
          <p style={{ fontFamily: SF_PRO, fontSize: "clamp(0.9rem, 2vw, 1.3rem)", fontWeight: 400,
            color: "rgba(245,245,247,0.50)", textAlign: "center", marginTop: "0.8rem",
            opacity: b3cIn, transform: `translateY(${(1 - b3cIn) * 20}px)`,
            textShadow: "0 1px 12px rgba(0,0,0,0.9)" }}>
            Students or experienced — everyone goes through it.
          </p>
        </div>
      )}
    </div>
  );
}
