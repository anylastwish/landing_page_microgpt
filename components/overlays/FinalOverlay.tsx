"use client";

import { windowTransform, WINDOWS } from "@/lib/overlayWindows";
import Link from "next/link";
import ConfigureButton from "@/components/ConfigureButton";

interface FinalOverlayProps { progress: number; }

const WIN     = WINDOWS.final;
const ARCHIVO = 'var(--font-archivo-black), "Arial Black", sans-serif';
const SF_PRO  = '"SF Pro Display", "Helvetica Neue", Arial, sans-serif';

// Final: p = 0.73 + (f-650)/249 * 0.27
// Step 1: f=651-680 → p=0.731→0.763  "That's where we come in."
// Step 2: f=681-710 → p=0.764→0.795  "Built for one thing / configurations right."
// Step 3: f=711-740 → p=0.796→0.828  "Powered by AI / Grounded…"
// None:   f=741-829 → p=0.829→0.924  pure animation
// Step 4: f=830-899 → p=0.925→1.000  μGPT wordmark
const S1_S = 0.731, S1_E = 0.763;
const S2_S = 0.764, S2_E = 0.795;
const S3_S = 0.796, S3_E = 0.828;
const S4_S = 0.925;

function ramp(p: number, a: number, b: number) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}

export default function FinalOverlay({ progress }: FinalOverlayProps) {
  const { opacity: secOp } = windowTransform(progress, WIN);
  if (secOp < 0.005) return null;

  const TRANS = "opacity 0.5s ease-out, transform 0.6s cubic-bezier(0.16,1,0.3,1), filter 0.5s ease";

  // Step 1
  const s1In  = ramp(progress, S1_S, S1_S + 0.010);
  const s1Out = ramp(progress, S1_E - 0.008, S1_E);
  const s1Op  = progress < S1_E ? s1In : 1 - s1Out;
  const show1 = progress >= S1_S && progress < S2_S;

  // Step 2
  const s2In  = ramp(progress, S2_S, S2_S + 0.012);
  const s2Out = ramp(progress, S2_E - 0.008, S2_E);
  const s2Op  = progress < S2_E ? s2In : 1 - s2Out;
  const show2 = progress >= S2_S && progress < S3_S;

  // Step 3
  const s3aIn  = ramp(progress, S3_S, S3_S + 0.012);
  const s3bIn  = ramp(progress, S3_S + 0.012, S3_S + 0.024);
  const s3Out  = ramp(progress, S3_E - 0.008, S3_E);
  const s3aOp  = progress < S3_E ? s3aIn : 1 - s3Out;
  const s3bOp  = progress < S3_E ? s3bIn : 1 - s3Out;
  const show3  = progress >= S3_S && progress < S4_S;

  // Step 4 — μGPT
  const s4In   = ramp(progress, S4_S, S4_S + 0.020);
  const s4Sc   = 1 + (1 - s4In) * -0.06;
  const s4Bl   = (1 - s4In) * 18;
  const tagOp  = ramp(progress, S4_S + 0.025, S4_S + 0.045);
  const ctaOp  = ramp(progress, S4_S + 0.045, 0.995);
  const show4  = progress >= S4_S;

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10, opacity: secOp }}
    >
      {/* Step 1 — "That's where we come in." */}
      {show1 && (
        <div className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: s1Op, transform: `translateY(${(1 - s1In) * 34}px)`, transition: TRANS }}>
          <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2.2rem, 6vw, 4.5rem)", fontWeight: 400,
            color: "#f5f5f7", textAlign: "center", letterSpacing: "-0.035em", lineHeight: 1.05, padding: "0 8%",
            textShadow: "0 2px 32px rgba(0,0,0,0.95)" }}>
            That&apos;s where we come in.
          </p>
        </div>
      )}

      {/* Step 2 — "Built for one thing" */}
      {show2 && (
        <div className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: s2Op, transform: `translateY(${(1 - s2In) * 34}px)`, transition: TRANS }}>
          <div style={{ textAlign: "center", padding: "0 8%" }}>
            <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.6rem, 4vw, 3.2rem)", fontWeight: 400,
              color: "rgba(245,245,247,0.72)", letterSpacing: "-0.025em", lineHeight: 1.1,
              textShadow: "0 2px 24px rgba(0,0,0,0.95)" }}>
              Built for one thing —
            </p>
            <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(2rem, 5.5vw, 4.2rem)", fontWeight: 400,
              color: "#f5f5f7", letterSpacing: "-0.035em", lineHeight: 1.05, marginTop: "0.1em",
              textShadow: "0 2px 32px rgba(0,0,0,0.95)" }}>
              getting processor configurations right.
            </p>
          </div>
        </div>
      )}

      {/* Step 3 — "Powered by AI / Grounded in documentation." */}
      {show3 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem", padding: "0 8%" }}>
            <p style={{ fontFamily: ARCHIVO, fontSize: "clamp(1.8rem, 4.5vw, 3.6rem)", fontWeight: 400,
              color: "#f5f5f7", textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.1,
              opacity: s3aOp, transform: `translateY(${(1 - s3aIn) * 28}px)`, transition: TRANS,
              textShadow: "0 2px 28px rgba(0,0,0,0.95)" }}>
              Powered by AI.
            </p>
            <p style={{ fontFamily: SF_PRO, fontSize: "clamp(1.2rem, 3vw, 2.4rem)", fontWeight: 400,
              color: "rgba(245,245,247,0.65)", textAlign: "center", letterSpacing: "-0.01em", lineHeight: 1.2,
              opacity: s3bOp, transform: `translateY(${(1 - s3bIn) * 28}px)`, transition: TRANS,
              textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}>
              Grounded in documentation.
            </p>
          </div>
        </div>
      )}

      {/* Step 4 — μGPT grand reveal */}
      {show4 && (
        <div className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: s4In, transform: `scale(${s4Sc})`, filter: `blur(${s4Bl}px)` }}>
          <div style={{ textAlign: "center", position: "relative" }}>
            {/* Contrast overlay and Ambient glow */}
            <div style={{ position: "absolute", inset: "-100px -150px", borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)",
              pointerEvents: "none", zIndex: 0 }} />
            
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(120,160,255,0.15) 0%, transparent 70%)",
              transform: "scale(3.5)", pointerEvents: "none", zIndex: 0 }} />

            {/* μGPT wordmark */}
            <h2 style={{ fontFamily: ARCHIVO, fontSize: "clamp(5rem, 18vw, 14rem)", fontWeight: 400,
              letterSpacing: "-0.06em", lineHeight: 0.88, position: "relative",
              background: "linear-gradient(135deg, #ffffff 0%, rgba(200,220,255,0.88) 45%, #ffffff 70%, rgba(180,200,255,0.75) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              μGPT
            </h2>

            {/* Tagline */}
            <p style={{ marginTop: "1.2rem", fontSize: "0.68rem", letterSpacing: "0.38em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.28)",
              fontFamily: SF_PRO, opacity: tagOp }}>
              Micro Configuration Intelligence
            </p>

            {/* CTA — ConfigureButton */}
            <div style={{ marginTop: "2.8rem", opacity: ctaOp, display: "flex",
              justifyContent: "center", pointerEvents: ctaOp > 0.5 ? "auto" : "none" }}>
              <ConfigureButton />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

