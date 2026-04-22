"use client";

import { windowTransform, WINDOWS } from "@/lib/overlayWindows";

interface DisintegrationOverlayProps { progress: number; }

const WIN     = WINDOWS.disintegration;
const ARCHIVO = 'var(--font-archivo-black), "Arial Black", sans-serif';

// Disintegration: p = 0.55 + (f-470)/180 * 0.18
// Part 1 (center, one-at-a-time):
//   f=471-490: p=0.551→0.570  "What if it didn't…"
//   f=491-505: p=0.571→0.585  "What if you could just ask…"
//   f=506-520: p=0.586→0.600  "And get exactly what you need."
// Part 2 (left, stacking):
//   f=521-540: p=0.601→0.620  "No searching."
//   f=541-555: p=0.621→0.635  "No guessing."
//   f=556-570: p=0.636→0.650  "No mistakes."
// Gap: f=571-650 → p=0.651-0.730

const P1A_S = 0.551, P1A_E = 0.570; // "What if it didn't…"
const P1B_S = 0.571, P1B_E = 0.585; // "What if you could…"
const P1C_S = 0.586, P1C_E = 0.600; // "And get exactly…"
const P2A_S = 0.601, P2A_E = 0.620; // "No searching."
const P2B_S = 0.621, P2B_E = 0.635; // "No guessing."
const P2C_S = 0.636, P2C_E = 0.650; // "No mistakes."

function ramp(p: number, a: number, b: number) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}

export default function DisintegrationOverlay({ progress }: DisintegrationOverlayProps) {
  const { opacity: secOp, y: secY, blur: secBlur } = windowTransform(progress, WIN);
  if (secOp < 0.005) return null;

  // ── Part 1: Three questions, one at a time, CENTER ───────────────────────
  const p1aIn  = ramp(progress, P1A_S, P1A_S + 0.008);
  const p1aOut = ramp(progress, P1A_E - 0.006, P1A_E);
  const p1aOp  = progress < P1A_E ? p1aIn : 1 - p1aOut;
  const showP1a = progress >= P1A_S && progress < P1B_S;

  const p1bIn  = ramp(progress, P1B_S, P1B_S + 0.008);
  const p1bOut = ramp(progress, P1B_E - 0.006, P1B_E);
  const p1bOp  = progress < P1B_E ? p1bIn : 1 - p1bOut;
  const showP1b = progress >= P1B_S && progress < P1C_S;

  const p1cIn  = ramp(progress, P1C_S, P1C_S + 0.008);
  const p1cOut = ramp(progress, P1C_E - 0.006, P1C_E);
  const p1cOp  = progress < P1C_E ? p1cIn : 1 - p1cOut;
  const showP1c = progress >= P1C_S && progress < P2A_S;

  // ── Part 2: Three resolutions stacking, LEFT ─────────────────────────────
  const p2aIn = ramp(progress, P2A_S, P2A_S + 0.010);
  const p2bIn = ramp(progress, P2B_S, P2B_S + 0.010);
  const p2cIn = ramp(progress, P2C_S, P2C_S + 0.010);
  const showP2 = progress >= P2A_S;

  const STYLE_TRANSITION = "opacity 0.4s ease-out, transform 0.5s cubic-bezier(0.16,1,0.3,1)";

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10, opacity: secOp, transform: `translateY(${secY}px)`, filter: `blur(${secBlur}px)` }}
    >
      {/* Part 1 — center, one at a time */}
      {showP1a && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: p1aOp, transition: STYLE_TRANSITION }}>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)", fontWeight: 400,
            color: "#f5f5f7", textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.1, padding: "0 8%",
            textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
            What if it didn&apos;t have to be this way?
          </p>
        </div>
      )}
      {showP1b && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: p1bOp, transition: STYLE_TRANSITION }}>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)", fontWeight: 400,
            color: "#f5f5f7", textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.1, padding: "0 8%",
            textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
            What if you could just ask…
          </p>
        </div>
      )}
      {showP1c && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: p1cOp, transition: STYLE_TRANSITION }}>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)", fontWeight: 400,
            color: "#f5f5f7", textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.1, padding: "0 8%",
            textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
            And get exactly what you need.
          </p>
        </div>
      )}

      {/* Part 2 — left, stacking */}
      {showP2 && (
        <div style={{ position: "absolute", top: "50%", left: "8%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {p2aIn > 0.005 && (
            <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 400,
              color: p2bIn > 0.1 ? "rgba(245,245,247,0.45)" : "#f5f5f7",
              letterSpacing: "-0.035em", lineHeight: 1.05,
              opacity: p2aIn, transform: `translateY(${(1 - p2aIn) * 26}px)`, transition: STYLE_TRANSITION,
              textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
              No searching.
            </p>
          )}
          {p2bIn > 0.005 && (
            <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 400,
              color: p2cIn > 0.1 ? "rgba(245,245,247,0.45)" : "#f5f5f7",
              letterSpacing: "-0.035em", lineHeight: 1.05,
              opacity: p2bIn, transform: `translateY(${(1 - p2bIn) * 26}px)`, transition: STYLE_TRANSITION,
              textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
              No guessing.
            </p>
          )}
          {p2cIn > 0.005 && (
            <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 400,
              color: "#f5f5f7",
              letterSpacing: "-0.035em", lineHeight: 1.05,
              opacity: p2cIn, transform: `translateY(${(1 - p2cIn) * 26}px)`, transition: STYLE_TRANSITION,
              textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
              No mistakes.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
