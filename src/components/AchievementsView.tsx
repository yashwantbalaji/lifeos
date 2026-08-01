import React from "react";
import { Award, Zap, ShieldAlert, Flame, Crown, CheckCircle2, Lock, Star } from "lucide-react";
import { INITIAL_ACHIEVEMENTS } from "../data/achievements";
import { UserProfile } from "../types";

interface AchievementsViewProps {
  userProfile: UserProfile;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({ userProfile }) => {
  const levelXpRequirement = userProfile.level * 500;
  const currentLevelProgress = Math.min(100, Math.round((userProfile.xp / levelXpRequirement) * 100));

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
          <Award className="w-3.5 h-3.5" />
          <span>Gamified Execution Milestones</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Spartan Achievements & Titles
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Earn XP, unlock discipline medals, and advance your rank title.
        </p>
      </div>

      {/* Level Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/30 shadow-2xl backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-indigo-600/40">
              L{userProfile.level}
            </div>
            <div>
              <div className="text-lg font-extrabold text-white">
                {userProfile.level === 1 ? "Discipline Novice" : userProfile.level === 2 ? "Execution Apprentice" : "Spartan Master"}
              </div>
              <div className="text-xs text-slate-400">Total XP: <strong className="text-indigo-400">{userProfile.xp} XP</strong></div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-slate-400">Next Rank Threshold</div>
            <div className="text-sm font-mono font-bold text-indigo-300">{userProfile.xp} / {levelXpRequirement} XP</div>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div>
          <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${currentLevelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INITIAL_ACHIEVEMENTS.map((ach) => (
          <div
            key={ach.id}
            className={`p-5 rounded-2xl border transition-all flex items-start space-x-4 ${
              ach.unlocked
                ? "bg-slate-900/80 border-indigo-500/50 shadow-xl"
                : "bg-slate-950/40 border-slate-800/80 opacity-60"
            }`}
          >
            <div className={`p-3 rounded-2xl shrink-0 ${
              ach.unlocked ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30" : "bg-slate-800 text-slate-500"
            }`}>
              {ach.unlocked ? <CheckCircle2 className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-white">{ach.title}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  +{ach.xpReward} XP
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">{ach.description}</p>
              {ach.unlocked && (
                <div className="text-[10px] font-bold text-emerald-400 mt-2 flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Unlocked</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
