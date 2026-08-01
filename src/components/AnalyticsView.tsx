import React from "react";
import { BarChart2, TrendingUp, Clock, Flame, Calendar, PieChart, ShieldCheck } from "lucide-react";
import { UserProfile } from "../types";

interface AnalyticsViewProps {
  userProfile: UserProfile;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ userProfile }) => {
  // Mock 28-day habit consistency grid
  const daysGrid = Array.from({ length: 28 }, (_, i) => {
    const activeLevel = Math.floor(Math.sin(i * 0.8) * 2) + 2; // 1 to 4
    return { day: i + 1, level: Math.max(1, Math.min(4, activeLevel)) };
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
          <BarChart2 className="w-3.5 h-3.5" />
          <span>Execution Analytics & Trends</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Discipline & Consistency Metrics
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Quantitative tracking of your time allocation, peak productivity windows, and daily consistency.
        </p>
      </div>

      {/* Top 4 KPI Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Discipline Score</div>
          <div className="text-3xl font-black text-emerald-400 font-mono">{userProfile.disciplineIndex}%</div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">Top 5% in {userProfile.profession}</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Current Streak</div>
          <div className="text-3xl font-black text-amber-400 font-mono flex items-center space-x-1">
            <Flame className="w-6 h-6 fill-amber-400" />
            <span>{userProfile.streakDays}d</span>
          </div>
          <div className="text-[10px] text-amber-500 font-semibold mt-1">Personal Best Execution</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Deep Work Logged</div>
          <div className="text-3xl font-black text-indigo-400 font-mono">5.5 hrs/d</div>
          <div className="text-[10px] text-indigo-400 font-semibold mt-1">+1.2 hrs vs average</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Total XP Earned</div>
          <div className="text-3xl font-black text-purple-400 font-mono">{userProfile.xp}</div>
          <div className="text-[10px] text-purple-400 font-semibold mt-1">Level {userProfile.level} Rank</div>
        </div>

      </div>

      {/* Habit Consistency Heatmap Grid */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>28-Day Habit Consistency Heatmap</span>
          </h2>
          <span className="text-xs text-slate-400 font-semibold">4 Weeks Execution</span>
        </div>

        <div className="grid grid-cols-7 gap-2 pt-2">
          {daysGrid.map((item) => (
            <div
              key={item.day}
              className={`h-10 rounded-xl border flex items-center justify-center text-xs font-bold transition-all ${
                item.level === 4
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20"
                  : item.level === 3
                  ? "bg-emerald-600/60 text-white border-emerald-500/40"
                  : item.level === 2
                  ? "bg-emerald-900/40 text-emerald-300 border-emerald-800"
                  : "bg-slate-950 text-slate-600 border-slate-800"
              }`}
              title={`Day ${item.day}: Level ${item.level} Execution`}
            >
              D{item.day}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end space-x-2 text-[10px] text-slate-500 font-bold pt-2">
          <span>Less</span>
          <div className="w-3 h-3 rounded bg-slate-950 border border-slate-800" />
          <div className="w-3 h-3 rounded bg-emerald-900/40" />
          <div className="w-3 h-3 rounded bg-emerald-600/60" />
          <div className="w-3 h-3 rounded bg-emerald-500" />
          <span>More</span>
        </div>
      </div>

      {/* Time Allocation Distribution */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <PieChart className="w-4 h-4 text-indigo-400" />
          <span>Daily Time Category Allocation</span>
        </h2>

        <div className="space-y-3 pt-2">
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-indigo-300">Deep Work & Core Execution</span>
              <span className="text-slate-400">42% (5.5 hrs)</span>
            </div>
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-indigo-500 h-full w-[42%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-emerald-300">Health, Gym & Physical Recovery</span>
              <span className="text-slate-400">18% (2.3 hrs)</span>
            </div>
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-emerald-500 h-full w-[18%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-purple-300">Skill Learning & Reading</span>
              <span className="text-slate-400">15% (2.0 hrs)</span>
            </div>
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-purple-500 h-full w-[15%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-amber-300">Morning Anchor Routine</span>
              <span className="text-slate-400">12% (1.5 hrs)</span>
            </div>
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-amber-500 h-full w-[12%]" />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
