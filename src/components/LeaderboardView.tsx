import React, { useState } from "react";
import { Trophy, Flame, Crown, Medal, Search, Globe, MapPin, Briefcase } from "lucide-react";
import { SEED_LEADERBOARD } from "../data/leaderboards";
import { LeaderboardUser, UserProfile } from "../types";

interface LeaderboardViewProps {
  userProfile: UserProfile;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ userProfile }) => {
  const [filterScope, setFilterScope] = useState<"Global" | "Country" | "Profession">("Global");
  const [timeframe, setTimeframe] = useState<"Weekly" | "Monthly" | "All Time">("Weekly");

  // Include current user in leaderboard list if not present
  const currentLeaderUser: LeaderboardUser = {
    id: "user-current",
    rank: 9,
    name: userProfile.name,
    profession: userProfile.profession,
    country: userProfile.country,
    disciplineScore: userProfile.disciplineIndex,
    streakDays: userProfile.streakDays,
    xp: userProfile.xp,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
    isCurrentUser: true
  };

  const fullList = [...SEED_LEADERBOARD, currentLeaderUser];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
          <Trophy className="w-3.5 h-3.5" />
          <span>Disciplined Community Ranks</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Spartan Leaderboards
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Compete with fellow traders, software engineers, doctors, and students on execution consistency.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 bg-slate-900 border border-slate-800 rounded-2xl">
        
        {/* Scope Tabs */}
        <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold w-full sm:w-auto">
          <button
            onClick={() => setFilterScope("Global")}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-all ${
              filterScope === "Global" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Global</span>
          </button>

          <button
            onClick={() => setFilterScope("Country")}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-all ${
              filterScope === "Country" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{userProfile.country}</span>
          </button>

          <button
            onClick={() => setFilterScope("Profession")}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-all ${
              filterScope === "Profession" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{userProfile.profession}</span>
          </button>
        </div>

        {/* Timeframe Tabs */}
        <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold w-full sm:w-auto">
          {(["Weekly", "Monthly", "All Time"] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeframe === tf ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

      </div>

      {/* Leaderboard Table List */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl space-y-3">
        {fullList.map((usr) => (
          <div
            key={usr.id}
            className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
              usr.isCurrentUser
                ? "bg-indigo-900/30 border-indigo-500 shadow-xl shadow-indigo-500/10"
                : "bg-slate-950/60 border-slate-800/80 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center space-x-4">
              
              {/* Rank Icon or Badge */}
              <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-black font-mono text-sm shrink-0">
                {usr.rank === 1 ? (
                  <Crown className="w-5 h-5 text-amber-400 fill-amber-400" />
                ) : usr.rank === 2 ? (
                  <Medal className="w-5 h-5 text-slate-300" />
                ) : usr.rank === 3 ? (
                  <Medal className="w-5 h-5 text-amber-700" />
                ) : (
                  <span className="text-slate-400">#{usr.rank}</span>
                )}
              </div>

              {/* Avatar & User Details */}
              <img
                src={usr.avatar}
                alt={usr.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />

              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-extrabold text-white">{usr.name}</span>
                  {usr.isCurrentUser && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500 text-white">
                      YOU
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {usr.profession} • {usr.country}
                </div>
              </div>

            </div>

            {/* Discipline Score & Streaks */}
            <div className="flex items-center space-x-6">
              
              <div className="hidden sm:block text-right">
                <div className="text-xs font-bold text-amber-400 flex items-center space-x-1 justify-end">
                  <Flame className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{usr.streakDays}d Streak</span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5">{usr.xp} XP</div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-lg font-black text-emerald-400 font-mono">
                  {usr.disciplineScore}%
                </div>
                <div className="text-[10px] font-bold text-slate-500">Discipline</div>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
