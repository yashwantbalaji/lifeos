import { ScheduleItem } from "../types";

export interface SwapSuggestion {
  id: string;
  earlierItem: ScheduleItem;
  laterItem: ScheduleItem;
  reason: string;
  confidenceScore: number;
}

/**
 * AI Heuristic Evaluator for Smart Schedule Adaptation
 * Evaluates schedule items to detect if high-leverage / high-energy tasks are delayed behind low-energy tasks.
 */
export function detectSmartAdaptationSwap(schedule: ScheduleItem[]): SwapSuggestion | null {
  const uncompleted = schedule.filter((i) => !i.completed);
  if (uncompleted.length < 2) return null;

  // Identify high energy or deep work tasks that are not yet completed
  const highEnergyUncompleted = uncompleted.filter(
    (item) => item.energyLevel === "High" || item.isDeepWork || (item.energyScore && item.energyScore >= 8)
  );

  // Identify lower energy, administrative, buffer, or habit tasks
  const lowEnergyUncompleted = uncompleted.filter(
    (item) =>
      item.energyLevel === "Low" ||
      item.category === "Buffer Time" ||
      item.category === "Rest & Recovery" ||
      item.category === "Habit Building" ||
      (!item.isDeepWork && (item.energyScore ? item.energyScore <= 6 : true))
  );

  if (highEnergyUncompleted.length === 0 || lowEnergyUncompleted.length === 0) {
    return null;
  }

  // Find a pair where an earlier task is low energy and a later task is high energy
  for (const lowItem of lowEnergyUncompleted) {
    const lowIdx = schedule.findIndex((i) => i.id === lowItem.id);
    for (const highItem of highEnergyUncompleted) {
      const highIdx = schedule.findIndex((i) => i.id === highItem.id);
      
      // Check if low energy item appears earlier in the schedule timeline
      if (lowIdx !== -1 && highIdx !== -1 && lowIdx < highIdx) {
        const reason = `You have high-leverage focus work ("${highItem.title}") scheduled later at ${highItem.time}. Swapping it into the earlier ${lowItem.time} slot currently assigned to "${lowItem.title}" protects your peak energy window before fatigue sets in.`;

        return {
          id: `swap-${lowItem.id}-${highItem.id}`,
          earlierItem: lowItem,
          laterItem: highItem,
          reason,
          confidenceScore: 94
        };
      }
    }
  }

  return null;
}

/**
 * Swaps two items' time slots and relative order in the schedule list.
 */
export function executeScheduleSwap(
  schedule: ScheduleItem[],
  itemAId: string,
  itemBId: string
): ScheduleItem[] {
  const indexA = schedule.findIndex((i) => i.id === itemAId);
  const indexB = schedule.findIndex((i) => i.id === itemBId);

  if (indexA === -1 || indexB === -1) return schedule;

  const newSchedule = [...schedule];
  const itemA = { ...newSchedule[indexA] };
  const itemB = { ...newSchedule[indexB] };

  // Swap time fields
  const tempTime = itemA.time;
  itemA.time = itemB.time;
  itemB.time = tempTime;

  // Swap array slots
  newSchedule[indexA] = itemB;
  newSchedule[indexB] = itemA;

  return newSchedule;
}
