"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { preloadFrames, type FrameLoadProgress } from "@/lib/frameLoader";

interface LoaderProps {
  onLoaded: () => void;
}

export default function Loader({ onLoaded }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "fadeout">("loading");
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    cancelRef.current = preloadFrames(
      (p: FrameLoadProgress) => {
        setProgress(p.percent);
      },
      () => {
        // Small delay before fade — feels more premium
        setTimeout(() => {
          setPhase("fadeout");
          setTimeout(() => {
            onLoaded();
          }, 900);
        }, 400);
      },
      (err: string) => {
        console.error("Frame load error:", err);
        // Even on error, proceed
        setPhase("fadeout");
        setTimeout(onLoaded, 900);
      }
    );

    return () => {
      cancelRef.current?.();
    };
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {phase === "loading" && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: "#050505" }}
        >
          {/* Progress bar area */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="flex flex-col items-center gap-5 w-64"
          >
            {/* Track */}
            <div className="w-full h-px bg-white/10 relative overflow-hidden rounded-full">
              <motion.div
                className="absolute left-0 top-0 h-full bg-white/80 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>

            {/* Percentage */}
            <span className="font-mono text-white/40 text-xs tracking-widest">
              {String(progress).padStart(3, "0")}%
            </span>
          </motion.div>

          {/* Ambient bottom blur */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 rounded-full blur-3xl"
            style={{ background: "rgba(255,255,255,0.02)" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
