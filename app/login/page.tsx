"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#050505",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
      fontFamily: "var(--font-inter), sans-serif",
    }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>
        pratham login page link kar
      </h1>
      <Link href="/">
        <button style={{
          padding: "0.8rem 1.6rem",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.2)",
          background: "transparent",
          color: "white",
          cursor: "pointer",
        }}>
          Go Back
        </button>
      </Link>
    </div>
  );
}
