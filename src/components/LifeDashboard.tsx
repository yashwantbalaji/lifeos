import React from "react";
import { 
  Zap, 
  Target, 
  Heart, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  Trophy, 
  Award, 
  Flame, 
  ShieldCheck, 
  BarChart3, 
  Sparkles 
} from "lucide-react";
import { UserProfile } from "../types";

interface LifeDashboardProps {
  userProfile: UserProfile;
}

export const LifeDashboard: React.FC<LifeDashboardProps> = ({ userProfile }) => {
  // Default values if scores aren't populated yet
  const scores = userProfile.scores || {
    disciplineScore: userProfile.disciplineIndex || 88,
    energyScore: 85,
    focusScore: 92,
    recoveryScore: 80,
    healthScore: 86,
    learningScore: 90,
    financialDisciplineScore: 84,
    weeklyConsistency: 94,
    monthlyGrowth: 89,
    lifeBalanceScore: 87
  };

  const SCORE_METRICS = [
    { label: "Discipline Score", score: scores.disciplineScore, icon: ShieldCheck, color: "from-indigo-500 to-purple-500", desc: "Consistency across scheduled time blocks" },
    { label: "Energy Score", score: scores.energyScore, icon: Zap, color: "from-amber-500 to-orange-500", desc: "Peak mental and physical stamina rating" },
    { label: "Focus Score", score: scores.focusScore, icon: Target, color: "from-cyan-500 to-blue-500", desc: "Deep work completion without distractions" },
    { label: "Recovery Score", score: scores.recoveryScore, icon: Activity, color: "from-emerald-500 to-teal-500", desc: "Sleep, rest breaks & wind-down discipline" },
    { label: "Health & Vitality", score: scores.healthScore, icon: Heart, color: "from-rose-500 to-pink-500", desc: "Exercise, hydration & vice control" },
    { label: "Learning & Skill", score: scores.learningScore, icon: BookOpen, color: "from-purple-500 to-indigo-500", desc: "Reading, upskilling & practice time" },
    { label: "Financial Discipline", score: scores.financialDisciplineScore, icon: DollarSign, color: "from-emerald-600 to-green-500", desc: "Adherence to money & trading rules" },
    { label: "Weekly Consistency", score: scores.weeklyConsistency, icon: TrendingUp, color: "from-indigo-400 to-cyan-400", desc: "7-day habit execution stability" },
    { label: "Monthly Growth", score: scores.monthlyGrowth, icon: BarChart3, color: "from-amber-400 to-yellow-500", desc: "Long-term trajectory advancement" },
    { label: "Life Balance Score", score: scores.lifeBalanceScore, icon: Sparkles, color: "from-purple-400 to-pink-400", desc: "Harmony between work, health & family" }
  ];

  return (
    <div className="space-y-8 font-sans text-white">
      
      {/* Top Banner: User Rank & Global Score */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5">
              <Trophy className="w-3.5 h-3.5 text-indigo-400" />
              <span>LifeOS Executive Scorecard</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {userProfile.name}'s Life OS Performance Index
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg">
            Calculated in real-time across 10 vital operating dimensions.
          </p>
        </div>

        {/* Level & XP Gauge */}
        <div className="flex items-center space-x-6 shrink-0 bg-slate-950/60 p-4 sm:p-6 rounded-2xl border border-slate-800">
          <div className="text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Level</span>
            <span className="text-2xl sm:text-3xl font-black text-indigo-400 font-mono">
              Level {userProfile.level || 3}
            </span>
          </div>

          <div className="w-px h-10 bg-slate-800" />

          <div className="text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total XP</span>
            <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
              {userProfile.xp || 1450} XP
            </span>
          </div>
        </div>

      </div>

      {/* Grid of 10 Life Scores */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <span>10 Dimensions of Life Mastery</span>
          </h3>
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            System Average: 87.4%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SCORE_METRICS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3 relative overflow-hidden group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-indigo-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xl font-black font-mono text-white">
                    {item.score}%
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-white mb-0.5">{item.label}</h4>
                  <p className="text-[10px] text-slate-400 leading-tight line-clamp-2">{item.desc}</p>
                </div>

                {/* Meter Bar */}
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className={`bg-gradient-to-r ${item.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
