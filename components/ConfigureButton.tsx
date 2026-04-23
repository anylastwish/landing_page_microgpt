"use client";

import Link from "next/link";
import "@/app/globals.css"; // Ensure globals are loaded, but we'll use inline styles or existing global classes

export default function ConfigureButton() {
  return (
    <Link href="https://micro-gpt-frontend.vercel.app/" style={{ textDecoration: 'none', pointerEvents: 'auto', position: 'relative', zIndex: 50 }}>
      <div className="cta-container">
        <button className="cta-btn" style={{ fontFamily: 'var(--font-inter)' }}>
          Let&apos;s Configure
        </button>
      </div>
    </Link>
  );
}
