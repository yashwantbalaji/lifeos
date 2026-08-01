import { Achievement } from "../types";

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_step",
    title: "Operating System Booted",
    description: "Generated and activated your personalized LifeOS routine.",
    iconName: "Zap",
    unlocked: true,
    unlockedAt: new Date().toISOString(),
    category: "Special",
    xpReward: 100
  },
  {
    id: "streak_3",
    title: "Momentum Building",
    description: "Maintain a 3-day consecutive routine execution streak.",
    iconName: "Flame",
    unlocked: false,
    category: "Streak",
    xpReward: 150
  },
  {
    id: "streak_7",
    title: "7-Day Spartan",
    description: "Execute 100% of morning routines for 7 full days.",
    iconName: "ShieldAlert",
    unlocked: false,
    category: "Streak",
    xpReward: 300
  },
  {
    id: "tasks_25",
    title: "Task Execution Machine",
    description: "Complete 25 scheduled time blocks across your routines.",
    iconName: "CheckCircle2",
    unlocked: false,
    category: "Task",
    xpReward: 200
  },
  {
    id: "deep_work_master",
    title: "Deep Work Architect",
    description: "Complete 10 High Energy focus blocks without interruption.",
    iconName: "Target",
    unlocked: false,
    category: "Discipline",
    xpReward: 250
  },
  {
    id: "early_bird",
    title: "Dawn Protocol",
    description: "Check off your wake-up time block before 06:00 AM.",
    iconName: "Sun",
    unlocked: false,
    category: "Discipline",
    xpReward: 180
  },
  {
    id: "badge_unlock_paid",
    title: "Pro Discipline Member",
    description: "Unlocked LifeOS Lifetime access for ₹65.",
    iconName: "Crown",
    unlocked: false,
    category: "Special",
    xpReward: 500
  }
];
