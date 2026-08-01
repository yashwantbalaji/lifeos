import React from "react";
import { 
  Compass, 
  Flame, 
  Trophy, 
  BarChart2, 
  Bot, 
  Crown, 
  Moon, 
  Sun, 
  Calendar,
  Layers,
  Award
} from "lucide-react";
import { UserProfile, ViewState } from "../types";

interface HeaderProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  userProfile: UserProfile;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenUnlockModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setView,
  userProfile,
  darkMode,
  setDarkMode,
  onOpenUnlockModal
}) => {
  const isUnlocked = userProfile.isPaid;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 dark:bg-slate-950/80 border-b border-slate-800 text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setView("dashboard")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 font-bold text-white text-xl tracking-wider">
              OS
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                LifeOS
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                PRO 2.0
              </span>
            </div>
          </div>

          {/* Navigation Links (Visible when onboarding complete or in dashboard) */}
          {currentView !== "landing" && currentView !== "onboarding" && currentView !== "ai_analysis" && (
            <nav className="hidden md:flex items-center space-x-1 bg-slate-800/50 p-1 rounded-xl border border-slate-700/50">
              <button
                onClick={() => setView("dashboard")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentView === "dashboard"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Today</span>
              </button>

              <button
                onClick={() => setView("routine_editing")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentView === "routine_editing"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Routine</span>
              </button>

              <button
                onClick={() => setView("ai_coach")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentView === "ai_coach"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Bot className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI Coach</span>
              </button>

              <button
                onClick={() => setView("analytics")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentView === "analytics"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span>Analytics</span>
              </button>

              <button
                onClick={() => setView("leaderboard")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentView === "leaderboard"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>Ranks</span>
              </button>

              <button
                onClick={() => setView("achievements")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  currentView === "achievements"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Badges</span>
              </button>
            </nav>
          )}

          {/* User Status / Streaks / Unlock / Theme */}
          <div className="flex items-center space-x-3">
            
            {/* Streak Counter */}
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-pulse" />
              <span>{userProfile.streakDays}d Streak</span>
            </div>

            {/* Level & XP */}
            <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold">
              <span>Lvl {userProfile.level}</span>
              <span className="text-slate-500">•</span>
              <span className="text-indigo-400">{userProfile.xp} XP</span>
            </div>

            {/* Unlock Button or Pro Status */}
            {!isUnlocked ? (
              <button
                onClick={onOpenUnlockModal}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all transform active:scale-95 animate-bounce"
              >
                <Crown className="w-3.5 h-3.5 fill-slate-950" />
                <span>Unlock (₹65)</span>
              </button>
            ) : (
              <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                <Crown className="w-3.5 h-3.5 fill-emerald-400" />
                <span>Lifetime OS</span>
              </div>
            )}

            {/* Dark/Light Mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-300" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
