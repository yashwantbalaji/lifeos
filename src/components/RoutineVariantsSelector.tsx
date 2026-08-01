import React from "react";
import { 
  Calendar, 
  Sun, 
  Plane, 
  GraduationCap, 
  Briefcase, 
  Building2, 
  TrendingUp, 
  Coffee, 
  ShieldAlert, 
  Home 
} from "lucide-react";
import { RoutineVariant } from "../types";

interface RoutineVariantsSelectorProps {
  activeVariant: RoutineVariant;
  onSelectVariant: (variant: RoutineVariant) => void;
}

const VARIANTS: { id: RoutineVariant; label: string; icon: any; color: string; desc: string }[] = [
  { id: "Weekday", label: "Weekday", icon: Calendar, color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10", desc: "Standard operating execution" },
  { id: "Weekend", label: "Weekend", icon: Sun, color: "text-amber-400 border-amber-500/30 bg-amber-500/10", desc: "Skill learning & deep recovery" },
  { id: "Trading Day", label: "Trading Day", icon: TrendingUp, color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10", desc: "High-focus market session" },
  { id: "Work From Home", label: "WFH", icon: Home, color: "text-blue-400 border-blue-500/30 bg-blue-500/10", desc: "Remote flow & home focus" },
  { id: "Office Day", label: "Office Day", icon: Building2, color: "text-purple-400 border-purple-500/30 bg-purple-500/10", desc: "In-office & meeting blocks" },
  { id: "Exam Day", label: "Exam / Test", icon: GraduationCap, color: "text-pink-400 border-pink-500/30 bg-pink-500/10", desc: "Peak retention focus" },
  { id: "Travel Day", label: "Travel Day", icon: Plane, color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10", desc: "Transit-friendly light routine" },
  { id: "Holiday", label: "Holiday", icon: Coffee, color: "text-teal-400 border-teal-500/30 bg-teal-500/10", desc: "Rest, social & exploration" },
  { id: "Rest Day", label: "Rest Day", icon: Coffee, color: "text-sky-400 border-sky-500/30 bg-sky-500/10", desc: "Pure physical & mental reboot" },
  { id: "Emergency Mode", label: "Emergency", icon: ShieldAlert, color: "text-rose-400 border-rose-500/30 bg-rose-500/10", desc: "Essential priorities only" }
];

export const RoutineVariantsSelector: React.FC<RoutineVariantsSelectorProps> = ({
  activeVariant,
  onSelectVariant
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
          <Calendar className="w-4 h-4 text-indigo-400" />
          <span>Active Routine Variant</span>
        </span>
        <span className="text-[10px] font-bold text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
          Switch Instantly
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {VARIANTS.map((v) => {
          const Icon = v.icon;
          const isActive = activeVariant === v.id;
          return (
            <button
              key={v.id}
              onClick={() => onSelectVariant(v.id)}
              className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                isActive
                  ? `${v.color} font-bold shadow-lg ring-1 ring-indigo-500`
                  : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <Icon className={`w-4 h-4 ${isActive ? "" : "text-slate-500 group-hover:text-slate-300"}`} />
                <span className="text-xs font-extrabold truncate">{v.label}</span>
              </div>
              <div className="text-[10px] text-slate-500 line-clamp-1 leading-tight">{v.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
