import React, { useEffect, useState } from "react";
import { Sparkles, Brain, Cpu, ShieldCheck, Zap, CheckCircle2 } from "lucide-react";
import { UserProfile } from "../types";

interface AIAnalysisLoadingProps {
  userProfile: UserProfile;
  onFinished: () => void;
}

export const AIAnalysisLoading: React.FC<AIAnalysisLoadingProps> = ({ userProfile, onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  const stages = [
    `Analyzing ${userProfile.profession || "Profession"} circadian sleep-wake parameters...`,
    `Mapping peak mental focus hours for ${userProfile.wakeTime} wake-up...`,
    "Structuring defensive guardrails against identified weakness points...",
    `Locking in ${userProfile.habitsToBuild?.length || 3} positive anchor habits into morning timeline...`,
    "Calculating Discipline Index & generating optimal hour-by-hour schedule..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onFinished();
          }, 600);
          return 100;
        }
        const next = prev + 2;
        if (next > 20 && currentStageIndex === 0) setCurrentStageIndex(1);
        if (next > 45 && currentStageIndex === 1) setCurrentStageIndex(2);
        if (next > 70 && currentStageIndex === 2) setCurrentStageIndex(3);
        if (next > 90 && currentStageIndex === 3) setCurrentStageIndex(4);
        return next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [currentStageIndex, onFinished]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 selection:bg-indigo-500 selection:text-white">
      <div className="w-full max-w-xl bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl text-center relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Animated AI Brain Radar */}
        <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-indigo-500/30 animate-ping" />
          <div className="absolute inset-2 rounded-full border-2 border-purple-500/40 animate-pulse" />
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/40 z-10">
            <Brain className="w-8 h-8 animate-bounce" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
          Generating Your Operating System
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-8">
          LifeOS AI is synthesizing your habits, profession requirements, and physical recovery windows into a master schedule.
        </p>

        {/* Dynamic Stage Text */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-semibold text-indigo-300 min-h-[52px] flex items-center justify-center space-x-2 mb-8">
          <Cpu className="w-4 h-4 text-indigo-400 animate-spin shrink-0" />
          <span className="line-clamp-2">{stages[currentStageIndex]}</span>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="space-y-2">
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
            <div 
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold px-1">
            <span>Discipline Engine v2.0</span>
            <span className="text-indigo-400 font-mono text-sm">{progress}%</span>
          </div>
        </div>

        {/* Calculated Discipline Index Badge */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-center space-x-3 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Calculated Discipline Index Target: <strong className="text-emerald-400">{userProfile.disciplineIndex}%</strong></span>
        </div>

      </div>
    </div>
  );
};
