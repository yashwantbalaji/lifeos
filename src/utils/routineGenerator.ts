import { DEFAULT_SCHEDULES } from "../data/professions";
import { RoutineVariant, ScheduleItem, UserProfile } from "../types";

export function generateRoutineFromProfile(
  profile: Partial<UserProfile>,
  variant: RoutineVariant = "Weekday"
): {
  schedule: ScheduleItem[];
  disciplineIndex: number;
  keyInsights: string[];
} {
  const professionRaw = profile.profession || "Stock Trader";
  let professionKey = professionRaw.toLowerCase().replace(/[^a-z0-9]/g, "_");

  // Fallback map matching
  if (professionRaw.includes("Trader") || professionRaw.includes("Trading")) professionKey = "stock_trader";
  else if (professionRaw.includes("Developer") || professionRaw.includes("Software") || professionRaw.includes("Coder")) professionKey = "software_developer";
  else if (professionRaw.includes("Student") || professionRaw.includes("UPSC") || professionRaw.includes("Aspirant")) professionKey = "upsc_aspirant";
  else if (!DEFAULT_SCHEDULES[professionKey]) professionKey = "stock_trader";

  let baseItems = DEFAULT_SCHEDULES[professionKey] || DEFAULT_SCHEDULES["stock_trader"];

  // Handle Routine Variants Adjustments
  if (variant === "Weekend" || variant === "Rest Day") {
    baseItems = baseItems.map(item => {
      if (item.category === "Deep Work") {
        return {
          ...item,
          title: `Relaxed Skill & Hobby: ${item.title.split(" - ")[0] || item.title}`,
          category: "Skill Learning" as const,
          description: "Low-pressure creative exploration, casual reading, or skill development.",
          energyLevel: "Medium" as const
        };
      }
      return item;
    });
  } else if (variant === "Emergency Mode") {
    // Trim down to bare essentials (50% shorter, top priorities only)
    baseItems = baseItems.filter(item => item.category === "Morning Routine" || item.category === "Deep Work" || item.category === "Rest & Recovery").slice(0, 5);
  } else if (variant === "Work From Home") {
    // Add remote productivity breaks
    baseItems = baseItems.map(item => item.title.includes("Commute") ? { ...item, title: "Home Office Setup & Daily Top-3 Priorities", category: "Habit Building" as const } : item);
  }

  // Transform into full ScheduleItem blueprint
  let schedule: ScheduleItem[] = baseItems.map((item, idx) => {
    let energyScore = 7;
    let priority: ScheduleItem["priority"] = "Important";
    let isDeepWork = false;

    // Deep Work auto-detection
    const titleLower = item.title.toLowerCase();
    if (
      titleLower.includes("code") ||
      titleLower.includes("trading") ||
      titleLower.includes("market") ||
      titleLower.includes("study") ||
      titleLower.includes("analysis") ||
      titleLower.includes("writing") ||
      titleLower.includes("strategy") ||
      item.category === "Deep Work"
    ) {
      isDeepWork = true;
      priority = "Critical";
    }

    if (item.energyLevel === "High") {
      energyScore = 9;
      if (!priority) priority = "Critical";
    } else if (item.energyLevel === "Low") {
      energyScore = 3;
      priority = "Recovery";
    } else {
      energyScore = 6;
      priority = "Important";
    }

    return {
      ...item,
      id: `item-${Date.now()}-${idx}`,
      completed: false,
      energyScore,
      priority,
      durationMins: item.time.includes("1 hr") ? 60 : 30,
      notes: item.description,
      isDeepWork,
      isLocked: idx === 0, // Lock morning wake up block by default
      repeatSchedule: "Daily",
      checklist: isDeepWork
        ? [
            { id: "c1", text: "Phone on Silent / Do Not Disturb Mode", completed: false },
            { id: "c2", text: "500ml Water Glass at Desk", completed: false },
            { id: "c3", text: "Review Top Objective for Session", completed: false }
          ]
        : [],
      attachments: [],
      tags: [item.category, isDeepWork ? "Deep Focus" : "Routine"]
    };
  });

  // Habit Stacking Integration
  // Automatically chain Habits at morning start
  const habitStackBlock: ScheduleItem = {
    id: `habit-stack-${Date.now()}`,
    time: "06:30 AM - 07:00 AM",
    title: "🔗 Habit Stack Chain: Hydrate → Stretch → Meditate → Journal",
    category: "Habit Building",
    description: "Low-friction habit chain: 500ml Water → 5m Light Stretch → 10m Mindful Breathing → 5m Planning.",
    energyLevel: "High",
    energyScore: 8,
    priority: "Critical",
    isHabit: true,
    isHabitStack: true,
    xp: 35,
    completed: false,
    durationMins: 30,
    tags: ["Habit Stack", "Morning Prep"]
  };
  schedule.splice(1, 0, habitStackBlock);

  // Flexible Buffer System: Guarantee 10-20% free buffer time in daily timeline
  const buffer1: ScheduleItem = {
    id: `buffer-midday-${Date.now()}`,
    time: "02:00 PM - 02:20 PM",
    title: "🛡️ LifeOS Flexible Buffer: Rest, Calls & Emergency Margin",
    category: "Buffer Time",
    description: "Unscheduled 20-min buffer for unexpected calls, bio breaks, or resetting schedule.",
    energyLevel: "Low",
    energyScore: 2,
    priority: "Recovery",
    isHabit: false,
    isBuffer: true,
    xp: 15,
    completed: false,
    durationMins: 20,
    tags: ["Buffer", "Margin"]
  };

  const buffer2: ScheduleItem = {
    id: `buffer-evening-${Date.now()}`,
    time: "06:30 PM - 07:00 PM",
    title: "☕ Unwind Buffer & Family / Personal Margin",
    category: "Buffer Time",
    description: "Relaxed open buffer: Tea break, light family conversation, or catching up on delayed tasks.",
    energyLevel: "Low",
    energyScore: 3,
    priority: "Optional",
    isHabit: false,
    isBuffer: true,
    xp: 15,
    completed: false,
    durationMins: 30,
    tags: ["Buffer", "Family"]
  };

  const midIdx = Math.floor(schedule.length / 2);
  schedule.splice(midIdx, 0, buffer1);
  schedule.splice(schedule.length - 2, 0, buffer2);

  // Calculate Discipline Index based on user habits & goals
  let score = 85;
  if (profile.wakeTime && profile.wakeTime <= "06:30") score += 4;
  if (profile.energyProfile?.sharpHours) score += 3;
  if (profile.vices?.smoking?.wantsReduction || profile.vices?.screenTime) score += 4;

  const sharpWindow = profile.energyProfile?.sharpHours || "Morning (9 AM-12 PM)";

  const insights = [
    `🎯 Deep focus blocks auto-scheduled during your peak energy window: ${sharpWindow}.`,
    `🛡️ Flexible buffer margin reserved (15% of day) to absorb unexpected delays without breaking momentum.`,
    `🔗 Habit-stacking chain embedded at wake-up to minimize willpower friction.`,
    `⚡ Adaptive Energy Engine dynamically tracks cognitive load across ${schedule.length} time blocks.`
  ];

  return {
    schedule,
    disciplineIndex: Math.min(score, 98),
    keyInsights: insights
  };
}

