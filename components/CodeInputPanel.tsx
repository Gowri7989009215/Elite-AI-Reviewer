"use client";

import { motion } from "framer-motion";
import Editor from "@monaco-editor/react";
import { cn } from "@/lib/utils";

interface CodeInputPanelProps {
  code: string;
  onChange: (code: string) => void;
  isFocused: boolean;
  setIsFocused: (focused: boolean) => void;
}

export function CodeInputPanel({ code, onChange, isFocused, setIsFocused }: CodeInputPanelProps) {
  return (
    <motion.div
      animate={{
        scale: isFocused ? 1.01 : 1,
        y: isFocused ? -5 : 0,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "w-full max-w-4xl mx-auto rounded-2xl overflow-hidden glass-panel transition-all duration-500",
        isFocused ? "shadow-[0_0_40px_rgba(139,92,246,0.3)] border-primary/50" : "border-white/10"
      )}
    >
      <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto text-xs font-mono text-foreground/50">input.tsx</div>
      </div>
      
      <div 
        className="h-[400px] w-full relative"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <Editor
          height="100%"
          defaultLanguage="typescript"
          theme="vs-dark"
          value={code}
          onChange={(value) => onChange(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "var(--font-mono)",
            padding: { top: 20, bottom: 20 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            formatOnPaste: true,
          }}
          loading={
            <div className="h-full w-full flex items-center justify-center text-foreground/50">
              Loading editor...
            </div>
          }
        />
      </div>
    </motion.div>
  );
}
