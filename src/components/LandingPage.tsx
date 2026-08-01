import React from "react";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  Flame, 
  Brain, 
  Clock, 
  Award,
  Zap,
  Users
} from "lucide-react";
import { PROFESSIONS_LIST } from "../data/professions";
import { DISCIPLINE_QUOTES } from "../data/quotes";

interface LandingPageProps {
  onStart: () => void;
  onExploreDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onExploreDemo }) => {
  const sampleQuote = DISCIPLINE_QUOTES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-600/15 via-purple-600/10 to-transparent blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-8 backdrop-blur-md shadow-xl shadow-indigo-500/10">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>The Complete Personalized Daily Operating System</span>
          <span className="text-slate-600">|</span>
          <span className="text-emerald-400">20+ Professions Covered</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
          You Don't Lack Motivation. <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            You Lack a System.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-400 leading-relaxed font-normal mb-10">
          LifeOS automatically generates a personalized, hour-by-hour daily routine from wake-up until sleep for your profession. Build unshakeable discipline, eliminate decision fatigue, and execute consistently every single day.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onStart}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-base shadow-2xl shadow-indigo-600/40 hover:shadow-indigo-500/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-3 group"
          >
            <span>Start Building My Routine</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-base border border-slate-800 transition-all flex items-center justify-center space-x-2"
          >
            <span>View Sample Trader / Dev Routine</span>
          </button>
        </div>

        {/* Hard Hitting Quote Card */}
        <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-slate-900/90 to-slate-900/60 border border-slate-800 backdrop-blur-md shadow-2xl relative overflow-hidden text-left mb-16">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl" />
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 flex items-center space-x-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Core Discipline Creed</span>
          </p>
          <blockquote className="text-lg font-medium text-slate-200 italic mb-2">
            "{sampleQuote.text}"
          </blockquote>
          <p className="text-xs text-slate-500 text-right">— {sampleQuote.author}</p>
        </div>

        {/* Live Social Proof Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80 text-left">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/50">
            <div className="text-2xl font-extrabold text-indigo-400">20+</div>
            <div className="text-xs text-slate-400 mt-1">Professions & Workflows</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/50">
            <div className="text-2xl font-extrabold text-emerald-400">98.4%</div>
            <div className="text-xs text-slate-400 mt-1">Daily Discipline Index</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/50">
            <div className="text-2xl font-extrabold text-purple-400">₹65</div>
            <div className="text-xs text-slate-400 mt-1">Lifetime Value Access</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/50">
            <div className="text-2xl font-extrabold text-pink-400">100%</div>
            <div className="text-xs text-slate-400 mt-1">No Ads / Instant Setup</div>
          </div>
        </div>

      </section>

      {/* Target Professions Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Designed for Every Profession
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            From high-risk stock traders to UPSC aspirants and software architects, LifeOS configures your peak energy windows, habit locks, and wind-down protocols.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {PROFESSIONS_LIST.map((prof) => (
            <div
              key={prof.id}
              onClick={onStart}
              className="p-4 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/50 transition-all cursor-pointer group"
            >
              <div className="text-xs font-bold text-indigo-400 mb-1 group-hover:text-indigo-300">
                {prof.category}
              </div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-white">
                {prof.name}
              </div>
              <div className="text-[11px] text-slate-500 mt-2 line-clamp-2">
                {prof.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Features Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-900">
        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 relative">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI Routine Intelligence</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Calculates your circadian rhythm, peak mental focus hours, and weakness points to build an optimal hour-by-hour timeline.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 relative">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Gamification & XP System</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Earn XP, level up your discipline rank, unlock spartan achievements, and compete on global & profession leaderboards.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 relative">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI Discipline Coach</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Continuous psychological mentor analyzing your execution, identifying procrastination patterns, and keeping you accountable.
            </p>
          </div>

        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-12 border-t border-slate-900 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-slate-400 text-sm mb-6">
            Stop relying on fleeting motivation. Build your operating system today.
          </p>
          <button
            onClick={onStart}
            className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all"
          >
            Create My Personalized Routine
          </button>
          <p className="text-xs text-slate-600 mt-6">
            © 2026 LifeOS • Designed for Uncompromising Discipline
          </p>
        </div>
      </footer>

    </div>
  );
};
