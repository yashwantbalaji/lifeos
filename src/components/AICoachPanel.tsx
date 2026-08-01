import React, { useState } from "react";
import { 
  Bot, 
  Send, 
  Sparkles, 
  Zap, 
  ShieldAlert, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  User,
  Brain
} from "lucide-react";
import { AICoachInsight, UserProfile } from "../types";

interface AICoachPanelProps {
  userProfile: UserProfile;
}

export const AICoachPanel: React.FC<AICoachPanelProps> = ({ userProfile }) => {
  const [messages, setMessages] = useState<Array<{ sender: "ai" | "user"; text: string; timestamp: string }>>([
    {
      sender: "ai",
      text: `Hello ${userProfile.name}. I am your LifeOS AI Discipline Coach. Based on your profile as a ${userProfile.profession}, I'm tracking your circadian rhythm alignment and execution patterns. How can I help optimize your focus today?`,
      timestamp: "Just now"
    }
  ]);

  const [inputQuery, setInputQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const sampleInsights: AICoachInsight[] = [
    {
      id: "in-1",
      title: "Circadian Sleep Alignment",
      description: `Targeting sleep at ${userProfile.sleepTime} unlocks +22% higher cognitive speed during your morning focus window.`,
      category: "Timing",
      timestamp: "Today",
      impactScore: "+20% Focus"
    },
    {
      id: "in-2",
      title: "Weakness Shield Alert",
      description: "Data shows phone usage after 04:00 PM creates a 35% drop in evening deep work completion. Consider placing phone in another room.",
      category: "Warning",
      timestamp: "Yesterday",
      impactScore: "Risk Warning"
    },
    {
      id: "in-3",
      title: "Habit Stacking Optimization",
      description: "Executing your morning hydration right after waking increases 90 AM task execution rate by 18%.",
      category: "Performance",
      timestamp: "3 days ago",
      impactScore: "+15% Discipline"
    }
  ];

  const handleSendMessage = async () => {
    if (!inputQuery.trim() || isThinking) return;

    const userText = inputQuery;
    setInputQuery("");

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userText, timestamp: "Just now" }
    ]);

    setIsThinking(true);

    try {
      const res = await fetch("/api/ai/coach-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userQuery: userText,
          context: {
            profession: userProfile.profession,
            disciplineScore: userProfile.disciplineIndex,
            streak: userProfile.streakDays
          }
        })
      });

      const data = await res.json();
      const aiReply = data.advice || "Discipline is not about feeling ready; it's about executing regardless. Stay locked into your next time block.";

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: aiReply, timestamp: "Just now" }
      ]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Remember: 'If you lie today, you're lying to your future.' Focus strictly on your next scheduled block.",
          timestamp: "Just now"
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
          <Bot className="w-3.5 h-3.5" />
          <span>24/7 Behavioral Mentor</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          LifeOS AI Discipline Coach
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Behavioral insights, pattern analysis, and hard-hitting psychological guidance tailored for {userProfile.profession}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT 1 COL: Automated Pattern Insights */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
            <Brain className="w-4 h-4 text-indigo-400" />
            <span>Behavioral Pattern Audits</span>
          </h2>

          <div className="space-y-3">
            {sampleInsights.map((insight) => (
              <div
                key={insight.id}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-white">{insight.title}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    insight.category === "Warning" ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"
                  }`}>
                    {insight.impactScore}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT 2 COLS: Interactive AI Coach Chat Assistant */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl flex flex-col justify-between min-h-[500px]">
          
          {/* Chat Messages Log */}
          <div className="space-y-4 overflow-y-auto max-h-[380px] pr-2 mb-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start space-x-3 ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${
                  msg.sender === "ai" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-200"
                }`}>
                  {msg.sender === "ai" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div className={`p-4 rounded-2xl max-w-lg text-xs leading-relaxed ${
                  msg.sender === "ai"
                    ? "bg-slate-950 border border-slate-800 text-slate-200"
                    : "bg-indigo-600 text-white"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold italic">
                <Bot className="w-4 h-4 animate-spin text-indigo-400" />
                <span>LifeOS Coach is analyzing your query...</span>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          <div className="pt-3 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask AI Coach (e.g., 'How do I avoid phone distractions during trading session?')..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white text-xs focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={isThinking}
              className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-lg shadow-indigo-600/30"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
