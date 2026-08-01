import React, { useState } from "react";
import { Flame, TrendingUp, Calendar, CheckCircle2, Award, Zap, ChevronRight } from "lucide-react";
import { UserProfile } from "../types";

interface MiniStreakChartProps {
  streakDays: number;
  todayCompletionPercentage: number;
  userProfile?: UserProfile;
}

interface DayData {
  dayName: string;
  dateStr: string;
  completion: number; // 0 - 100
  isToday: boolean;
  status: "full" | "partial" | "missed" | "upcoming";
}

export const MiniStreakChart: React.FC<MiniStreakChartProps> = ({
  streakDays = 4,
  todayCompletionPercentage = 0,
  userProfile
}) => {
  const [hoveredDay, setHoveredDay] = useState<DayData | null>(null);

  // Generate recent 7-day trend history ending with Today
  const generateRecentDays = (): DayData[] => {
    const days: DayData[] = [];
    const today = new Date();
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const isToday = i === 0;

      let completion = 0;
      let status: DayData["status"] = "full";

      if (isToday) {
        completion = todayCompletionPercentage;
        status = completion >= 80 ? "full" : completion > 0 ? "partial" : "missed";
      } else if (i < streakDays) {
        // Within current streak
        completion = Math.min(100, Math.max(75, 100 - (i * 3) % 20));
        status = completion >= 80 ? "full" : "partial";
      } else if (i === streakDays) {
        // Rest day or lower completion
        completion = 40;
        status = "partial";
      } else {
        // Earlier days
        completion = 85;
        status = "full";
      }

      days.push({
        dayName: dayNames[d.getDay()],
        dateStr: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        completion,
        isToday,
        status
      });
    }
    return days;
  };

  const recentDays = generateRecentDays();
  
  // Calculate average weekly consistency
  const avgConsistency = Math.round(
    recentDays.reduce((acc, curr) => acc + curr.completion, 0) / recentDays.length
  );

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl backdrop-blur-xl relative overflow-hidden">
      
      {/* Background Accent Blur */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left Side: Summary & Streak Counter */}
        <div className="flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 text-amber-400 shrink-0 shadow-lg shadow-amber-500/10">
            <Flame className="w-7 h-7 fill-amber-400 animate-pulse" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-black text-white tracking-tight font-mono">
                {streakDays} <span className="text-sm font-sans font-bold text-amber-400">Day Streak</span>
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                <Zap className="w-2.5 h-2.5 fill-current" />
                <span>Active</span>
              </span>
            </div>

            <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
              <span className="flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span><strong className="text-slate-200">{avgConsistency}%</strong> 7-Day Consistency</span>
              </span>
              <span>•</span>
              <span className="text-slate-400">Level {userProfile?.level || 1} Elite</span>
            </div>
          </div>
        </div>

        {/* Right Side: 7-Day Visual Bar Trend Chart */}
        <div className="flex-1 max-w-md">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
            <span className="flex items-center space-x-1 text-slate-300">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span>7-Day Consistency Trend</span>
            </span>

            {hoveredDay ? (
              <span className="text-amber-400 font-mono text-xs">
                {hoveredDay.dayName} ({hoveredDay.dateStr}): {hoveredDay.completion}%
              </span>
            ) : (
              <span className="text-slate-500 text-[11px]">Hover day for details</span>
            )}
          </div>

          {/* Day Bars Container */}
          <div className="grid grid-cols-7 gap-2 items-end h-16 pt-2 pb-1 border-b border-slate-800">
            {recentDays.map((day, idx) => {
              const heightPercent = Math.max(15, day.completion);

              let barGradient = "from-emerald-500 to-indigo-500";
              if (day.completion >= 80) {
                barGradient = "from-amber-500 via-amber-400 to-emerald-400";
              } else if (day.completion >= 50) {
                barGradient = "from-indigo-500 to-purple-500";
              } else if (day.completion > 0) {
                barGradient = "from-blue-600 to-indigo-600";
              } else {
                barGradient = "from-slate-700 to-slate-800";
              }

              return (
                <div
                  key={idx}
                  className="flex flex-col items-center group cursor-pointer relative"
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {/* Bar */}
                  <div className="w-full bg-slate-950 h-12 rounded-lg p-0.5 border border-slate-800/80 flex items-end overflow-hidden relative">
                    <div
                      className={`w-full rounded-md bg-gradient-to-t ${barGradient} transition-all duration-300 group-hover:brightness-125 ${
                        day.isToday ? "ring-2 ring-amber-400/80 shadow-md shadow-amber-500/20" : ""
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>

                  {/* Day Label */}
                  <span
                    className={`text-[10px] font-bold mt-1 ${
                      day.isToday
                        ? "text-amber-400 font-extrabold"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {day.dayName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
