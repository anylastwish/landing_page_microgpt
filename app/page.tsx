"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "@/components/Loader";
import ChipScroll from "@/components/ChipScroll";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleLoaded = useCallback(() => {
    setIsLoaded(true);
    // Brief delay then reveal content
    setTimeout(() => setShowContent(true), 100);
  }, []);

  return (
    <main style={{ background: "#050505", minHeight: "100vh" }}>
      {/* Loader — always rendered until complete */}
      <Loader onLoaded={handleLoaded} />

      {/* Main experience — revealed after load */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <ChipScroll />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
