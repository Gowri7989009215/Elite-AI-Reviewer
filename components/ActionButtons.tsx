"use client";

import { motion } from "framer-motion";
import { Sparkles, Wand2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionButtonsProps {
  onAnalyze: () => void;
  onOptimize: () => void;
  onClear: () => void;
  isAnalyzing: boolean;
  hasCode: boolean;
}

export function ActionButtons({ onAnalyze, onOptimize, onClear, isAnalyzing, hasCode }: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAnalyze}
        disabled={!hasCode || isAnalyzing}
        className={cn(
          "relative group overflow-hidden px-8 py-4 rounded-xl font-medium tracking-wide transition-all",
          "bg-foreground/5 border border-foreground/10 text-foreground",
          hasCode && !isAnalyzing ? "hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]" : "opacity-50 cursor-not-allowed"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="relative z-10 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Analyze Code
        </span>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOptimize}
        disabled={!hasCode || isAnalyzing}
        className={cn(
          "relative group overflow-hidden px-8 py-4 rounded-xl font-medium tracking-wide transition-all",
          "bg-foreground/5 border border-foreground/10 text-foreground",
          hasCode && !isAnalyzing ? "hover:bg-secondary/20 hover:border-secondary/50 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]" : "opacity-50 cursor-not-allowed"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="relative z-10 flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-secondary" />
          Optimize Code
        </span>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClear}
        disabled={!hasCode || isAnalyzing}
        className={cn(
          "px-6 py-4 rounded-xl font-medium transition-colors border border-foreground/10 flex items-center gap-2",
          hasCode && !isAnalyzing ? "text-foreground/70 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30" : "opacity-50 cursor-not-allowed"
        )}
      >
        <Trash2 className="w-4 h-4" />
        Clear
      </motion.button>
    </div>
  );
}
