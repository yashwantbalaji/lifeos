import React, { useState } from "react";
import { Zap, Battery, Sparkles, AlertCircle, ArrowUpRight, Check, Smile, RefreshCw, Activity, Award } from "lucide-react";
import { UserProfile } from "../types";

interface EnergyEngineWidgetProps {
  profile: UserProfile;
  onSaveEveningCheckIn?: (rating: number, factors: string[]) => void;
}

export const EnergyEngineWidget: React.FC<EnergyEngineWidgetProps> = ({ profile, onSaveEveningCheckIn }) => {
  const currentHour = new Date().getHours();
  
  // Calculate dynamic hourly energy score from 1-10 based on peak sharp hours
  const getEnergyForHour = (hour: number) => {
    const sharp = profile.energyProfile?.sharpHours || "Morning (9 AM-12 PM)";
    if (sharp.includes("Early Morning") && hour >= 5 && hour < 9) return 9;
    if (sharp.includes("Morning") && hour >= 9 && hour < 12) return 10;
    if (sharp.includes("Afternoon") && hour >= 12 && hour < 16) return 8;
    if (sharp.includes("Evening") && hour >= 16 && hour < 20) return 9;
    if (sharp.includes("Night") && (hour >= 20 || hour < 2)) return 9;

    // Post-lunch energy slump (2 PM - 4 PM)
    if (hour >= 14 && hour <= 16) return 4;
    // Late night wind-down
    if (hour >= 22 || hour <= 4) return 2;

    return 6;
  };

  const currentEnergyScore = getEnergyForHour(currentHour);

  // Evening Check-in state
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [eveningScore, setEveningScore] = useState<number>(7);
  const [selectedFactors, setSelectedFactors] = useState<string[]>(["7+ Hours Sleep", "Morning Workout"]);
  const [submittedCheckIn, setSubmittedCheckIn] = useState(false);

  const factorOptions = [
    "7+ Hours Sleep",
    "Morning Coffee/Tea",
    "30m Exercise/Workout",
    "Meditation / Breathwork",
    "Too Many Meetings",
    "Social Media Distractions",
    "Post-Lunch Heavy Meal",
    "Dehydration",
    "Late Night Screen Time"
  ];

  const toggleFactor = (factor: string) => {
    if (selectedFactors.includes(factor)) {
      setSelectedFactors(selectedFactors.filter((f) => f !== factor));
    } else {
      setSelectedFactors([...selectedFactors, factor]);
    }
  };

  const handleCheckInSubmit = () => {
    setSubmittedCheckIn(true);
    if (onSaveEveningCheckIn) {
      onSaveEveningCheckIn(eveningScore, selectedFactors);
    }
    setTimeout(() => {
      setShowCheckInModal(false);
      setSubmittedCheckIn(false);
    }, 1500);
  };

  // Data-driven weekly insights
  const weeklyInsights = [
    {
      title: "Morning Leverage Window",
      stat: "93% Completion",
      text: "You complete 93% of high-priority trading & deep work tasks before 11:00 AM.",
      tag: "Peak Focus",
      color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
    },
    {
      title: "Afternoon Energy Slump",
      stat: "3:00 PM Dip",
      text: "Cognitive focus dips by 35% after 03:00 PM. AI recommends scheduling lighter admin or walking blocks here.",
      tag: "Slump Guard",
      color: "border-amber-500/30 text-amber-400 bg-amber-500/10"
    },
    {
      title: "Meditation Correlation",
      stat: "+24% Execution",
      text: "Trading & decision execution improves by +24% on days with 15-minute morning meditation.",
      tag: "High Yield",
      color: "border-indigo-500/30 text-indigo-400 bg-indigo-500/10"
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Current Hour Live Energy Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl relative overflow-hidden backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
              <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>AI Energy Engine Active ({currentHour}:00 Local Window)</span>
            </div>
            
            <h2 className="text-2xl font-extrabold text-white flex items-center space-x-3">
              <span>Current Energy Rating:</span>
              <span className="px-3 py-1 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono text-3xl font-black">
                {currentEnergyScore} / 10
              </span>
            </h2>

            <p className="text-xs text-slate-400 max-w-lg">
              {currentEnergyScore >= 8 ? (
                <span className="text-emerald-400 font-semibold">
                  🔥 PEAK COGNITIVE STATE: Execute High-Leverage Deep Work, Trading, Strategy, or Complex Coding right now.
                </span>
              ) : currentEnergyScore >= 5 ? (
                <span className="text-indigo-300 font-semibold">
                  ⚡ SUSTAINED FOCUS STATE: Optimal for meetings, emails, editing, and course studies.
                </span>
              ) : (
                <span className="text-amber-400 font-semibold">
                  🌿 RECOVERY WINDOW: Low energy state detected. AI suggests walking, stretching, hydration, or light admin.
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowCheckInModal(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Activity className="w-4 h-4" />
              <span>Daily Energy Check-In</span>
            </button>
          </div>

        </div>

        {/* 24-Hour Energy Score Bar */}
        <div className="mt-6 pt-6 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
            <span>24-Hour Circadian Energy Curve</span>
            <span className="text-indigo-400 font-mono">Sharpest Window: {profile.energyProfile?.sharpHours || "Morning"}</span>
          </div>

          <div className="grid grid-cols-12 gap-1.5 h-10">
            {Array.from({ length: 12 }).map((_, i) => {
              const hourIndex = i * 2;
              const score = getEnergyForHour(hourIndex);
              const isCurrent = Math.floor(currentHour / 2) === i;

              return (
                <div
                  key={i}
                  className={`relative rounded-lg flex flex-col justify-end p-1 transition-all ${
                    isCurrent ? "ring-2 ring-amber-400 shadow-lg shadow-amber-400/20" : ""
                  }`}
                  style={{
                    backgroundColor: score >= 8 ? "rgba(245, 158, 11, 0.2)" : score >= 5 ? "rgba(99, 102, 241, 0.2)" : "rgba(30, 41, 59, 0.6)",
                    border: score >= 8 ? "1px solid rgba(245, 158, 11, 0.4)" : score >= 5 ? "1px solid rgba(99, 102, 241, 0.4)" : "1px solid rgba(51, 65, 85, 0.6)"
                  }}
                >
                  <div
                    className="w-full rounded-md transition-all"
                    style={{
                      height: `${score * 10}%`,
                      backgroundColor: score >= 8 ? "#f59e0b" : score >= 5 ? "#6366f1" : "#64748b"
                    }}
                  />
                  <span className="text-[9px] font-mono text-center text-slate-400 mt-1">{hourIndex}h</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Smart Task Placement Guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/30 space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <Zap className="w-4 h-4 fill-amber-400" />
            <span>High Energy (8-10)</span>
          </div>
          <h4 className="text-sm font-extrabold text-white">Deep Leverage & Math</h4>
          <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
            <li>Trading Execution & Strategy</li>
            <li>Complex Coding & Architecture</li>
            <li>Study, Exams & Heavy Writing</li>
            <li>Business Problem Solving</li>
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-500/30 space-y-2">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            <Battery className="w-4 h-4 text-indigo-400" />
            <span>Medium Energy (5-7)</span>
          </div>
          <h4 className="text-sm font-extrabold text-white">Operations & Collaboration</h4>
          <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
            <li>Client & Team Meetings</li>
            <li>Email & Message Clearance</li>
            <li>Content Editing & Proofing</li>
            <li>Guided Course Practice</li>
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Low Energy (1-4)</span>
          </div>
          <h4 className="text-sm font-extrabold text-white">Recovery & Active Rest</h4>
          <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
            <li>Outdoor Walking & Hydration</li>
            <li>15-min Meditation / Breathwork</li>
            <li>Journaling & Daily Review</li>
            <li>Light Admin & Planning Tomorrow</li>
          </ul>
        </div>

      </div>

      {/* Weekly Energy Insights */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-white flex items-center space-x-2">
              <Award className="w-5 h-5 text-indigo-400" />
              <span>Data-Driven Weekly Energy Insights</span>
            </h3>
            <p className="text-xs text-slate-400">
              Continuously learned from your task completions, sleep, and check-ins.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {weeklyInsights.map((insight, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${insight.color}`}>
                    {insight.tag}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300">{insight.stat}</span>
                </div>
                <h4 className="text-xs font-extrabold text-white pt-1">{insight.title}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">{insight.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Evening Energy Check-In Modal */}
      {showCheckInModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-5">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Evening Calibration</span>
              <h3 className="text-xl font-extrabold text-white mt-1">
                How was your energy today?
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Rate your overall daily vitality to train LifeOS's tomorrow schedule.
              </p>
            </div>

            {submittedCheckIn ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-extrabold text-white">Daily Energy Logged!</h4>
                <p className="text-xs text-slate-400">LifeOS is updating tomorrow's time blocks...</p>
              </div>
            ) : (
              <div className="space-y-4">
                
                {/* Energy Slider */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Vitality Rating:</span>
                    <span className="text-amber-400 font-mono text-base font-black">{eveningScore} / 10</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={eveningScore}
                    onChange={(e) => setEveningScore(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                {/* What affected your energy */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2">What affected your energy the most today?</label>
                  <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
                    {factorOptions.map((f) => {
                      const active = selectedFactors.includes(f);
                      return (
                        <button
                          key={f}
                          onClick={() => toggleFactor(f)}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                            active ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    onClick={() => setShowCheckInModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCheckInSubmit}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                  >
                    Submit Evening Log
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
