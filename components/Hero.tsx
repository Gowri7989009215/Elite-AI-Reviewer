"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [text, setText] = useState("");
  const fullText = "Analyze. Optimize. Elevate Your Code.";

  useEffect(() => {
    setMounted(true);
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full py-20 overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Floating particles */}
      {mounted && [...Array(6)].map((_, i) => (
        <div
          key={i}
          className={cn(
            "absolute w-2 h-2 rounded-full bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.5)] animate-float",
          )}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`
          }}
        />
      ))}

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-bold tracking-tight z-10"
      >
        <span className="text-gradient">Elite</span> AI Reviewer
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-xl md:text-2xl text-foreground/80 h-8 z-10"
      >
        {text}
        <span className="inline-block w-[3px] h-[1em] bg-primary ml-1 animate-blink align-middle" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="mt-4 text-foreground/50 max-w-xl text-center z-10"
      >
        Experience next-generation code analysis. Paste your code below to instantly uncover issues, optimize complexity, and elevate your architecture to production-grade standards.
      </motion.p>
    </div>
  );
}
