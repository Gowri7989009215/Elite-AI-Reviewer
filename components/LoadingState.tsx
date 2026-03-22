"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const textStates = [
  "Reading structure...",
  "Analyzing complexity...",
  "Identifying smells...",
  "Optimizing logic...",
  "Finalizing perfect code...",
];

export function LoadingState({ isVisible }: { isVisible: boolean }) {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    setTextIndex(0);
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % textStates.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-full flex flex-col items-center justify-center py-20"
        >
          {/* AI Thinking Animation (Rings / Waves) */}
          <div className="relative w-32 h-32 flex items-center justify-center mb-8">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 border border-primary/30 rounded-full border-t-primary"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="absolute inset-2 border border-secondary/30 rounded-full border-b-secondary"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-12 h-12 bg-gradient-to-tr from-primary to-secondary rounded-full shadow-[0_0_30px_rgba(139,92,246,0.6)]"
            />
          </div>

          <div className="h-8 overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.p
                key={textIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-center min-w-[300px]"
              >
                {textStates[textIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
