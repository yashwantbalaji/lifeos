import React from "react";
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Lock, 
  Crown, 
  ArrowRight,
  Flame,
  CheckCircle2
} from "lucide-react";
import { ScheduleItem, UserProfile } from "../types";

interface RoutinePreviewProps {
  userProfile: UserProfile;
  schedule: ScheduleItem[];
  onUnlockClick: () => void;
  onProceedToDashboard: () => void;
}

export const RoutinePreview: React.FC<RoutinePreviewProps> = ({
  userProfile,
  schedule,
  onUnlockClick,
  onProceedToDashboard
}) => {
  const isUnlocked = userProfile.isPaid;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 mb-8 text-center relative overflow-hidden backdrop-blur-xl">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>Personalized Operating System Generated</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Your Daily LifeOS Routine is Ready
        </h1>

        <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
          Tailored specifically for <strong className="text-indigo-400">{userProfile.profession}</strong> with wake-up at <strong>{userProfile.wakeTime}</strong> and sleep target at <strong>{userProfile.sleepTime}</strong>.
        </p>

        {/* Big Discipline Index Pill */}
        <div className="inline-flex items-center space-x-3 px-6 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-xl">
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Calculated Discipline Score</div>
            <div className="text-2xl font-black text-emerald-400 font-mono">{userProfile.disciplineIndex}%</div>
          </div>
          <div className="w-px h-8 bg-slate-800" />
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Time Blocks</div>
            <div className="text-2xl font-black text-indigo-400 font-mono">{schedule.length}</div>
          </div>
        </div>
      </div>

      {/* Hour-by-Hour Timeline Summary Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-8 shadow-2xl backdrop-blur-md">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
          <Clock className="w-5 h-5 text-indigo-400" />
          <span>Timeline Preview (Wake to Sleep)</span>
        </h2>

        <div className="space-y-3">
          {schedule.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono font-bold text-indigo-400 w-28 shrink-0">{item.time}</span>
                <div>
                  <div className="text-sm font-bold text-slate-200">{item.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.description}</div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-400 shrink-0">
                +{item.xp} XP
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Activation Action Button */}
      <div className="text-center">
        {!isUnlocked ? (
          <button
            onClick={onUnlockClick}
            className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-base shadow-2xl shadow-amber-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-3 mx-auto"
          >
            <Crown className="w-5 h-5 fill-slate-950" />
            <span>Unlock Lifetime Access to My Routine (₹65)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={onProceedToDashboard}
            className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-base shadow-2xl shadow-indigo-600/30 transition-all flex items-center justify-center space-x-3 mx-auto"
          >
            <span>Go to Today's Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
        <p className="text-xs text-slate-500 mt-3">
          100% Discipline Guarantee • Zero Subscription Fee • Instant Activation
        </p>
      </div>

    </div>
  );
};
