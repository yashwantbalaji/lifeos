import React, { useState, useEffect } from "react";
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Sparkles, 
  Briefcase, 
  Clock, 
  Target, 
  Heart, 
  AlertTriangle, 
  Flame,
  Search,
  Zap,
  Coffee,
  Moon,
  Sun,
  BookOpen,
  Users,
  ShieldCheck,
  TrendingUp,
  Smile,
  Cigarette,
  Wine,
  Tv,
  Brain,
  Layers,
  ChevronRight,
  RotateCcw,
  Bot
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROFESSIONS_LIST } from "../data/professions";
import { UserProfile } from "../types";

interface OnboardingWizardProps {
  onComplete: (profileData: Partial<UserProfile>) => void;
  initialProfile: UserProfile;
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete, initialProfile }) => {
  // Step state management
  const [step, setStep] = useState<number>(() => {
    const savedStep = localStorage.getItem("lifeos_onboarding_step");
    return savedStep ? parseInt(savedStep, 10) : 1;
  });

  const totalSteps = 11; // 1: Welcome, 2: Profession, 3: Goal, 4: Sleep/Wake, 5: Energy Profile, 6: Health & Water, 7: Vice Reduction, 8: Skills & Growth, 9: Work Schedule, 10: Trader Module (if applicable), 11: Final Review

  // Form States with Local Storage Auto-save
  const [name, setName] = useState<string>(() => localStorage.getItem("lifeos_ob_name") || initialProfile.name || "");
  const [profession, setProfession] = useState<string>(() => localStorage.getItem("lifeos_ob_prof") || "Stock Trader");
  const [searchProfession, setSearchProfession] = useState<string>("");
  const [mainGoal, setMainGoal] = useState<string>(() => localStorage.getItem("lifeos_ob_goal") || "Build Discipline");

  // Sleep & Wake up
  const [bedtime, setBedtime] = useState<string>(() => localStorage.getItem("lifeos_ob_bedtime") || "11-12 PM");
  const [sleepHours, setSleepHours] = useState<number>(() => parseInt(localStorage.getItem("lifeos_ob_sleephours") || "7", 10));
  const [currentWakeTime, setCurrentWakeTime] = useState<string>(() => localStorage.getItem("lifeos_ob_wake_curr") || "07:30");
  const [desiredWakeTime, setDesiredWakeTime] = useState<string>(() => localStorage.getItem("lifeos_ob_wake_des") || "06:00");

  // AI Energy Profile
  const [sharpHours, setSharpHours] = useState<any>(() => localStorage.getItem("lifeos_ob_sharp") || "Morning (9 AM-12 PM)");
  const [tiredHours, setTiredHours] = useState<string>(() => localStorage.getItem("lifeos_ob_tired") || "03:00 PM - 05:00 PM");
  const [breakFrequency, setBreakFrequency] = useState<number>(() => parseInt(localStorage.getItem("lifeos_ob_breakfreq") || "2", 10));
  const [energyGivers, setEnergyGivers] = useState<string[]>(() => {
    const saved = localStorage.getItem("lifeos_ob_givers");
    return saved ? JSON.parse(saved) : ["Coffee", "Exercise", "Short Walk"];
  });
  const [energyDrainers, setEnergyDrainers] = useState<string[]>(() => {
    const saved = localStorage.getItem("lifeos_ob_drainers");
    return saved ? JSON.parse(saved) : ["Meetings", "Social Media", "Multitasking"];
  });

  // Health
  const [waterGoal, setWaterGoal] = useState<number>(() => parseFloat(localStorage.getItem("lifeos_ob_water") || "3"));
  const [exerciseFreq, setExerciseFreq] = useState<string>(() => localStorage.getItem("lifeos_ob_exfreq") || "3-4 Days");

  // Vices & Gradual Reduction Engine
  const [isSmoker, setIsSmoker] = useState<boolean>(() => localStorage.getItem("lifeos_ob_smoker") === "true");
  const [cigsPerDay, setCigsPerDay] = useState<number>(() => parseInt(localStorage.getItem("lifeos_ob_cigs") || "10", 10));
  const [wantsSmokingReduction, setWantsSmokingReduction] = useState<boolean>(true);

  const [alcoholFreq, setAlcoholFreq] = useState<string>(() => localStorage.getItem("lifeos_ob_alcohol") || "Occasionally");
  const [jointPerWeek, setJointPerWeek] = useState<number>(() => parseInt(localStorage.getItem("lifeos_ob_joints") || "0", 10));
  
  const [nofapCurrent, setNofapCurrent] = useState<string>("Daily / Frequent");
  const [nofapTarget, setNofapTarget] = useState<string>("Once a week / Self-Controlled");

  const [screenTimeHours, setScreenTimeHours] = useState<number>(() => parseInt(localStorage.getItem("lifeos_ob_screentime") || "6", 10));
  const [screenTimeGoal, setScreenTimeGoal] = useState<number>(3);
  const [selectedSocialApps, setSelectedSocialApps] = useState<string[]>(["Instagram", "YouTube", "X"]);

  // Skill Building
  const [readingBooks, setReadingBooks] = useState<number>(2);
  const [meditationMins, setMeditationMins] = useState<number>(15);
  const [englishLevel, setEnglishLevel] = useState<"Beginner" | "Intermediate" | "Fluent">("Intermediate");
  const [communicationPractice, setCommunicationPractice] = useState<boolean>(true);
  const [familyTimeMins, setFamilyTimeMins] = useState<number>(45);

  // Work Schedule
  const [workStartTime, setWorkStartTime] = useState<string>("09:00");
  const [workEndTime, setWorkEndTime] = useState<string>("17:00");
  const [workDays, setWorkDays] = useState<number>(5);
  const [lunchMins, setLunchMins] = useState<number>(45);
  const [commuteMins, setCommuteMins] = useState<number>(30);

  // Trader Module (if applicable)
  const [tradingStyle, setTradingStyle] = useState<"Scalping" | "Intraday" | "Swing" | "Crypto" | "Forex">("Intraday");
  const [tradingSessions, setTradingSessions] = useState<("Indian" | "London" | "New York")[]>(["Indian", "New York"]);
  const [tradingTasks, setTradingTasks] = useState<string[]>(["Backtesting", "Journal", "Watchlist", "Economic Calendar"]);

  // Auto-save progress to local storage
  useEffect(() => {
    localStorage.setItem("lifeos_onboarding_step", step.toString());
    localStorage.setItem("lifeos_ob_name", name);
    localStorage.setItem("lifeos_ob_prof", profession);
    localStorage.setItem("lifeos_ob_goal", mainGoal);
    localStorage.setItem("lifeos_ob_bedtime", bedtime);
    localStorage.setItem("lifeos_ob_sleephours", sleepHours.toString());
    localStorage.setItem("lifeos_ob_sharp", sharpHours);
    localStorage.setItem("lifeos_ob_cigs", cigsPerDay.toString());
    localStorage.setItem("lifeos_ob_smoker", isSmoker ? "true" : "false");
    localStorage.setItem("lifeos_ob_givers", JSON.stringify(energyGivers));
    localStorage.setItem("lifeos_ob_drainers", JSON.stringify(energyDrainers));
  }, [step, name, profession, mainGoal, bedtime, sleepHours, sharpHours, cigsPerDay, isSmoker, energyGivers, energyDrainers]);

  const isTrader = profession.toLowerCase().includes("trader") || profession.toLowerCase().includes("stock") || profession.toLowerCase().includes("crypto");

  const goalOptions = [
    { id: "Become Rich", label: "Become Rich & Build Wealth", icon: "💰" },
    { id: "Build Discipline", label: "Build Unshakeable Discipline", icon: "🛡️" },
    { id: "Fitness", label: "Peak Physical Fitness & Body", icon: "💪" },
    { id: "Mental Peace", label: "Mental Peace & Stress Control", icon: "🧘" },
    { id: "Trading", label: "Master Trading & Risk Discipline", icon: "📈" },
    { id: "Business", label: "Scale Business / Enterprise", icon: "🚀" },
    { id: "Career", label: "10x Career & Skill Mastery", icon: "⚡" },
    { id: "Relationships", label: "Deeper Family & Relationships", icon: "❤️" },
    { id: "Study", label: "Exam Preparation & Learning", icon: "📚" },
    { id: "Health", label: "Improve Sleep, Energy & Longevity", icon: "🥗" }
  ];

  const filteredProfessions = PROFESSIONS_LIST.filter(
    (p) =>
      p.name.toLowerCase().includes(searchProfession.toLowerCase()) ||
      p.category.toLowerCase().includes(searchProfession.toLowerCase())
  );

  const toggleArrayItem = (arr: string[], setArr: (val: string[]) => void, item: string) => {
    if (arr.includes(item)) {
      setArr(arr.filter((i) => i !== item));
    } else {
      setArr([...arr, item]);
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      // If not trader and step is 9, skip trader step if needed or proceed
      setStep((prev) => prev + 1);
    } else {
      // Generate gradual smoking reduction plan if applicable
      const weeklySmokingPlan = isSmoker && cigsPerDay > 0 ? [
        cigsPerDay,
        Math.max(1, Math.round(cigsPerDay * 0.8)),
        Math.max(1, Math.round(cigsPerDay * 0.6)),
        Math.max(1, Math.round(cigsPerDay * 0.4)),
        Math.max(0, Math.round(cigsPerDay * 0.2))
      ] : undefined;

      onComplete({
        name: name || "Disciplined Spartan",
        profession,
        wakeTime: currentWakeTime,
        sleepTime: bedtime === "Before 10 PM" ? "21:30" : bedtime === "10-11 PM" ? "22:30" : bedtime === "11-12 PM" ? "23:30" : "00:30",
        targetWakeTime: desiredWakeTime,
        sleepHours,
        goals: [mainGoal],
        habitsToBuild: ["500ml Morning Water", "Deep Work Session", "30 mins Exercise"],
        habitsToBreak: [
          ...(isSmoker ? [`Smoking Reduction (${cigsPerDay}/day -> ${weeklySmokingPlan?.[1] || 0}/day)`] : []),
          ...(screenTimeHours > 4 ? [`Reduce Screen Time (${screenTimeHours}h -> ${screenTimeGoal}h)`] : [])
        ],
        healthGoal: `${exerciseFreq} workout + ${waterGoal}L water intake`,
        waterIntakeGoalLitres: waterGoal,
        exerciseDaysPerWeek: exerciseFreq,
        
        // AI Energy Profile
        energyProfile: {
          sharpHours,
          tiredHours,
          breakFrequencyHours: breakFrequency,
          energyGivers,
          energyDrainers
        },

        // Vices
        vices: {
          smoking: {
            isSmoker,
            perDay: cigsPerDay,
            wantsReduction: wantsSmokingReduction,
            weeklyPlan: weeklySmokingPlan
          },
          alcohol: { frequency: alcoholFreq, wantsReduction: true },
          joint: { perWeek: jointPerWeek, wantsReduction: jointPerWeek > 0 },
          nofap: { currentFreq: nofapCurrent, targetFreq: nofapTarget },
          screenTime: { currentHours: screenTimeHours, targetHours: screenTimeGoal },
          socialMedia: selectedSocialApps.map((app) => ({ platform: app, hoursPerDay: 1.5 }))
        },

        // Skills
        skills: {
          readingBooksPerMonth: readingBooks,
          meditationMinutes: meditationMins,
          englishLevel,
          wantsCommunicationPractice: communicationPractice,
          familyTimeMinutes: familyTimeMins
        },

        // Work schedule
        workScheduleConfig: {
          startTime: workStartTime,
          endTime: workEndTime,
          daysPerWeek: workDays,
          lunchBreakMins: lunchMins,
          commuteMins: commuteMins
        },

        // Trader module
        traderModule: isTrader ? {
          style: tradingStyle,
          sessions: tradingSessions,
          tasks: tradingTasks
        } : undefined,

        workSchedule: `${workStartTime} - ${workEndTime} Work Blocks`,
        weaknesses: ["Phone distraction after lunch", "Energy dip in afternoon"],
        country: "India 🇮🇳"
      });
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSkip = () => {
    handleNext();
  };

  // Estimated time remaining calculation
  const remainingSteps = totalSteps - step;
  const estTimeMin = Math.ceil((remainingSteps * 15) / 60);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center font-sans">
      
      {/* Top Header Coach Greeting */}
      <div className="w-full max-w-2xl mb-6 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-2">
          <Bot className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span>LifeOS Behavioral Coach Active</span>
        </div>
        <p className="text-xs text-slate-400">
          Step {step} of {totalSteps} • Estimated time left: <strong className="text-indigo-300">~{estTimeMin} min{estTimeMin > 1 ? "s" : ""}</strong>
        </p>
      </div>

      {/* Main Container Card */}
      <div className="w-full max-w-2xl bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[520px]">
        
        {/* Top Progress Bar */}
        <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mb-8 p-0.5 border border-slate-800">
          <div 
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${Math.round((step / totalSteps) * 100)}%` }}
          />
        </div>

        {/* Dynamic Animated Question Slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col justify-center"
          >
            
            {/* STEP 1: Welcome */}
            {step === 1 && (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center mx-auto shadow-2xl shadow-indigo-600/30">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Welcome to Your LifeOS
                </h1>

                <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                  "You don't need to be perfect, just a little better than yesterday." Let's build a daily operating system tailored around your real energy and lifestyle.
                </p>

                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-left">
                    What is your name?
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name (e.g. Alex Morgan)..."
                    className="w-full px-5 py-4 rounded-2xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white placeholder-slate-600 focus:outline-none text-base"
                  />
                </div>
              </div>
            )}

            {/* STEP 2: Profession */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Identity & Role</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    What is your primary profession?
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    LifeOS loads time blocks, market sessions, and focus windows optimized for your role.
                  </p>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search profession (e.g. Stock Trader, Developer, Doctor)..."
                    value={searchProfession}
                    onChange={(e) => setSearchProfession(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs focus:border-indigo-500 text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                  {filteredProfessions.map((p) => {
                    const isSelected = profession === p.name;
                    return (
                      <div
                        key={p.id}
                        onClick={() => setProfession(p.name)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "bg-indigo-600/30 border-indigo-500 text-white shadow-lg"
                            : "bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        <div className="text-lg mb-1">{p.icon}</div>
                        <div className="text-xs font-extrabold line-clamp-1">{p.name}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: Main Goal */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Core Priority</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    What do you want to improve first?
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Choose your primary anchor goal for LifeOS.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                  {goalOptions.map((g) => {
                    const isSelected = mainGoal === g.id;
                    return (
                      <div
                        key={g.id}
                        onClick={() => setMainGoal(g.id)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-gradient-to-r from-amber-500/20 to-amber-600/10 border-amber-500 text-white shadow-lg"
                            : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{g.icon}</span>
                          <span className="text-xs font-bold">{g.label}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: Sleep & Wake Up */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Circadian Alignment</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Sleep & Wake-up Schedule
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    LifeOS shifts wake times gradually over weeks instead of forcing unrealistic changes.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2">When do you usually sleep?</label>
                    <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                      {["Before 10 PM", "10-11 PM", "11-12 PM", "12-1 AM", "After 1 AM"].map((bt) => (
                        <button
                          key={bt}
                          onClick={() => setBedtime(bt)}
                          className={`py-2.5 px-3 rounded-xl border transition-all ${
                            bedtime === bt ? "bg-purple-600 border-purple-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {bt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
                      <span>Hours of Sleep Target</span>
                      <span className="text-purple-400 font-mono text-sm">{sleepHours} Hours</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={10}
                      value={sleepHours}
                      onChange={(e) => setSleepHours(parseInt(e.target.value, 10))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">Current Wake-up Time</label>
                      <input
                        type="time"
                        value={currentWakeTime}
                        onChange={(e) => setCurrentWakeTime(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">Desired Wake-up Time</label>
                      <input
                        type="time"
                        value={desiredWakeTime}
                        onChange={(e) => setDesiredWakeTime(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: AI Energy Engine Profile */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1">
                    <Zap className="w-3.5 h-3.5 text-emerald-400" />
                    <span>AI Energy Engine Discovery</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    When do you feel your sharpest?
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Tasks are automatically matched to your cognitive peak.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold">
                    {[
                      "Early Morning (5-9 AM)",
                      "Morning (9 AM-12 PM)",
                      "Afternoon (12-4 PM)",
                      "Evening (4-8 PM)",
                      "Night (8 PM+)"
                    ].map((sh) => (
                      <button
                        key={sh}
                        onClick={() => setSharpHours(sh)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                          sharpHours === sh ? "bg-emerald-600/30 border-emerald-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        <span>{sh}</span>
                        {sharpHours === sh && <Check className="w-4 h-4 text-emerald-400" />}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2">What gives you energy?</label>
                    <div className="flex flex-wrap gap-2">
                      {["Coffee", "Exercise", "Meditation", "Music", "Short Walk", "Power Nap", "Healthy Food"].map((g) => {
                        const active = energyGivers.includes(g);
                        return (
                          <button
                            key={g}
                            onClick={() => toggleArrayItem(energyGivers, setEnergyGivers, g)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                              active ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                            }`}
                          >
                            {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2">What drains your energy the most?</label>
                    <div className="flex flex-wrap gap-2">
                      {["Meetings", "Social Media", "Multitasking", "Long Travel", "Stress", "Lack of Sleep"].map((d) => {
                        const active = energyDrainers.includes(d);
                        return (
                          <button
                            key={d}
                            onClick={() => toggleArrayItem(energyDrainers, setEnergyDrainers, d)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                              active ? "bg-rose-600/30 border-rose-500 text-rose-200" : "bg-slate-950 border-slate-800 text-slate-400"
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Health & Water Intake */}
            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Physical Stamina</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Water Intake & Exercise
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Hydration & physical movement sustain deep cognitive focus.</p>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
                      <span>Daily Water Target</span>
                      <span className="text-blue-400 font-mono text-sm">{waterGoal} Litres / Day</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      step={0.5}
                      value={waterGoal}
                      onChange={(e) => setWaterGoal(parseFloat(e.target.value))}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2">Exercise Frequency</label>
                    <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                      {["Never", "1-2 Days", "3-4 Days", "5-6 Days", "Daily"].map((ef) => (
                        <button
                          key={ef}
                          onClick={() => setExerciseFreq(ef)}
                          className={`py-2.5 px-3 rounded-xl border transition-all ${
                            exerciseFreq === ef ? "bg-blue-600 border-blue-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {ef}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 7: Vice & Habit Assessment with Gradual Reduction */}
            {step === 7 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Non-Judgmental Self Audit</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Habit Reduction Plans
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    LifeOS provides weekly reduction schedules. Never shaming, always improving.
                  </p>
                </div>

                <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                  
                  {/* Smoking Card */}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Cigarette className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold text-white">Do you smoke?</span>
                      </div>
                      <div className="flex space-x-2 text-xs font-bold">
                        <button
                          onClick={() => setIsSmoker(false)}
                          className={`px-3 py-1 rounded-lg border ${!isSmoker ? "bg-slate-800 border-slate-600 text-white" : "border-slate-800 text-slate-500"}`}
                        >
                          No
                        </button>
                        <button
                          onClick={() => setIsSmoker(true)}
                          className={`px-3 py-1 rounded-lg border ${isSmoker ? "bg-amber-500 border-amber-400 text-slate-950" : "border-slate-800 text-slate-500"}`}
                        >
                          Yes
                        </button>
                      </div>
                    </div>

                    {isSmoker && (
                      <div className="space-y-2 pt-2 border-t border-slate-900">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Carettes Per Day:</span>
                          <strong className="text-amber-400">{cigsPerDay}/day</strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={40}
                          value={cigsPerDay}
                          onChange={(e) => setCigsPerDay(parseInt(e.target.value, 10))}
                          className="w-full accent-amber-500"
                        />
                        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300">
                          ⚡ <strong>Weekly Reduction Schedule:</strong> Week 1: {cigsPerDay} → W2: {Math.max(1, Math.round(cigsPerDay * 0.8))} → W3: {Math.max(1, Math.round(cigsPerDay * 0.6))} → W4: {Math.max(1, Math.round(cigsPerDay * 0.4))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Screen Time & Social Media */}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center space-x-2">
                      <Tv className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-bold text-white">Daily Screen Time</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Current: <strong className="text-indigo-400">{screenTimeHours} Hours/Day</strong></span>
                      <span>Target: <strong className="text-emerald-400">{screenTimeGoal} Hours/Day</strong></span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={14}
                      value={screenTimeHours}
                      onChange={(e) => setScreenTimeHours(parseInt(e.target.value, 10))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                </div>
              </div>
            )}

            {/* STEP 8: Skills & Growth */}
            {step === 8 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Compounding Growth</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Skills & Personal Development
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Small daily compounding habits build undeniable leverage.</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">Books to Read / Month</label>
                      <input
                        type="number"
                        min={0}
                        max={10}
                        value={readingBooks}
                        onChange={(e) => setReadingBooks(parseInt(e.target.value, 10) || 0)}
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-bold"
                      />
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">Daily Meditation (Mins)</label>
                      <input
                        type="number"
                        min={0}
                        max={60}
                        value={meditationMins}
                        onChange={(e) => setMeditationMins(parseInt(e.target.value, 10) || 0)}
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2">Want Daily Communication Skills Practice?</label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                      <button
                        onClick={() => setCommunicationPractice(true)}
                        className={`py-3 rounded-xl border ${communicationPractice ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-500"}`}
                      >
                        YES (+30 XP Block)
                      </button>
                      <button
                        onClick={() => setCommunicationPractice(false)}
                        className={`py-3 rounded-xl border ${!communicationPractice ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-950 border-slate-800 text-slate-500"}`}
                      >
                        NO
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 9: Work Schedule */}
            {step === 9 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Deep Work Architecture</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Your Core Work Hours
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Define your active focus hours to place deep work blocks.</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Work Start Time</label>
                      <input
                        type="time"
                        value={workStartTime}
                        onChange={(e) => setWorkStartTime(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Work End Time</label>
                      <input
                        type="time"
                        value={workEndTime}
                        onChange={(e) => setWorkEndTime(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Lunch Break (Mins)</label>
                      <input
                        type="number"
                        value={lunchMins}
                        onChange={(e) => setLunchMins(parseInt(e.target.value, 10) || 30)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Commute Duration (Mins)</label>
                      <input
                        type="number"
                        value={commuteMins}
                        onChange={(e) => setCommuteMins(parseInt(e.target.value, 10) || 0)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 10: Trader Module (Conditional) or General Overview */}
            {step === 10 && (
              <div className="space-y-6">
                {isTrader ? (
                  <>
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Trading Operating System</span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                        Trader Execution Module
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">Configure trading sessions and routine tasks.</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2">Trading Style</label>
                        <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                          {(["Scalping", "Intraday", "Swing", "Crypto", "Forex"] as const).map((ts) => (
                            <button
                              key={ts}
                              onClick={() => setTradingStyle(ts)}
                              className={`py-2 rounded-xl border ${tradingStyle === ts ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-slate-950 border-slate-800 text-slate-400"}`}
                            >
                              {ts}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2">Preferred Market Sessions</label>
                        <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                          {(["Indian", "London", "New York"] as const).map((s) => {
                            const active = tradingSessions.includes(s);
                            return (
                              <button
                                key={s}
                                onClick={() => toggleArrayItem(tradingSessions, setTradingSessions, s)}
                                className={`py-2 rounded-xl border ${active ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-500"}`}
                              >
                                {s}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto text-indigo-400">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-white">
                      LifeOS Optimization Ready
                    </h2>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      All lifestyle parameters captured. In the next step, our AI engine will generate your complete, hour-by-hour operating system.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* STEP 11: Final Confirmation */}
            {step === 11 && (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/20">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>

                <div>
                  <h2 className="text-3xl font-extrabold text-white">
                    Ready to Generate Your LifeOS
                  </h2>
                  <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto">
                    We will now synthesize your sleep rhythm, sharp focus hours, habit reduction plans, and work schedule into a custom timeline.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-left text-xs text-slate-300 space-y-1.5 max-w-md mx-auto">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Name:</span>
                    <strong className="text-white">{name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Profession:</span>
                    <strong className="text-indigo-400">{profession}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sharpest Window:</span>
                    <strong className="text-emerald-400">{sharpHours}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Anchor Goal:</span>
                    <strong className="text-amber-400">{mainGoal}</strong>
                  </div>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Footer Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center space-x-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center space-x-2">
            {step > 1 && step < totalSteps && (
              <button
                onClick={handleSkip}
                className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-500 hover:text-slate-300 font-bold text-xs transition-colors"
              >
                Skip
              </button>
            )}

            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-xl shadow-indigo-600/30 transition-all flex items-center space-x-2"
            >
              <span>{step === totalSteps ? "Generate LifeOS Routine" : "Continue"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
