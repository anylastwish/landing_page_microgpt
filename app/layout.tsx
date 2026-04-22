import type { Metadata } from "next";
import { Inter, Archivo_Black } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const archivoBlack = Archivo_Black({
  weight: "400",
  variable: "--font-archivo-black",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "μGPT — Micro Configuration Intelligence",
  description:
    "AI-powered processor configuration assistant. Built for one thing — getting processor configurations right. No searching. No guessing. No mistakes.",
  keywords: ["μGPT", "MicroGPT", "processor configuration", "AI", "embedded systems"],
  openGraph: {
    title: "μGPT — Micro Configuration Intelligence",
    description: "Getting processor configurations right, powered by AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivoBlack.variable} h-full antialiased`}>
      <body
        className="min-h-full overflow-x-hidden"
        style={{ background: "#050505", color: "#ffffff" }}
      >
        {children}
      </body>
    </html>
  );
}
