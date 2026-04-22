"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ConfigureButton from "./ConfigureButton";
import HamburgerMenu from "./HamburgerMenu";
import { MenuOverlay } from "./MenuOverlay";

interface HeaderProps {
  progress?: number;
}

function ramp(p: number, a: number, b: number) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}

export default function Header({ progress = 0 }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Transition between 5% and 10% scroll progress
  const t = ramp(progress, 0.05, 0.10);

  const centerOp = 1 - t;
  const centerY = -t * 20;

  const ctaOp = 1 - t;
  const hamburgerOp = t;

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full z-[60] flex items-center justify-between"
        style={{
          padding: "20px 40px",
          background: "transparent",
          backdropFilter: "none",
          fontFamily: "var(--font-inter), sans-serif",
          pointerEvents: "none", // Let clicks pass through empty areas
        }}
      >
        {/* LEFT: Logo */}
        <div className="relative flex items-center" style={{ width: '220px', height: '42px' }}>
          {/* Logo 1: Full Logo */}
          <Link href="/" style={{ pointerEvents: "auto" }}>
            <div
              className="absolute left-0 top-0"
              style={{
                height: "90px",
                width: "250px",
              }}
            >
              <Image
                src="/header-section/logo1.png"
                alt="μGPT Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>
        </div>

        {/* CENTER: Blurred Menu Strip */}
        <div 
          className="hidden md:flex flex-1 justify-center" 
          style={{ 
            paddingLeft: "20vw",
            opacity: centerOp,
            transform: `translateY(${centerY}px)`,
            pointerEvents: centerOp > 0.5 ? "auto" : "none",
            transition: "opacity 0.1s, transform 0.1s linear",
          }}
        >
          <div
            className="flex items-center gap-12 rounded-full border border-white/5"
            style={{
              marginTop: "25px",  
              padding: "10px 36px",
              background: "rgba(255, 255, 255, 0.025)",
              backdropFilter: "blur(16px)",
            }}
          >
            {["Technology", "Solutions", "Company", "Resources"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white/80 hover:text-white transition-colors"
                style={{ fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.02em" }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT: CTA Button & Hamburger */}
        <div className="relative flex items-center justify-end" style={{ width: '260px', height: '40px' }}>
          
          {/* CTA Button */}
          <div
            className="absolute right-0"
            style={{
              marginTop: "25px", 
              opacity: ctaOp,
              pointerEvents: ctaOp > 0.5 ? "auto" : "none",
              transition: "opacity 0.1s linear",
            }}
          >
            <ConfigureButton />
          </div>

          {/* Hamburger Menu */}
          <div
            className="absolute right-0"
            style={{
              marginTop: "25px", 
              marginRight: "15px", 
              opacity: hamburgerOp,
              pointerEvents: hamburgerOp > 0.5 ? "auto" : "none",
              transition: "opacity 0.1s linear",
            }}
          >
            <HamburgerMenu isOpen={menuOpen} onChange={setMenuOpen} />
          </div>
        </div>
      </header>

      {/* Full-Screen Overlay Navigation */}
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
