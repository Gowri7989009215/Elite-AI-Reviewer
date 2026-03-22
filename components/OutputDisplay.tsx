"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, AlertTriangle, Info, Zap, ChevronDown } from "lucide-react";
import { useState } from "react";
import Editor from "@monaco-editor/react";
import { cn } from "@/lib/utils";

export interface AnalysisResult {
  complexity: {
    time: string;
    space: string;
  };
  issues: Array<{ type: 'error' | 'warning' | 'info'; title: string; description: string }>;
  suggestions: Array<{ title: string; details: string }>;
  optimizedCode: string;
}

export function OutputDisplay({ result }: { result: AnalysisResult | null }) {
  const [copied, setCopied] = useState(false);
  const [expandedSuggestion, setExpandedSuggestion] = useState<number | null>(null);

  if (!result) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(result.optimizedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants: import("framer-motion").Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto mt-16 space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Complexity Cards */}
        <motion.div variants={itemVariants} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center space-y-2">
          <div className="text-secondary/80 font-medium uppercase tracking-wider text-sm">Time Complexity</div>
          <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-400">
            {result.complexity.time}
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center space-y-2">
          <div className="text-primary/80 font-medium uppercase tracking-wider text-sm">Space Complexity</div>
          <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
            {result.complexity.space}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          {/* Issues */}
          <motion.div variants={itemVariants} className="glass-panel p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              Code Smells & Issues
            </h3>
            <div className="space-y-3">
              {result.issues.map((issue, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                >
                  {issue.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-400 mt-1 shrink-0" /> :
                   issue.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-yellow-400 mt-1 shrink-0" /> :
                   <Info className="w-4 h-4 text-blue-400 mt-1 shrink-0" />}
                  <div>
                    <div className="font-medium text-foreground/90 text-sm">{issue.title}</div>
                    <div className="text-foreground/60 text-xs mt-1 leading-relaxed">{issue.description}</div>
                  </div>
                </motion.div>
              ))}
              {result.issues.length === 0 && (
                <div className="text-green-400 text-sm py-2 flex items-center gap-2">
                  <Check className="w-4 h-4" /> No major issues detected.
                </div>
              )}
            </div>
          </motion.div>

          {/* Suggestions */}
          <motion.div variants={itemVariants} className="glass-panel p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Optimizations
            </h3>
            <div className="space-y-2">
              {result.suggestions.map((sug, idx) => (
                <div key={idx} className="border border-white/10 rounded-lg overflow-hidden bg-white/5">
                  <button
                    onClick={() => setExpandedSuggestion(expandedSuggestion === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="font-medium text-sm text-foreground/90">{sug.title}</span>
                    <ChevronDown className={cn("w-4 h-4 text-foreground/50 transition-transform", expandedSuggestion === idx && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {expandedSuggestion === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 text-sm text-foreground/60 border-t border-white/10 mt-2">
                          {sug.details}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Optimized Code Editor */}
        <motion.div variants={itemVariants} className="glass-panel rounded-2xl overflow-hidden flex flex-col h-[600px] border border-primary/30 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
              Optimized Output
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 text-xs font-medium text-foreground/70 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md border border-white/10"
            >
              {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Copy Code"}
            </button>
          </div>
          <div className="flex-1 w-full bg-[#1e1e1e]">
             <Editor
                height="100%"
                defaultLanguage="typescript"
                theme="vs-dark"
                value={result.optimizedCode}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "var(--font-mono)",
                  padding: { top: 20, bottom: 20 },
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                }}
              />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
