import React, { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  Circle, 
  Flame, 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Sparkles, 
  BookOpen, 
  Trophy, 
  Zap, 
  Check, 
  Calendar,
  MessageSquare,
  ShieldAlert,
  Activity,
  BarChart3,
  Moon,
  Sun,
  RefreshCw,
  Sliders,
  ChevronRight,
  Briefcase,
  Filter
} from "lucide-react";
import confetti from "canvas-confetti";
import { DailyReflection, RoutineVariant, ScheduleItem, UserProfile } from "../types";
import { DISCIPLINE_QUOTES } from "../data/quotes";
import { EnergyEngineWidget } from "./EnergyEngineWidget";
import { RoutineVariantsSelector } from "./RoutineVariantsSelector";
import { FocusModeOverlay } from "./FocusModeOverlay";
import { DailyStartScreen } from "./DailyStartScreen";
import { NightReviewModal } from "./NightReviewModal";
import { LifeDashboard } from "./LifeDashboard";
import { MiniStreakChart } from "./MiniStreakChart";
import { SmartAdaptationWidget } from "./SmartAdaptationWidget";
import { adaptivelyRescheduleTask } from "../utils/routineGenerator";

interface DailyDashboardProps {
  userProfile: UserProfile;
  schedule: ScheduleItem[];
  onToggleTask: (taskId: string) => void;
  onUpdateReflection: (reflection: DailyReflection) => void;
  onOpenAICoach: () => void;
  onUpdateSchedule?: (newSchedule: ScheduleItem[]) => void;
  onUpdateVariant?: (variant: RoutineVariant) => void;
}