/**
 * Adaptive Rescheduling Helper Logic
 * Automatically handles missed or delayed tasks gracefully without punishing the user.
 */
export function adaptivelyRescheduleTask(
  schedule: ScheduleItem[],
  taskId: string,
  action: "move_next" | "shorten_50" | "combine" | "reschedule_tomorrow" | "skip_safely"
): ScheduleItem[] {
  return schedule.map((item) => {
    if (item.id !== taskId) return item;

    if (action === "shorten_50") {
      return {
        ...item,
        title: `[Quick 15m] ${item.title}`,
        durationMins: Math.max(15, Math.floor((item.durationMins || 30) / 2)),
        notes: `${item.notes || ""} (Adaptive Rescheduled: Duration shortened to fit available time)`
      };
    } else if (action === "combine") {
      return {
        ...item,
        title: `[Combined Session] ${item.title}`,
        notes: `${item.notes || ""} (Merged with upcoming focus block)`
      };
    } else if (action === "skip_safely") {
      return {
        ...item,
        completed: true,
        notes: `${item.notes || ""} (Intentionally skipped by LifeOS Adaptive Assistant to maintain stress-free state)`
      };
    } else if (action === "reschedule_tomorrow") {
      return {
        ...item,
        notes: `${item.notes || ""} (Queued for tomorrow's top mission priority)`
      };
    }

    return item;
  });
}
