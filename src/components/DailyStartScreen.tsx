import React from "react";
import { 
  Sun, 
  Flame, 
  Zap, 
  Clock, 
  Trophy, 
  Target, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2 
} from "lucide-react";
import { ScheduleItem, UserProfile } from "../types";
import { DISCIPLINE_QUOTES } from "../data/quotes";

interface DailyStartScreenProps {
  userProfile: UserProfile;
  schedule: ScheduleItem[];
  onStartDay: () => void;
}

export const DailyStartScreen: React.FC<DailyStartScreenProps> = ({
  userProfile,
  schedule,
  onStartDay
}) => {
  const quoteIndex = new Date().getDate() % DISCIPLINE_QUOTES.length;
  const quote = DISCIPLINE_QUOTES[quoteIndex];

  // Find Most Important Task (High priority / Deep work)
  const mit = schedule.find(i => i.priority === "Critical" || i.isDeepWork) || schedule[0];

  // Total XP available today
  const totalXP = schedule.reduce((acc, i) => acc + (i.xp || 20), 0);

  // Total duration estimated
  const totalMins = schedule.reduce((acc, i) => acc + (i.durationMins || 30), 0);
  const totalHours = (totalMins / 60).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 max-w-2xl w-full shadow-2xl space-y-8 relative overflow-hidden text-white">
        
        {/* Glow Accent */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-5">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Sun className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Morning Mission Briefing
              </span>
              <h1 className="text-2xl font-black text-white">
                Good Morning, {userProfile.name}!
              </h1>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 block">Streak</span>
            <span className="text-sm font-extrabold text-amber-400 flex items-center justify-end space-x-1">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>{userProfile.streakDays || 1} Days</span>
            </span>
          </div>
        </div>

        {/* Today's Mission Overview Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Available XP
            </span>
            <span className="text-lg font-black text-emerald-400 font-mono">
              +{totalXP} XP
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Estimated Duration
            </span>
            <span className="text-lg font-black text-indigo-400 font-mono">
              {totalHours} Hours
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Energy Prediction
            </span>
            <span className="text-lg font-black text-amber-400 font-mono">
              {userProfile.energyProfile?.sharpHours ? "Peak Flow" : "High (9/10)"}
            </span>
          </div>
        </div>

        {/* Most Important Task Highlight */}
        {mit && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/30 space-y-2">
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Target className="w-4 h-4 text-indigo-400" />
              <span>#1 Most Important Task Today</span>
            </div>
            <div className="text-base font-extrabold text-white">
              {mit.title}
            </div>
            <div className="text-xs text-slate-400">
              Scheduled Time: <strong className="text-slate-200">{mit.time}</strong> • Expected XP: <strong className="text-emerald-400">+{mit.xp} XP</strong>
            </div>
          </div>
        )}

        {/* Mindset Quote */}
        <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-800/80 text-xs text-slate-300 italic">
          "{quote.text}"
          <span className="block mt-1 font-bold text-slate-500 not-italic text-right">— {quote.author}</span>
        </div>

        {/* Begin Today's Mission Action */}
        <button
          onClick={onStartDay}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-sm flex items-center justify-center space-x-2 shadow-xl shadow-indigo-600/30 transition-all group"
        >
          <span>Begin Today's Execution Mission</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

      </div>
    </div>
  );
};
