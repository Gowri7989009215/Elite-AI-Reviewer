"use client";

import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { CodeInputPanel } from "@/components/CodeInputPanel";
import { ActionButtons } from "@/components/ActionButtons";
import { LoadingState } from "@/components/LoadingState";
import { OutputDisplay, type AnalysisResult } from "@/components/OutputDisplay";

export default function Home() {
  const [code, setCode] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async (action: 'analyze' | 'optimize') => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);

    // Scroll down slightly so loading state is centered
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, action }),
      });
      
      const data = await response.json();
      setResult(data);
      
      // Scroll to results when done
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

    } catch (error) {
      console.error('Failed to analyze code:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setResult(null);
    setIsFocused(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-background selection:bg-primary/30 relative pb-32">
      {/* Background ambient light */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <Hero />
        
        <div className="mt-8 flex flex-col items-center">
          <CodeInputPanel 
            code={code} 
            onChange={setCode}
            isFocused={isFocused}
            setIsFocused={setIsFocused}
          />
          
          <ActionButtons 
            onAnalyze={() => handleAnalyze('analyze')}
            onOptimize={() => handleAnalyze('optimize')}
            onClear={handleClear}
            isAnalyzing={isAnalyzing}
            hasCode={code.trim().length > 0}
          />
        </div>

        <div className="mt-16 w-full flex flex-col items-center min-h-[400px]">
          <LoadingState isVisible={isAnalyzing} />
          
          <div ref={resultsRef} className="w-full">
            {!isAnalyzing && result && (
              <OutputDisplay result={result} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
