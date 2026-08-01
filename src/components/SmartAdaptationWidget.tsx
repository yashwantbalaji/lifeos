import React, { useState, useEffect } from "react";
import { Zap, ArrowUpRight, ArrowDownRight, RefreshCw, CheckCircle2, Sparkles, AlertCircle, X, ArrowRightLeft, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { ScheduleItem } from "../types";
import { detectSmartAdaptationSwap, executeScheduleSwap, SwapSuggestion } from "../utils/smartAdaptation";

interface SmartAdaptationWidgetProps {
  schedule: ScheduleItem[];
  onUpdateSchedule: (newSchedule: ScheduleItem[]) => void;
  onOpenAICoach?: () => void;
}

export const SmartAdaptationWidget: React.FC<SmartAdaptationWidgetProps> = ({
  schedule,
  onUpdateSchedule,
  onOpenAICoach
}) => {
  const [suggestion, setSuggestion] = useState<SwapSuggestion | null>(null);
  const [dismissed, setDismissed] = useState<boolean>(false);
  const [justSwapped, setJustSwapped] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Analyze schedule whenever schedule changes
  useEffect(() => {
    const found = detectSmartAdaptationSwap(schedule);
    setSuggestion(found);
    if (!found) {
      setDismissed(false);
    }
  }, [schedule]);

  const handleApplySwap = () => {
    if (!suggestion) return;
    
    const updated = executeScheduleSwap(
      schedule,
      suggestion.earlierItem.id,
      suggestion.laterItem.id
    );

    onUpdateSchedule(updated);
    setJustSwapped(true);
    setDismissed(true);

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setJustSwapped(false);
    }, 5000);
  };

  const handleManualReAnalyze = () => {
    setIsAnalyzing(true);
    setDismissed(false);
    setTimeout(() => {
      const found = detectSmartAdaptationSwap(schedule);
      setSuggestion(found);
      setIsAnalyzing(false);
    }, 600);
  };

  if (justSwapped) {
    return (
      <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-between shadow-lg backdrop-blur-md animate-fade-in">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>
            <strong>Smart Swap Applied!</strong> High-leverage focus task moved up into your prime execution window.
          </span>
        </div>
        <button
          onClick={() => setJustSwapped(false)}
          className="text-emerald-400 hover:text-white p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // If dismissed or no swap suggestion found
  if (dismissed || !suggestion) {
    return (
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2 text-slate-300 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {suggestion
              ? "Smart Adaptation suggestion dismissed."
              : "Schedule Energy Optimized: High-energy focus blocks are positioned in your prime window."}
          </span>
        </div>

        <button
          onClick={handleManualReAnalyze}
          disabled={isAnalyzing}
          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 font-bold flex items-center space-x-1.5 transition-colors text-[11px]"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${isAnalyzing ? "animate-spin" : ""}`} />
          <span>{isAnalyzing ? "Analyzing Schedule..." : "Run AI Smart Adapt Check"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-500/30 shadow-2xl backdrop-blur-xl relative overflow-hidden space-y-4">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-indigo-500/20 pb-3">
        <div className="flex items-center space-x-2">
          <span className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center space-x-1">
              <span>AI Smart Adaptation</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px]">
                {suggestion.confidenceScore}% Leverage Match
              </span>
            </div>
            <h3 className="text-sm font-extrabold text-white">
              Optimize Schedule: Prioritize High Energy Focus Task
            </h3>
          </div>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
          title="Dismiss suggestion"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Reasoning Note */}
      <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80">
        <strong className="text-amber-400">AI Heuristic Insight:</strong> {suggestion.reason}
      </p>

      {/* Swap Visualization Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        
        {/* High Energy Task (Move UP) */}
        <div className="p-3.5 rounded-2xl bg-indigo-950/50 border border-indigo-500/40 relative">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center space-x-1">
              <ArrowUpRight className="w-3 h-3 text-amber-400" />
              <span>Move Up to {suggestion.earlierItem.time}</span>
            </span>
            <span className="text-xs font-mono font-bold text-slate-400">
              Energy {suggestion.laterItem.energyScore || 9}/10
            </span>
          </div>

          <div className="text-xs font-extrabold text-white mt-1">
            ⚡ {suggestion.laterItem.title}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
            Currently scheduled later at: {suggestion.laterItem.time}
          </div>
        </div>

        {/* Low Energy Task (Move BACK) */}
        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 relative">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400 flex items-center space-x-1">
              <ArrowDownRight className="w-3 h-3 text-slate-400" />
              <span>Shift to {suggestion.laterItem.time}</span>
            </span>
            <span className="text-xs font-mono font-bold text-slate-500">
              Low Cognitive Load
            </span>
          </div>

          <div className="text-xs font-extrabold text-slate-300 mt-1">
            ☕ {suggestion.earlierItem.title}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
            Currently scheduled earlier at: {suggestion.earlierItem.time}
          </div>
        </div>

      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          onClick={handleApplySwap}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <ArrowRightLeft className="w-4 h-4" />
          <span>Apply Smart Swap (Optimize Schedule)</span>
        </button>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setDismissed(true)}
            className="px-3 py-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            Keep As Is
          </button>
          
          {onOpenAICoach && (
            <button
              onClick={onOpenAICoach}
              className="px-3 py-2 rounded-xl text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 transition-colors font-semibold"
            >
              Ask AI Coach
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
