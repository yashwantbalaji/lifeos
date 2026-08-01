import { ProfessionOption, ScheduleItem } from "../types";

export const PROFESSIONS_LIST: ProfessionOption[] = [
  {
    id: "stock_trader",
    name: "Stock Trader",
    category: "Trading & Finance",
    icon: "TrendingUp",
    description: "Equities, technical analysis, pre-market prep, risk management, and market close journal.",
    defaultWakeTime: "06:00",
    defaultSleepTime: "22:30",
    keyFocus: ["Pre-market Analysis", "Trading Session", "Trade Review", "Risk Management"]
  },
  {
    id: "options_trader",
    name: "Options Trader",
    category: "Trading & Finance",
    icon: "BarChart3",
    description: "Options Greeks analysis, volatility tracking, position sizing, and systematic strategy.",
    defaultWakeTime: "06:15",
    defaultSleepTime: "22:30",
    keyFocus: ["Greeks & Volatility Check", "Market Open Execution", "Option Delta Adjustment", "Journaling"]
  },
  {
    id: "forex_trader",
    name: "Forex Trader",
    category: "Trading & Finance",
    icon: "Coins",
    description: "London & New York session overlaps, macroeconomic calendar, high leverage discipline.",
    defaultWakeTime: "05:30",
    defaultSleepTime: "23:00",
    keyFocus: ["Macro Economic News", "London Session Prep", "New York Overlap", "Risk Audit"]
  },
  {
    id: "crypto_trader",
    name: "Crypto Trader",
    category: "Trading & Finance",
    icon: "Bitcoin",
    description: "24/7 market navigation, altcoin narrative research, stop-loss adherence, mental sanity.",
    defaultWakeTime: "06:30",
    defaultSleepTime: "23:30",
    keyFocus: ["On-Chain Data", "Portfolio Rebalancing", "Derivatives Funding Check", "Digital Detox"]
  },
  {
    id: "software_developer",
    name: "Software Developer",
    category: "Business & Tech",
    icon: "Code2",
    description: "Uninterrupted deep work blocks, code reviews, architectural design, and bug fixing.",
    defaultWakeTime: "06:30",
    defaultSleepTime: "23:00",
    keyFocus: ["Morning Deep Code", "Pull Request Reviews", "System Design", "Post-work Skill Prep"]
  },
  {
    id: "entrepreneur",
    name: "Entrepreneur",
    category: "Business & Tech",
    icon: "Rocket",
    description: "High-leverage decision making, product strategy, delegation, sales growth, and team alignment.",
    defaultWakeTime: "05:30",
    defaultSleepTime: "22:00",
    keyFocus: ["Vision & Strategy", "Revenue Priorities", "Team Syncs", "Daily Reflection"]
  },
  {
    id: "business_owner",
    name: "Business Owner",
    category: "Business & Tech",
    icon: "Building2",
    description: "Operational cashflow, customer retention, employee management, and growth scaling.",
    defaultWakeTime: "06:00",
    defaultSleepTime: "22:30",
    keyFocus: ["Operations Audit", "Client Relations", "Financial Review", "Systems Optimization"]
  },
  {
    id: "upsc_aspirant",
    name: "UPSC Aspirant",
    category: "Education & Academics",
    icon: "BookOpenCheck",
    description: "Rigorous 10+ hour revision blocks, daily newspaper analysis, answer writing practice, mock tests.",
    defaultWakeTime: "05:00",
    defaultSleepTime: "22:30",
    keyFocus: ["Current Affairs & Hindu", "Core Subject Deep Study", "Answer Writing Practice", "Mains Revision"]
  },
  {
    id: "student",
    name: "Student",
    category: "Education & Academics",
    icon: "GraduationCap",
    description: "Lecture mastery, focused study sessions, exam preparation, and balanced social life.",
    defaultWakeTime: "06:30",
    defaultSleepTime: "23:00",
    keyFocus: ["Class Focus", "Active Recall Study", "Project Deep Work", "Sleep Consistency"]
  },
  {
    id: "doctor",
    name: "Doctor",
    category: "Healthcare & Law",
    icon: "Stethoscope",
    description: "High-stress medical shifts, patient care, continuous medical learning, and physical stamina.",
    defaultWakeTime: "05:30",
    defaultSleepTime: "22:30",
    keyFocus: ["Patient Rounds", "Medical Updates", "Stress Management", "Hydration & Recovery"]
  },
  {
    id: "lawyer",
    name: "Lawyer",
    category: "Healthcare & Law",
    icon: "Scale",
    description: "Case brief preparation, court hearings, legal research, and high-stakes client strategy.",
    defaultWakeTime: "06:00",
    defaultSleepTime: "22:30",
    keyFocus: ["Case Briefings", "Court Appearances", "Legal Research", "Document Drafting"]
  },
  {
    id: "content_creator",
    name: "Content Creator",
    category: "Creative & Media",
    icon: "Video",
    description: "Content scriptwriting, video recording, community engagement, brand deals, and editing.",
    defaultWakeTime: "06:30",
    defaultSleepTime: "23:00",
    keyFocus: ["Scripting & Ideation", "Filming Block", "Analytics Review", "Community Replies"]
  },
  {
    id: "video_editor",
    name: "Video Editor",
    category: "Creative & Media",
    icon: "Film",
    description: "Editing timelines, sound design, motion graphics, client revisions, and posture breaks.",
    defaultWakeTime: "07:00",
    defaultSleepTime: "23:30",
    keyFocus: ["Rough Cut Editing", "Sound & Color Grading", "Export & Client Delivery", "Posture Stretching"]
  },
  {
    id: "designer",
    name: "Designer (UI/UX / Visual)",
    category: "Creative & Media",
    icon: "Palette",
    description: "Design systems, user research, wireframing, high-fidelity prototypes, and design reviews.",
    defaultWakeTime: "06:30",
    defaultSleepTime: "23:00",
    keyFocus: ["Visual Inspiration", "Figma Deep Work", "Design System Audits", "Usability Feedback"]
  },
  {
    id: "freelancer",
    name: "Freelancer",
    category: "Business & Tech",
    icon: "Briefcase",
    description: "Client project execution, lead generation, contract negotiation, and self-managed hours.",
    defaultWakeTime: "06:30",
    defaultSleepTime: "23:00",
    keyFocus: ["Client Deliverables", "Outreach & Pitching", "Invoicing & Admin", "Skill Upgrade"]
  },
  {
    id: "gym_athlete",
    name: "Gym Athlete & Fitness Pro",
    category: "Fitness & Sports",
    icon: "Dumbbell",
    description: "Hyper-focused workout splits, macronutrient tracking, sleep optimization, and active recovery.",
    defaultWakeTime: "05:00",
    defaultSleepTime: "21:30",
    keyFocus: ["Morning Workout Split", "Macro & Protein Prep", "Hydration Tracking", "Mobility & Sleep"]
  },
  {
    id: "sales_professional",
    name: "Sales Professional",
    category: "Business & Tech",
    icon: "PhoneCall",
    description: "High-volume prospect calls, pipeline management, CRM updates, and closing deals.",
    defaultWakeTime: "06:00",
    defaultSleepTime: "22:30",
    keyFocus: ["Cold & Warm Outreach", "Client Pitches", "CRM Pipeline Review", "Objection Handling Prep"]
  },
  {
    id: "working_professional",
    name: "Working Professional",
    category: "General & Household",
    icon: "UserCheck",
    description: "Corporate task management, work-life boundaries, career upskilling, and health routine.",
    defaultWakeTime: "06:00",
    defaultSleepTime: "22:30",
    keyFocus: ["Priority Task First", "Meeting Efficiency", "Upskilling Session", "Family & Personal Time"]
  },
  {
    id: "teacher",
    name: "Teacher / Educator",
    category: "Education & Academics",
    icon: "School",
    description: "Lesson plan creation, classroom delivery, grading assignments, and student mentoring.",
    defaultWakeTime: "05:30",
    defaultSleepTime: "22:00",
    keyFocus: ["Class Preparation", "Teaching Delivery", "Evaluation & Grading", "Rest & Relaxation"]
  },
  {
    id: "housewife",
    name: "Homemaker / Housewife",
    category: "General & Household",
    icon: "HeartHandshake",
    description: "Household management, family nutrition, personal self-care, wellness, and financial budgeting.",
    defaultWakeTime: "05:30",
    defaultSleepTime: "22:00",
    keyFocus: ["Morning Family Prep", "Household Management", "Personal Self-Care Block", "Evening Relaxation"]
  }
];