export const DailyDashboard: React.FC<DailyDashboardProps> = ({
  userProfile,
  schedule,
  onToggleTask,
  onUpdateReflection,
  onOpenAICoach,
  onUpdateSchedule,
  onUpdateVariant
}) => {
  const quoteIndex = new Date().getDate() % DISCIPLINE_QUOTES.length;
  const quote = DISCIPLINE_QUOTES[quoteIndex];

  // Tab view inside dashboard: "schedule" vs "energy" vs "scorecard"
  const [activeTab, setActiveTab] = useState<"schedule" | "energy" | "scorecard">("schedule");

  // Task Filter State: "all" vs "high_energy" vs "habits" vs "work"
  type TaskFilter = "all" | "high_energy" | "habits" | "work";
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("all");

  // Routine Variant State
  const [activeVariant, setActiveVariant] = useState<RoutineVariant>(userProfile.activeVariant || "Weekday");

  // Focus Mode Overlay State
  const [focusTask, setFocusTask] = useState<ScheduleItem | null>(null);

  // Daily Start Briefing Screen State
  const [showStartScreen, setShowStartScreen] = useState<boolean>(true);

  // Night Review Modal State
  const [showNightReview, setShowNightReview] = useState<boolean>(false);

  // Adaptive Rescheduling Modal State
  const [adaptiveTaskId, setAdaptiveTaskId] = useState<string | null>(null);

  // Pomodoro Focus Timer State
  const [timerMode, setTimerMode] = useState<"work" | "break">("work");
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60); // 25 mins
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  
  // Ambient Sound Generator using Web Audio API
  const [ambientSound, setAmbientSound] = useState<"none" | "brown" | "rain">("none");
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [noiseNode, setNoiseNode] = useState<AudioNode | null>(null);

  // Calculate completion statistics
  const completedCount = schedule.filter((i) => i.completed).length;
  const totalCount = schedule.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Filtered schedule logic & counts
  const isHighEnergyTask = (item: ScheduleItem) =>
    item.energyLevel === "High" ||
    (item.energyScore && item.energyScore >= 7) ||
    item.category === "Health & Gym" ||
    item.isDeepWork;

  const isHabitTask = (item: ScheduleItem) =>
    item.isHabit ||
    item.isHabitStack ||
    item.category === "Habit Building" ||
    item.category === "Morning Routine";

  const isWorkTask = (item: ScheduleItem) =>
    item.isDeepWork ||
    item.category === "Deep Work" ||
    item.category === "Work" ||
    item.category === "Skill Learning";

  const highEnergyCount = schedule.filter(isHighEnergyTask).length;
  const habitsCount = schedule.filter(isHabitTask).length;
  const workBlocksCount = schedule.filter(isWorkTask).length;

  const filteredSchedule = schedule.filter((item) => {
    if (taskFilter === "high_energy") return isHighEnergyTask(item);
    if (taskFilter === "habits") return isHabitTask(item);
    if (taskFilter === "work") return isWorkTask(item);
    return true;
  });

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      if (timerMode === "work") {
        setTimerMode("break");
        setTimeLeft(5 * 60); // 5 min break
      } else {
        setTimerMode("work");
        setTimeLeft(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, timerMode]);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(timerMode === "work" ? 25 * 60 : 5 * 60);
  };

  // Web Audio Synth for Focus Ambience
  const toggleAmbientSound = (type: "brown" | "rain") => {
    if (ambientSound === type) {
      if (noiseNode) noiseNode.disconnect();
      setAmbientSound("none");
      return;
    }

    try {
      const ctx = audioCtx || new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!audioCtx) setAudioCtx(ctx);

      if (noiseNode) noiseNode.disconnect();

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const gain = ctx.createGain();
      gain.gain.value = 0.08;

      whiteNoise.connect(gain);
      gain.connect(ctx.destination);
      whiteNoise.start();

      setNoiseNode(whiteNoise as any);
      setAmbientSound(type);
    } catch (e) {
      console.warn("Audio Context not allowed without gesture", e);
    }
  };

  const handleTaskClick = (id: string, currentlyCompleted: boolean) => {
    if (!currentlyCompleted) {
      // Trigger subtle haptic feedback (vibration) for tactile satisfaction
      if (typeof window !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate([15, 30, 15]); // double-tap haptic pulse
        } catch (e) {
          // ignore error if restricted by environment
        }
      }

      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    }
    onToggleTask(id);
  };

  const handleVariantChange = (variant: RoutineVariant) => {
    setActiveVariant(variant);
    if (onUpdateVariant) onUpdateVariant(variant);
  };

  const handleAdaptiveAction = (action: "move_next" | "shorten_50" | "combine" | "reschedule_tomorrow" | "skip_safely") => {
    if (!adaptiveTaskId || !onUpdateSchedule) return;
    const updated = adaptivelyRescheduleTask(schedule, adaptiveTaskId, action);
    onUpdateSchedule(updated);
    setAdaptiveTaskId(null);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 font-sans text-white">
      
      {/* Morning Mission Briefing Screen (One-Time Launch Screen per session) */}
      {showStartScreen && (
        <DailyStartScreen
          userProfile={userProfile}
          schedule={schedule}
          onStartDay={() => setShowStartScreen(false)}
        />
      )}

      {/* Focus Mode Overlay Screen */}
      {focusTask && (
        <FocusModeOverlay
          task={focusTask}
          onClose={() => setFocusTask(null)}
          onCompleteTask={(taskId) => {
            onToggleTask(taskId);
            setFocusTask(null);
          }}
        />
      )}

      {/* Night Review Modal */}
      {showNightReview && (
        <NightReviewModal
          completedCount={completedCount}
          totalCount={totalCount}
          onSave={(reflection) => {
            onUpdateReflection(reflection);
            setShowNightReview(false);
          }}
          onClose={() => setShowNightReview(false)}
        />
      )}

      {/* Mini Visual Streak Chart Widget */}
      <MiniStreakChart
        streakDays={userProfile.streakDays || 1}
        todayCompletionPercentage={completionPercentage}
        userProfile={userProfile}
      />

      {/* Top Welcome Bar & Execution Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* User Status & Progress Card */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</span>
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowStartScreen(true)}
                  className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 hover:text-white text-xs font-bold flex items-center space-x-1 transition-colors"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Morning Mission</span>
                </button>

                <button
                  onClick={() => setShowNightReview(true)}
                  className="px-3 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 hover:text-white text-xs font-bold flex items-center space-x-1 transition-colors"
                >
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Night Review</span>
                </button>

                <button
                  onClick={onOpenAICoach}
                  className="px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 hover:text-white text-xs font-bold flex items-center space-x-1 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
                  <span>AI Coach</span>
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Execute Today, {userProfile.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Role: <strong className="text-slate-200">{userProfile.profession}</strong> • Peak Window: <strong className="text-emerald-400">{userProfile.energyProfile?.sharpHours || "Morning"}</strong>
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-slate-300">Today's Operating Execution</span>
              <span className="text-emerald-400 font-mono text-sm">{completionPercentage}% ({completedCount}/{totalCount} Completed)</span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                className="bg-gradient-to-r from-emerald-500 via-indigo-500 to-purple-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Mindset Quote Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-500/20 shadow-xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>Daily Discipline Mindset</span>
            </div>
            <blockquote className="text-base font-medium text-slate-200 leading-relaxed italic">
              "{quote.text}"
            </blockquote>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800/80 text-right text-xs text-slate-500 font-bold">
            — {quote.author}
          </div>
        </div>

      </div>

      {/* Routine Variant Selector Bar */}
      <RoutineVariantsSelector
        activeVariant={activeVariant}
        onSelectVariant={handleVariantChange}
      />

      {/* Sub-Nav Bar: Switch between Timeline Schedule, Energy Engine, and Scorecard */}
      <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab("schedule")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-2 transition-all ${
            activeTab === "schedule"
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
              : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Today's Time Blocks</span>
        </button>

        <button
          onClick={() => setActiveTab("energy")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-2 transition-all ${
            activeTab === "energy"
              ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30"
              : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>AI Energy Engine</span>
        </button>

        <button
          onClick={() => setActiveTab("scorecard")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-2 transition-all ${
            activeTab === "scorecard"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
              : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Life OS Scorecard</span>
        </button>
      </div>

      {/* Content Rendering based on Tab */}
      {activeTab === "energy" ? (
        <EnergyEngineWidget profile={userProfile} />
      ) : activeTab === "scorecard" ? (
        <LifeDashboard userProfile={userProfile} />
      ) : (
        /* Main Schedule View */
        <div className="space-y-6">
          {/* AI Smart Adaptation Banner / Swap Suggestion */}
          <SmartAdaptationWidget
            schedule={schedule}
            onUpdateSchedule={onUpdateSchedule || (() => {})}
            onOpenAICoach={onOpenAICoach}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT 2 COLS: Hour-by-Hour Interactive Task Schedule */}
            <div className="lg:col-span-2 space-y-4">
            
            {/* Header & Filter System Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2 pb-2 border-b border-slate-800/80">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                <h2 className="text-lg font-extrabold text-white">
                  Today's Time Block Execution
                </h2>
                <span className="text-xs text-slate-500 font-bold hidden xl:inline">
                  ({activeVariant})
                </span>
              </div>

              {/* Task Filter Toggle Controls */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 text-xs">
                <button
                  onClick={() => setTaskFilter("all")}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center space-x-1.5 ${
                    taskFilter === "all"
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  <span>All</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-extrabold ${
                    taskFilter === "all" ? "bg-indigo-500/40 text-white" : "bg-slate-800 text-slate-400"
                  }`}>
                    {schedule.length}
                  </span>
                </button>

                <button
                  onClick={() => setTaskFilter("high_energy")}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center space-x-1.5 ${
                    taskFilter === "high_energy"
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 font-extrabold"
                      : "text-slate-400 hover:text-amber-400 hover:bg-slate-800/50"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>High Energy</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-extrabold ${
                    taskFilter === "high_energy" ? "bg-amber-600/40 text-slate-950" : "bg-slate-800 text-slate-400"
                  }`}>
                    {highEnergyCount}
                  </span>
                </button>

                <button
                  onClick={() => setTaskFilter("habits")}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center space-x-1.5 ${
                    taskFilter === "habits"
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                      : "text-slate-400 hover:text-purple-400 hover:bg-slate-800/50"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Habits</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-extrabold ${
                    taskFilter === "habits" ? "bg-purple-500/40 text-white" : "bg-slate-800 text-slate-400"
                  }`}>
                    {habitsCount}
                  </span>
                </button>

                <button
                  onClick={() => setTaskFilter("work")}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center space-x-1.5 ${
                    taskFilter === "work"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "text-slate-400 hover:text-blue-400 hover:bg-slate-800/50"
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Work Blocks</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-extrabold ${
                    taskFilter === "work" ? "bg-blue-500/40 text-white" : "bg-slate-800 text-slate-400"
                  }`}>
                    {workBlocksCount}
                  </span>
                </button>
              </div>
            </div>

            {/* Task List */}
            <div className="space-y-3">
              {filteredSchedule.length === 0 ? (
                <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 text-center space-y-3 py-12">
                  <Filter className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-sm font-bold text-slate-400">
                    No time blocks match the active <strong className="text-indigo-400">{taskFilter.replace("_", " ")}</strong> filter in your current schedule.
                  </p>
                  <button
                    onClick={() => setTaskFilter("all")}
                    className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 text-xs font-bold border border-indigo-500/30 transition-colors inline-flex items-center space-x-1.5"
                  >
                    <span>Reset Filter to Show All ({schedule.length})</span>
                  </button>
                </div>
              ) : (
                filteredSchedule.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group ${
                      item.completed
                        ? "bg-slate-900/30 border-emerald-500/30 opacity-75"
                        : item.isDeepWork
                        ? "bg-slate-900/90 border-indigo-500/40 hover:border-indigo-500"
                        : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-start space-x-3.5">
                      {/* Checkbox Trigger */}
                      <button
                        onClick={() => handleTaskClick(item.id, item.completed)}
                        className="mt-0.5 shrink-0"
                      >
                        {item.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/20" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                        )}
                      </button>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-mono font-bold text-indigo-400">{item.time}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                            {item.category}
                          </span>
                          {item.isDeepWork && (
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center space-x-1">
                              <Zap className="w-2.5 h-2.5 text-indigo-400 fill-indigo-400" />
                              <span>Deep Work</span>
                            </span>
                          )}
                          {item.energyScore && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center space-x-1">
                              <span>Energy {item.energyScore}/10</span>
                            </span>
                          )}
                        </div>

                        <div className={`text-sm font-extrabold ${item.completed ? "line-through text-slate-500" : "text-white"}`}>
                          {item.title}
                        </div>

                        <div className="text-xs text-slate-400 mt-1 line-clamp-2">{item.description}</div>
                      </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                      {item.isDeepWork && !item.completed && (
                        <button
                          onClick={() => setFocusTask(item)}
                          className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-1 shadow-md shadow-indigo-600/30 transition-all"
                        >
                          <Zap className="w-3.5 h-3.5 fill-current" />
                          <span>Focus Mode</span>
                        </button>
                      )}

                      {!item.completed && (
                        <button
                          onClick={() => setAdaptiveTaskId(item.id)}
                          className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                          title="Adaptive Reschedule options"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        item.completed
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                      }`}>
                        +{item.xp} XP
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT 1 COL: Pomodoro Focus Timer & Ambient Noise Player */}
          <div className="space-y-6">
            
            {/* Pomodoro Focus Timer Card */}
            <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl text-center">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Deep Focus Pomodoro</span>
                </span>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  timerMode === "work" ? "bg-indigo-500/20 text-indigo-300" : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  {timerMode === "work" ? "25m Focus" : "5m Recovery"}
                </span>
              </div>

              {/* Timer Counter Display */}
              <div className="text-5xl font-black font-mono text-white tracking-wider my-6">
                {formatTimer(timeLeft)}
              </div>

              {/* Timer Controls */}
              <div className="flex items-center justify-center space-x-3 mb-6">
                <button
                  onClick={toggleTimer}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all"
                >
                  {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isTimerRunning ? "Pause" : "Start Session"}</span>
                </button>

                <button
                  onClick={resetTimer}
                  className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Ambient Noise Player */}
              <div className="pt-4 border-t border-slate-800 text-left">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Focus Audio Ambience (Web Audio Synth)</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => toggleAmbientSound("brown")}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                      ambientSound === "brown"
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    Deep Brown Noise
                  </button>

                  <button
                    onClick={() => toggleAmbientSound("rain")}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                      ambientSound === "rain"
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    Rain Frequency
                  </button>
                </div>
              </div>

            </div>

            {/* Quick Stats Summary */}
            <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Discipline Engine Stats
              </div>

              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Current Streak</span>
                <span className="font-extrabold text-amber-400 flex items-center space-x-1">
                  <Flame className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{userProfile.streakDays || 1} Days</span>
                </span>
              </div>

              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Discipline Score</span>
                <span className="font-extrabold text-emerald-400">{userProfile.disciplineIndex}%</span>
              </div>

              <div className="flex items-center justify-between text-xs py-1">
                <span className="text-slate-400">Current Rank Level</span>
                <span className="font-extrabold text-indigo-400">Level {userProfile.level || 3}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
      )}

      {/* Adaptive Rescheduling Modal */}
      {adaptiveTaskId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 text-amber-400" />
              <span>Adaptive Reschedule Options</span>
            </h3>

            <p className="text-xs text-slate-400">
              Running late or need flexibility? LifeOS preserves your streak without guilt. Select an option:
            </p>

            <div className="space-y-2 text-xs font-semibold">
              <button
                onClick={() => handleAdaptiveAction("shorten_50")}
                className="w-full p-3 rounded-xl bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-500 text-left text-white transition-colors"
              >
                ⚡ Shorten Duration by 50% (Execute 15m Sprint)
              </button>

              <button
                onClick={() => handleAdaptiveAction("combine")}
                className="w-full p-3 rounded-xl bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-500 text-left text-white transition-colors"
              >
                🔗 Combine with Next Upcoming Focus Block
              </button>

              <button
                onClick={() => handleAdaptiveAction("reschedule_tomorrow")}
                className="w-full p-3 rounded-xl bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-500 text-left text-white transition-colors"
              >
                📅 Move to Tomorrow's Priority List
              </button>

              <button
                onClick={() => handleAdaptiveAction("skip_safely")}
                className="w-full p-3 rounded-xl bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-500 text-left text-emerald-400 transition-colors"
              >
                🛡️ Skip Safely (Preserve Streak & Discipline)
              </button>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setAdaptiveTaskId(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
