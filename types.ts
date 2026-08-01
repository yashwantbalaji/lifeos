export type ProfessionCategory = 
  | "Trading & Finance" 
  | "Business & Tech" 
  | "Healthcare & Law" 
  | "Education & Academics" 
  | "Creative & Media" 
  | "Fitness & Sports" 
  | "General & Household";

export interface ProfessionOption {
  id: string;
  name: string;
  category: ProfessionCategory;
  icon: string;
  description: string;
  defaultWakeTime: string;
  defaultSleepTime: string;
  keyFocus: string[];
}

export type ScheduleCategory = 
  | "Morning Routine" 
  | "Deep Work" 
  | "Health & Gym" 
  | "Habit Building" 
  | "Skill Learning" 
  | "Rest & Recovery" 
  | "Evening Wind-down"
  | "Buffer Time"
  | "Personal"
  | "Work"
  | "Finance"
  | "Relationship"
  | "Entertainment";

export type TaskPriority = 
  | "Critical" 
  | "Important" 
  | "Optional" 
  | "Recovery" 
  | "Personal" 
  | "Work" 
  | "Health" 
  | "Learning" 
  | "Finance" 
  | "Relationship" 
  | "Entertainment"
  | "High"
  | "Medium"
  | "Low";

export interface TaskAttachment {
  id: string;
  name: string;
  url?: string;
  type: "link" | "image" | "file" | "voice";
}

export interface TaskChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface ScheduleItem {
  id: string;
  time: string;
  startTime?: string;
  endTime?: string;
  durationMins?: number;
  title: string;
  category: ScheduleCategory;
  description: string;
  energyLevel: "High" | "Medium" | "Low";
  energyRequirement?: "High (8-10)" | "Medium (5-7)" | "Low (1-4)";
  energyScore?: number; // 1 to 10
  priority?: TaskPriority;
  isHabit: boolean;
  xp: number;
  completed: boolean;
  completedAt?: string;
  habitType?: "good" | "bad_break";
  notes?: string;
  checklist?: TaskChecklistItem[];
  attachments?: TaskAttachment[];
  tags?: string[];
  color?: string;
  repeatSchedule?: "Daily" | "Weekdays" | "Weekends" | "Custom";
  reminder?: string;
  estimatedFocus?: string;
  isLocked?: boolean;
  isBuffer?: boolean;
  isHabitStack?: boolean;
  isDeepWork?: boolean;
}

export type RoutineVariant = 
  | "Weekday" 
  | "Weekend" 
  | "Holiday" 
  | "Exam Day" 
  | "Travel Day" 
  | "Work From Home" 
  | "Office Day" 
  | "Trading Day" 
  | "Rest Day" 
  | "Emergency Mode";

export interface EnergyProfile {
  sharpHours: "Early Morning (5-9 AM)" | "Morning (9 AM-12 PM)" | "Afternoon (12-4 PM)" | "Evening (4-8 PM)" | "Night (8 PM+)";
  tiredHours: string;
  breakFrequencyHours: number;
  energyGivers: string[];
  energyDrainers: string[];
}

export interface ViceReductionPlans {
  smoking?: {
    isSmoker: boolean;
    perDay: number;
    wantsReduction: boolean;
    weeklyPlan?: number[];
  };
  alcohol?: {
    frequency: string;
    wantsReduction: boolean;
  };
  joint?: {
    perWeek: number;
    wantsReduction: boolean;
  };
  nofap?: {
    currentFreq: string;
    targetFreq: string;
  };
  screenTime?: {
    currentHours: number;
    targetHours: number;
  };
  socialMedia?: {
    platform: string;
    hoursPerDay: number;
  }[];
}

export interface SkillsGrowth {
  readingBooksPerMonth: number;
  meditationMinutes: number;
  englishLevel: "Beginner" | "Intermediate" | "Fluent";
  wantsCommunicationPractice: boolean;
  familyTimeMinutes: number;
}

export interface WorkScheduleConfig {
  startTime: string;
  endTime: string;
  daysPerWeek: number;
  lunchBreakMins: number;
  commuteMins: number;
}

export interface TraderModuleConfig {
  style: "Scalping" | "Intraday" | "Swing" | "Crypto" | "Forex";
  sessions: ("Indian" | "London" | "New York")[];
  tasks: string[];
}

export interface LifeScores {
  disciplineScore: number;
  energyScore: number;
  focusScore: number;
  recoveryScore: number;
  healthScore: number;
  learningScore: number;
  financialDisciplineScore: number;
  weeklyConsistency: number;
  monthlyGrowth: number;
  lifeBalanceScore: number;
}

export interface UserProfile {
  name: string;
  profession: string;
  wakeTime: string;
  sleepTime: string;
  targetWakeTime?: string;
  sleepHours?: number;
  goals: string[];
  habitsToBuild: string[];
  habitsToBreak: string[];
  healthGoal: string;
  waterIntakeGoalLitres?: number;
  exerciseDaysPerWeek?: string;
  
  // Extended Modules
  vices?: ViceReductionPlans;
  energyProfile?: EnergyProfile;
  skills?: SkillsGrowth;
  workScheduleConfig?: WorkScheduleConfig;
  traderModule?: TraderModuleConfig;
  activeVariant?: RoutineVariant;
  scores?: LifeScores;

  workSchedule: string;
  weaknesses: string[];
  disciplineIndex: number; // 0 - 100
  level: number;
  xp: number;
  streakDays: number;
  isPaid: boolean;
  unlockedAt?: string;
  createdAt: string;
  country: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: "Streak" | "Task" | "Discipline" | "Special";
  xpReward: number;
}

export interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  profession: string;
  country: string;
  disciplineScore: number;
  streakDays: number;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface AICoachInsight {
  id: string;
  title: string;
  description: string;
  category: "Behavior" | "Timing" | "Performance" | "Warning";
  timestamp: string;
  impactScore: "+15% Discipline" | "+20% Focus" | "Risk Warning" | "Optimization";
}

export interface DailyReflection {
  date: string;
  rating: number; // 1 to 5
  mood: "Unstoppable" | "Focused" | "Neutral" | "Distracted" | "Exhausted";
  winOfDay: string;
  improvementArea: string;
  completedTasks: number;
  totalTasks: number;
  energyRatingToday?: number; // 1 to 10
  energyFactors?: string[];
  notes?: string;
  lessonsLearned?: string;
  tomorrowPriority?: string;
  didGoAsPlanned?: "Yes" | "Mostly" | "Partially" | "No";
}

export type ViewState = 
  | "landing" 
  | "onboarding" 
  | "ai_analysis" 
  | "routine_editing" 
  | "routine_preview" 
  | "payment_unlock" 
  | "dashboard" 
  | "analytics" 
  | "leaderboard" 
  | "achievements" 
  | "ai_coach";