export const DEFAULT_SCHEDULES: Record<string, Omit<ScheduleItem, "completed" | "completedAt">[]> = {
  stock_trader: [
    { id: "st-1", time: "06:00 AM - 06:30 AM", title: "Wake Up & Hydration + Sunlight", category: "Morning Routine", description: "Drink 500ml water, get 10 mins direct sunlight, light stretching.", energyLevel: "High", isHabit: true, xp: 20 },
    { id: "st-2", time: "06:30 AM - 07:30 AM", title: "Physical Exercise & Cold Shower", category: "Health & Gym", description: "30 mins cardio or resistance training + cold shower.", energyLevel: "High", isHabit: true, xp: 30 },
    { id: "st-3", time: "07:30 AM - 08:30 AM", title: "Global Market & News Review", category: "Deep Work", description: "Review SGX/S&P futures, macroeconomic news, market breadth, and sector watchlists.", energyLevel: "High", isHabit: false, xp: 40 },
    { id: "st-4", time: "08:30 AM - 09:15 AM", title: "Pre-Market Preparation & Order Plan", category: "Deep Work", description: "Identify key support/resistance levels, mark trade triggers, define position size.", energyLevel: "High", isHabit: false, xp: 40 },
    { id: "st-5", time: "09:15 AM - 11:30 AM", title: "Market Open - Live Execution Block", category: "Deep Work", description: "Execute high-probability setups with strict stop-losses. Zero distraction zone.", energyLevel: "High", isHabit: false, xp: 50 },
    { id: "st-6", time: "11:30 AM - 12:30 PM", title: "Mid-Day Trade Journal & Risk Check", category: "Habit Building", description: "Log executed trades in journal, record emotional state and adherence to rules.", energyLevel: "Medium", isHabit: true, xp: 30 },
    { id: "st-7", time: "12:30 PM - 01:30 PM", title: "Nutritious Lunch & Screen Reset", category: "Rest & Recovery", description: "High-protein meal, walk away from all trading screens.", energyLevel: "Low", isHabit: true, xp: 15 },
    { id: "st-8", time: "01:30 PM - 03:30 PM", title: "Afternoon Session & Market Close", category: "Deep Work", description: "Monitor active positions, execute close adjustments, review market closing figures.", energyLevel: "Medium", isHabit: false, xp: 40 },
    { id: "st-9", time: "03:30 PM - 04:30 PM", title: "Trading Post-Mortem & Chart Backtesting", category: "Skill Learning", description: "Backtest 5 historical setups, analyze mistake trades, record win-rate analytics.", energyLevel: "Medium", isHabit: false, xp: 35 },
    { id: "st-10", time: "05:00 PM - 06:30 PM", title: "Outdoor Walking / Sport & Unwind", category: "Health & Gym", description: "10,000 steps target or light physical activity to shed trading stress.", energyLevel: "Medium", isHabit: true, xp: 25 },
    { id: "st-11", time: "08:30 PM - 09:30 PM", title: "Read Financial / Discipline Book", category: "Skill Learning", description: "Read 15 pages of Trading Psychology or Personal Finance book.", energyLevel: "Low", isHabit: true, xp: 20 },
    { id: "st-12", time: "09:30 PM - 10:30 PM", title: "Digital Sunset & Sleep Prep", category: "Evening Wind-down", description: "Turn off charts, dim screens, sleep prep at 10:30 PM.", energyLevel: "Low", isHabit: true, xp: 15 }
  ],
  software_developer: [
    { id: "dev-1", time: "06:30 AM - 07:00 AM", title: "Wake Up & Morning Mindfulness", category: "Morning Routine", description: "Hydrate, 10 mins breathing/meditation, zero phone scrolling.", energyLevel: "High", isHabit: true, xp: 20 },
    { id: "dev-2", time: "07:00 AM - 08:00 AM", title: "Gym / Resistance Workout", category: "Health & Gym", description: "Upper/Lower split workout to counteract desk sitting.", energyLevel: "High", isHabit: true, xp: 30 },
    { id: "dev-3", time: "08:30 AM - 11:30 AM", title: "Uninterrupted Deep Coding Block #1", category: "Deep Work", description: "90-minute Pomodoro focus block: core feature implementation, complex logic.", energyLevel: "High", isHabit: false, xp: 50 },
    { id: "dev-4", time: "11:30 AM - 12:30 PM", title: "Code Reviews & Team Async Sync", category: "Deep Work", description: "Review PRs, address GitHub issues, update task board.", energyLevel: "Medium", isHabit: false, xp: 25 },
    { id: "dev-5", time: "12:30 PM - 01:30 PM", title: "Lunch & Posture Stretch Walk", category: "Rest & Recovery", description: "Balanced meal and 15-minute posture alignment walk.", energyLevel: "Low", isHabit: true, xp: 15 },
    { id: "dev-6", time: "01:30 PM - 04:30 PM", title: "System Architecture & Coding Block #2", category: "Deep Work", description: "Refactoring, writing unit tests, API integrations.", energyLevel: "Medium", isHabit: false, xp: 45 },
    { id: "dev-7", time: "05:00 PM - 06:00 PM", title: "Tech Skill Upgrade / Open Source", category: "Skill Learning", description: "Study system design, read documentation, or build side project.", energyLevel: "Medium", isHabit: true, xp: 30 },
    { id: "dev-8", time: "09:00 PM - 10:00 PM", title: "Reflection & Next-Day Task Planning", category: "Evening Wind-down", description: "List top 3 priority tickets for tomorrow morning.", energyLevel: "Low", isHabit: true, xp: 20 }
  ],
  upsc_aspirant: [
    { id: "upsc-1", time: "05:00 AM - 05:30 AM", title: "Early Rise & Morning Prayer / Focus", category: "Morning Routine", description: "Hydrate, clear mind for 12-hour study journey ahead.", energyLevel: "High", isHabit: true, xp: 25 },
    { id: "upsc-2", time: "05:30 AM - 07:30 AM", title: "Block 1: Static Subject Study (Polity/History)", category: "Deep Work", description: "Deep textbook reading (NCERT/Laxmikanth) with high retention notes.", energyLevel: "High", isHabit: false, xp: 50 },
    { id: "upsc-3", time: "07:30 AM - 08:30 AM", title: "Exercise & Healthy Breakfast", category: "Health & Gym", description: "Jogging/stretching + nutrient rich breakfast.", energyLevel: "High", isHabit: true, xp: 25 },
    { id: "upsc-4", time: "08:30 AM - 10:30 AM", title: "Block 2: Newspaper & Current Affairs Analysis", category: "Deep Work", description: "The Hindu / Indian Express editorial breakdown & syllabus mapping.", energyLevel: "High", isHabit: true, xp: 40 },
    { id: "upsc-5", time: "11:00 AM - 01:30 PM", title: "Block 3: Optional Subject Deep Study", category: "Deep Work", description: "Optional subject mastery (2.5 hours non-stop concentration).", energyLevel: "High", isHabit: false, xp: 50 },
    { id: "upsc-6", time: "02:30 PM - 04:30 PM", title: "Block 4: Daily Mains Answer Writing Practice", category: "Skill Learning", description: "Write 4 GS answers within timer, evaluate against model answers.", energyLevel: "Medium", isHabit: true, xp: 45 },
    { id: "upsc-7", time: "05:00 PM - 06:30 PM", title: "Evening Walk & Mind Relaxation", category: "Rest & Recovery", description: "Walk in nature, discuss concepts with peer group.", energyLevel: "Low", isHabit: true, xp: 20 },
    { id: "upsc-8", time: "07:30 PM - 09:30 PM", title: "Block 5: CSAT / Revision & Flashcards", category: "Skill Learning", description: "Anki flashcards revision, prelims PYQs practice.", energyLevel: "Medium", isHabit: true, xp: 35 },
    { id: "upsc-9", time: "09:30 PM - 10:15 PM", title: "Daily Review & Sleep Prep", category: "Evening Wind-down", description: "Track study hours logged, prepare desk for tomorrow 5 AM.", energyLevel: "Low", isHabit: true, xp: 20 }
  ]
};

export const DEFAULT_HABITS_POOL = {
  good: [
    "500ml Morning Water",
    "10 mins Direct Sunlight",
    "30 mins Daily Workout",
    "No Phone 30m after Wakeup",
    "Read 15 Pages Daily",
    "Trade/Work Journaling",
    "10 mins Mindful Meditation",
    "Cold Shower Reset",
    "Log Daily Expenses",
    "10,000 Daily Steps"
  ],
  bad: [
    "Late Night Screen Scrolling",
    "Skipping Stop Loss / System Rules",
    "Junk Food & Sugar Binging",
    "Overthinking / Procrastination",
    "Multitasking during Deep Work",
    "Snoozing Morning Alarm",
    "Impulse Buying / Spending",
    "Constant Social Media Notifications"
  ]
};
