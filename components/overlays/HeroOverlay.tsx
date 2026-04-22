"use client";

import { useEffect, useState } from "react";

interface HeroOverlayProps { progress: number; }

// Font stacks
const ARCHIVO = 'var(--font-archivo-black), "Arial Black", sans-serif';
const SF_PRO  = '"SF Pro Display", "Helvetica Neue", Arial, sans-serif';

// Hero text fades out from frame 1→50 = progress 0.002→0.063
const FADE_START = 0.002;
const FADE_END   = 0.063;

export default function HeroOverlay({ progress }: HeroOverlayProps) {
  const [l1, setL1] = useState(false);
  const [l2, setL2] = useState(false);
  const [l3, setL3] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setL1(true), 100);
    const t2 = setTimeout(() => setL2(true), 380);
    const t3 = setTimeout(() => setL3(true), 650);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  // Fully hidden after frame 50 (progress 0.063)
  if (progress >= FADE_END) return null;

  // Fade out driven by scroll: opacity goes 1→0 as progress goes FADE_START→FADE_END
  const scrollFade = progress <= FADE_START ? 1
    : 1 - Math.min(1, (progress - FADE_START) / (FADE_END - FADE_START));

  const ease = "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1), filter 0.8s cubic-bezier(0.16,1,0.3,1)";

  const hidden = { opacity: 0, transform: "translateY(28px)", filter: "blur(10px)" } as const;
  const visible = { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" } as const;

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
      style={{ zIndex: 10, opacity: scrollFade, willChange: "opacity" }}
    >
      {/* Readability gradient */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 70% 50% at 50% 52%, rgba(0,5,20,0.6) 0%, transparent 100%)",
      }} />

      <div style={{ position: "relative", textAlign: "center", maxWidth: "860px", width: "100%" }}>
        {/* "Read the manual!" — large, Archivo Black */}
        <h1 style={{
          fontFamily: ARCHIVO, fontWeight: 400,
          fontSize: "clamp(2.4rem, 6.5vw, 5.2rem)",
          lineHeight: 1.05, letterSpacing: "-0.02em",
          color: "#f5f5f7", margin: 0,
          transition: ease, ...(l1 ? visible : hidden),
        }}>
          Read the manual!
        </h1>

        {/* "Seriously??" — xl, most dominant, Archivo Black */}
        <p style={{
          fontFamily: ARCHIVO, fontWeight: 400,
          fontSize: "clamp(3.2rem, 9vw, 7.5rem)",
          lineHeight: 0.98, letterSpacing: "-0.035em",
          color: "#f5f5f7", margin: "0.04em 0 0",
          transition: ease, ...(l2 ? visible : hidden),
        }}>
          Seriously??
        </p>

        {/* Subtext — medium, SF Pro */}
        <p style={{
          fontFamily: SF_PRO, fontWeight: 400,
          fontSize: "clamp(0.9rem, 2vw, 1.15rem)",
          lineHeight: 1.7, color: "rgba(245,245,247,0.50)",
          marginTop: "1.8rem", maxWidth: "480px",
          marginLeft: "auto", marginRight: "auto",
          letterSpacing: "0.01em",
          transition: ease, ...(l3 ? visible : hidden),
        }}>
          Hundreds of pages…{" "}
          <span style={{ color: "rgba(245,245,247,0.75)" }}>
            for something that should take seconds.
          </span>
        </p>
      </div>
    </div>
  );
}
