import React, { useState } from "react";
import { 
  Moon, 
  Sparkles, 
  CheckCircle2, 
  X, 
  MessageSquare, 
  Star, 
  Calendar, 
  Flame, 
  Heart, 
  TrendingUp 
} from "lucide-react";
import confetti from "canvas-confetti";
import { DailyReflection } from "../types";

interface NightReviewModalProps {
  completedCount: number;
  totalCount: number;
  onSave: (reflection: DailyReflection) => void;
  onClose: () => void;
}

export const NightReviewModal: React.FC<NightReviewModalProps> = ({
  completedCount,
  totalCount,
  onSave,
  onClose
}) => {
  const [didGoAsPlanned, setDidGoAsPlanned] = useState<DailyReflection["didGoAsPlanned"]>("Mostly");
  const [mood, setMood] = useState<DailyReflection["mood"]>("Focused");
  const [winOfDay, setWinOfDay] = useState<string>("");
  const [improvementArea, setImprovementArea] = useState<string>("");
  const [lessonsLearned, setLessonsLearned] = useState<string>("");
  const [tomorrowPriority, setTomorrowPriority] = useState<string>("");
  const [showAiReflection, setShowAiReflection] = useState<boolean>(false);

  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 80;

  const handleSave = () => {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    onSave({
      date: new Date().toISOString().split("T")[0],
      rating: completionPct > 70 ? 5 : 4,
      mood,
      winOfDay: winOfDay || "Completed core deep focus blocks with zero distractions.",
      improvementArea: improvementArea || "Reduce screen time 30 mins before sleep.",
      completedTasks: completedCount,
      totalTasks: totalCount,
      notes: tomorrowPriority,
      lessonsLearned,
      tomorrowPriority,
      didGoAsPlanned
    });
    setShowAiReflection(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 font-sans text-white">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Moon className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                2-Minute Night Reflection
              </span>
              <h2 className="text-xl font-extrabold text-white">
                Daily Night Review
              </h2>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!showAiReflection ? (
          <div className="space-y-4 text-xs">
            
            {/* Question 1: Did today go as planned? */}
            <div>
              <label className="block font-bold text-slate-300 mb-1.5">Did today go as planned?</label>
              <div className="grid grid-cols-4 gap-2">
                {(["Yes", "Mostly", "Partially", "No"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setDidGoAsPlanned(opt)}
                    className={`py-2 px-2 rounded-xl border font-bold transition-all ${
                      didGoAsPlanned === opt ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Mood */}
            <div>
              <label className="block font-bold text-slate-300 mb-1.5">Today's Operating Mindset</label>
              <div className="grid grid-cols-3 gap-2">
                {(["Unstoppable", "Focused", "Neutral", "Distracted", "Exhausted"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`py-2 px-2 rounded-xl border font-bold transition-all ${
                      mood === m ? "bg-purple-600 border-purple-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Wins of the Day */}
            <div>
              <label className="block font-bold text-slate-300 mb-1">What was your biggest win today?</label>
              <input
                type="text"
                value={winOfDay}
                onChange={(e) => setWinOfDay(e.target.value)}
                placeholder="e.g., Executed pre-market routine with zero phone checking..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Lesson Learned */}
            <div>
              <label className="block font-bold text-slate-300 mb-1">Key lesson learned today?</label>
              <input
                type="text"
                value={lessonsLearned}
                onChange={(e) => setLessonsLearned(e.target.value)}
                placeholder="e.g., Taking a 20-min break at 2 PM restores afternoon focus..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Tomorrow's #1 Priority */}
            <div>
              <label className="block font-bold text-slate-300 mb-1">Tomorrow's #1 Priority Mission?</label>
              <input
                type="text"
                value={tomorrowPriority}
                onChange={(e) => setTomorrowPriority(e.target.value)}
                placeholder="e.g., Complete core deep coding block before 11:00 AM..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition-all pt-3"
            >
              Complete Night Log (+50 XP)
            </button>

          </div>
        ) : (
          /* AI Reflection Summary Screen */
          <div className="space-y-5 text-center my-2">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mx-auto">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>

            <h3 className="text-lg font-black text-white">
              LifeOS AI Night Reflection
            </h3>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs text-slate-300 leading-relaxed space-y-2">
              <p>
                "You completed <strong className="text-emerald-400">{completionPct}%</strong> of today's routine ({completedCount}/{totalCount} time blocks). Your focus was strongest during your morning deep work block."
              </p>
              <p>
                "Tomorrow, we'll keep your hardest priority early and maintain the 20-minute afternoon buffer to keep your energy high."
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition-all"
            >
              Close & Lock Daily Log
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
