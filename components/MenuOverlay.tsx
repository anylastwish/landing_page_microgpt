"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-95'
      }`}
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <nav className="flex flex-col items-center gap-8">
        {['Technology', 'Solutions', 'Company', 'Resources'].map((item) => (
          <Link key={item} href="#" className="text-3xl font-medium text-white/80 hover:text-white transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>
            {item}
          </Link>
        ))}
        <div className="mt-8">
          <Link href="/login" style={{ textDecoration: 'none' }}>
            <div className="cta-container">
              <button className="cta-btn" style={{ fontFamily: 'var(--font-inter)' }}>
                Let&apos;s Configure
              </button>
            </div>
          </Link>
        </div>
      </nav>
    </div>
  );
}
