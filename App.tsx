import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { LandingPage } from "./components/LandingPage";
import { OnboardingWizard } from "./components/OnboardingWizard";
import { AIAnalysisLoading } from "./components/AIAnalysisLoading";
import { RoutineEditor } from "./components/RoutineEditor";
import { RoutinePreview } from "./components/RoutinePreview";
import { DailyDashboard } from "./components/DailyDashboard";
import { AICoachPanel } from "./components/AICoachPanel";
import { AnalyticsView } from "./components/AnalyticsView";
import { LeaderboardView } from "./components/LeaderboardView";
import { AchievementsView } from "./components/AchievementsView";
import { UnlockModal } from "./components/UnlockModal";
import { DailyReflection, RoutineVariant, ScheduleItem, UserProfile, ViewState } from "./types";
import { DEFAULT_SCHEDULES } from "./data/professions";
import { generateRoutineFromProfile } from "./utils/routineGenerator";

export default function App() {
  const [viewState, setViewState] = useState<ViewState>("landing");
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState<boolean>(false);

  // User Profile State with Local Storage Persistence
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("lifeos_user_profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse user profile", e);
      }
    }
    return {
      name: "Alex Vance",
      profession: "Stock Trader",
      wakeTime: "06:00",
      sleepTime: "22:30",
      goals: ["Build Unshakeable Daily Discipline", "10x Deep Work Output"],
      habitsToBuild: ["500ml Morning Water", "30 mins Daily Workout"],
      habitsToBreak: ["Late Night Screen Scrolling"],
      healthGoal: "30 mins cardio & resistance workout",
      workSchedule: "09:15 AM - 03:30 PM Live Market Execution",
      weaknesses: ["Phone distraction after lunch"],
      disciplineIndex: 92,
      level: 1,
      xp: 250,
      streakDays: 4,
      isPaid: false,
      activeVariant: "Weekday",
      createdAt: new Date().toISOString(),
      country: "India 🇮🇳"
    };
  });

  // Daily Schedule State
  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem("lifeos_schedule");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse schedule", e);
      }
    }
    const defaultItems = DEFAULT_SCHEDULES["stock_trader"] || [];
    return defaultItems.map((item) => ({
      ...item,
      completed: false
    }));
  });

  // Save to Local Storage
  useEffect(() => {
    localStorage.setItem("lifeos_user_profile", JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem("lifeos_schedule", JSON.stringify(schedule));
  }, [schedule]);

  // Handle Onboarding Completion
  const handleOnboardingComplete = async (profileData: Partial<UserProfile>) => {
    const updatedProfile: UserProfile = {
      ...userProfile,
      ...profileData,
      profession: profileData.profession || userProfile.profession,
      wakeTime: profileData.wakeTime || userProfile.wakeTime,
      sleepTime: profileData.sleepTime || userProfile.sleepTime
    };

    setUserProfile(updatedProfile);
    setViewState("ai_analysis");

    // Fetch AI Analysis from Express API server
    try {
      const response = await fetch("/api/ai/analyze-routine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData)
      });
      const result = await response.json();

      if (result.success && result.data && result.data.schedule) {
        const aiSchedule: ScheduleItem[] = result.data.schedule.map((item: any, idx: number) => ({
          id: item.id || `ai-item-${idx}`,
          time: item.time || "08:00 AM - 09:00 AM",
          title: item.title || "Focus Block",
          category: item.category || "Deep Work",
          description: item.description || "Execute priority tasks",
          energyLevel: item.energyLevel || "High",
          isHabit: item.isHabit ?? true,
          xp: item.xp || 30,
          completed: false
        }));

        setSchedule(aiSchedule);
        setUserProfile((prev) => ({
          ...prev,
          disciplineIndex: result.data.disciplineIndex || 92
        }));
      } else {
        // Fallback Heuristic Generation
        const fallback = generateRoutineFromProfile(profileData, userProfile.activeVariant || "Weekday");
        setSchedule(fallback.schedule);
        setUserProfile((prev) => ({
          ...prev,
          disciplineIndex: fallback.disciplineIndex
        }));
      }
    } catch (err) {
      console.warn("AI Analysis API call failed, using heuristic engine:", err);
      const fallback = generateRoutineFromProfile(profileData, userProfile.activeVariant || "Weekday");
      setSchedule(fallback.schedule);
      setUserProfile((prev) => ({
        ...prev,
        disciplineIndex: fallback.disciplineIndex
      }));
    }
  };

  const handleUpdateVariant = (variant: RoutineVariant) => {
    setUserProfile((prev) => ({
      ...prev,
      activeVariant: variant
    }));
    const newRoutine = generateRoutineFromProfile(userProfile, variant);
    setSchedule(newRoutine.schedule);
  };

  const handleToggleTask = (taskId: string) => {
    setSchedule((prev) =>
      prev.map((item) => {
        if (item.id === taskId) {
          const newCompleted = !item.completed;
          if (newCompleted) {
            setUserProfile((up) => ({
              ...up,
              xp: up.xp + item.xp,
              level: Math.floor((up.xp + item.xp) / 500) + 1
            }));
          }
          return {
            ...item,
            completed: newCompleted,
            completedAt: newCompleted ? new Date().toISOString() : undefined
          };
        }
        return item;
      })
    );
  };

  const handleUpdateReflection = (reflection: DailyReflection) => {
    setUserProfile((prev) => ({
      ...prev,
      xp: prev.xp + 50
    }));
  };

  const handlePaymentSuccess = () => {
    setUserProfile((prev) => ({
      ...prev,
      isPaid: true,
      unlockedAt: new Date().toISOString()
    }));
    setIsUnlockModalOpen(false);
    setViewState("dashboard");
  };

  return (
    <div className={`min-h-screen ${darkMode ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"} font-sans antialiased transition-colors duration-200`}>
      
      {/* Top Header App Bar */}
      <Header
        currentView={viewState}
        setView={setViewState}
        userProfile={userProfile}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenUnlockModal={() => setIsUnlockModalOpen(true)}
      />

      {/* Main View Router */}
      <main>
        {viewState === "landing" && (
          <LandingPage
            onStart={() => setViewState("onboarding")}
            onExploreDemo={() => setViewState("dashboard")}
          />
        )}

        {viewState === "onboarding" && (
          <OnboardingWizard
            initialProfile={userProfile}
            onComplete={handleOnboardingComplete}
          />
        )}

        {viewState === "ai_analysis" && (
          <AIAnalysisLoading
            userProfile={userProfile}
            onFinished={() => setViewState("routine_preview")}
          />
        )}

        {viewState === "routine_editing" && (
          <RoutineEditor
            schedule={schedule}
            onUpdateSchedule={setSchedule}
            onProceedToPreview={() => setViewState("routine_preview")}
            professionName={userProfile.profession}
          />
        )}

        {viewState === "routine_preview" && (
          <RoutinePreview
            userProfile={userProfile}
            schedule={schedule}
            onUnlockClick={() => setIsUnlockModalOpen(true)}
            onProceedToDashboard={() => setViewState("dashboard")}
          />
        )}

        {viewState === "dashboard" && (
          <DailyDashboard
            userProfile={userProfile}
            schedule={schedule}
            onToggleTask={handleToggleTask}
            onUpdateReflection={handleUpdateReflection}
            onOpenAICoach={() => setViewState("ai_coach")}
            onUpdateSchedule={setSchedule}
            onUpdateVariant={handleUpdateVariant}
          />
        )}

        {viewState === "ai_coach" && (
          <AICoachPanel userProfile={userProfile} />
        )}

        {viewState === "analytics" && (
          <AnalyticsView userProfile={userProfile} />
        )}

        {viewState === "leaderboard" && (
          <LeaderboardView userProfile={userProfile} />
        )}

        {viewState === "achievements" && (
          <AchievementsView userProfile={userProfile} />
        )}
      </main>

      {/* Unlock ₹65 Lifetime Access Modal */}
      <UnlockModal
        isOpen={isUnlockModalOpen}
        onClose={() => setIsUnlockModalOpen(false)}
        onSuccessPayment={handlePaymentSuccess}
      />

    </div>
  );
}
