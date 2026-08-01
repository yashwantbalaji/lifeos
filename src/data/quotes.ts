export interface Quote {
  text: string;
  author: string;
  tag: "Discipline" | "Identity" | "Action" | "Focus" | "Stoicism";
}

export const DISCIPLINE_QUOTES: Quote[] = [
  { text: "If you lie today, you're lying to your future.", author: "LifeOS Philosophy", tag: "Identity" },
  { text: "Your future remembers every promise you break.", author: "LifeOS Philosophy", tag: "Discipline" },
  { text: "Discipline begins where excuses end.", author: "LifeOS Philosophy", tag: "Action" },
  { text: "The person you become is built by the habits you repeat.", author: "LifeOS Philosophy", tag: "Identity" },
  { text: "You don't need another Monday. You need another decision.", author: "LifeOS Philosophy", tag: "Action" },
  { text: "Every completed task is a vote for the person you want to become.", author: "James Clear Inspired", tag: "Identity" },
  { text: "The hardest person to fool is your future self.", author: "LifeOS Philosophy", tag: "Focus" },
  { text: "Today's shortcuts become tomorrow's regrets.", author: "LifeOS Philosophy", tag: "Discipline" },
  { text: "Your routine is writing your biography.", author: "LifeOS Philosophy", tag: "Identity" },
  { text: "Comfort gives you today. Discipline gives you tomorrow.", author: "LifeOS Philosophy", tag: "Stoicism" },
  { text: "Amateurs wait for inspiration. Professionals execute on schedule.", author: "LifeOS Philosophy", tag: "Action" },
  { text: "A chaotic day is the tax you pay for an unplanned morning.", author: "LifeOS Philosophy", tag: "Focus" }
];
