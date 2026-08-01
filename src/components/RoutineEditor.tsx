import React, { useState } from "react";
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Clock, 
  Zap, 
  Layers, 
  ArrowRight, 
  Sparkles,
  Flame,
  ArrowUp,
  ArrowDown,
  Split,
  Copy,
  Lock,
  Unlock,
  ShieldAlert
} from "lucide-react";
import { ScheduleCategory, ScheduleItem } from "../types";

interface RoutineEditorProps {
  schedule: ScheduleItem[];
  onUpdateSchedule: (newSchedule: ScheduleItem[]) => void;
  onProceedToPreview: () => void;
  professionName: string;
}

export const RoutineEditor: React.FC<RoutineEditorProps> = ({
  schedule,
  onUpdateSchedule,
  onProceedToPreview,
  professionName
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editCategory, setEditCategory] = useState<ScheduleCategory>("Deep Work");
  const [editEnergy, setEditEnergy] = useState<"High" | "Medium" | "Low">("High");
  const [editEnergyScore, setEditEnergyScore] = useState<number>(8);
  const [editPriority, setEditPriority] = useState<"High" | "Medium" | "Low">("High");

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("02:00 PM - 03:00 PM");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState<ScheduleCategory>("Deep Work");
  const [newEnergy, setNewEnergy] = useState<"High" | "Medium" | "Low">("High");

  const startEdit = (item: ScheduleItem) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditTime(item.time);
    setEditDesc(item.description);
    setEditCategory(item.category);
    setEditEnergy(item.energyLevel);
    setEditEnergyScore(item.energyScore || 7);
    setEditPriority(item.priority || "Medium");
  };

  const saveEdit = (id: string) => {
    const updated = schedule.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          title: editTitle,
          time: editTime,
          description: editDesc,
          category: editCategory,
          energyLevel: editEnergy,
          energyScore: editEnergyScore,
          priority: editPriority
        };
      }
      return item;
    });
    onUpdateSchedule(updated);
    setEditingId(null);
  };

  const deleteItem = (id: string) => {
    onUpdateSchedule(schedule.filter((item) => item.id !== id));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newSched = [...schedule];
    const temp = newSched[index - 1];
    newSched[index - 1] = newSched[index];
    newSched[index] = temp;
    onUpdateSchedule(newSched);
  };

  const moveDown = (index: number) => {
    if (index === schedule.length - 1) return;
    const newSched = [...schedule];
    const temp = newSched[index + 1];
    newSched[index + 1] = newSched[index];
    newSched[index] = temp;
    onUpdateSchedule(newSched);
  };

  const splitBlock = (index: number) => {
    const target = schedule[index];
    const part1: ScheduleItem = {
      ...target,
      id: `split-1-${Date.now()}`,
      title: `${target.title} (Part 1)`,
      durationMins: 30
    };
    const part2: ScheduleItem = {
      ...target,
      id: `split-2-${Date.now()}`,
      title: `${target.title} (Part 2)`,
      durationMins: 30
    };
    const newSched = [...schedule];
    newSched.splice(index, 1, part1, part2);
    onUpdateSchedule(newSched);
  };

  const insertBufferGap = (index: number) => {
    const bufferItem: ScheduleItem = {
      id: `buffer-${Date.now()}`,
      time: "Free Gap",
      title: "☕ Energy Buffer & Unscheduled Rest",
      category: "Rest & Recovery",
      description: "Hydrate, step away from screens, 5-minute movement or breathing.",
      energyLevel: "Low",
      energyScore: 3,
      priority: "Low",
      isHabit: false,
      xp: 15,
      completed: false,
      durationMins: 30
    };
    const newSched = [...schedule];
    newSched.splice(index + 1, 0, bufferItem);
    onUpdateSchedule(newSched);
  };

  const toggleLock = (id: string) => {
    onUpdateSchedule(
      schedule.map((item) => (item.id === id ? { ...item, isLocked: !item.isLocked } : item))
    );
  };

  const addItem = () => {
    if (!newTitle.trim()) return;
    const newItem: ScheduleItem = {
      id: `custom-${Date.now()}`,
      time: newTime,
      title: newTitle,
      category: newCategory,
      description: newDesc,
      energyLevel: newEnergy,
      energyScore: newEnergy === "High" ? 9 : newEnergy === "Medium" ? 6 : 3,
      priority: "Medium",
      isHabit: true,
      xp: 25,
      completed: false,
      durationMins: 30
    };
    onUpdateSchedule([...schedule, newItem]);
    setShowAddModal(false);
    setNewTitle("");
    setNewDesc("");
  };

  const categoriesList: ScheduleCategory[] = [
    "Morning Routine",
    "Deep Work",
    "Health & Gym",
    "Habit Building",
    "Skill Learning",
    "Rest & Recovery",
    "Evening Wind-down",
    "Buffer Time"
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 font-sans">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Routine Builder ({professionName})</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Customize Your Daily Time Blocks
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Reorder, split, adjust energy ratings, insert buffer gaps, or lock non-negotiable blocks.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center space-x-2 border border-slate-700 transition-colors"
          >
            <Plus className="w-4 h-4 text-indigo-400" />
            <span>Add Block</span>
          </button>

          <button
            onClick={onProceedToPreview}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all"
          >
            <span>Lock & Preview Routine</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hour-by-Hour Timeline */}
      <div className="space-y-4">
        {schedule.map((item, idx) => {
          const isEditing = editingId === item.id;

          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border transition-all ${
                isEditing
                  ? "bg-slate-900 border-indigo-500 shadow-xl"
                  : item.isLocked
                  ? "bg-slate-950/80 border-slate-800/80"
                  : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
              }`}
            >
              {isEditing ? (
                /* EDIT FORM */
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Block Title</label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Time Range</label>
                      <input
                        type="text"
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Description / Focus Instruction</label>
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Category</label>
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value as ScheduleCategory)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                      >
                        {categoriesList.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Energy Score (1-10)</label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={editEnergyScore}
                        onChange={(e) => setEditEnergyScore(parseInt(e.target.value, 10) || 5)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Priority</label>
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value as "High" | "Medium" | "Low")}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                      >
                        <option value="High">High Priority</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => saveEdit(item.id)}
                      className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center space-x-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* READ VIEW */
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  <div className="flex items-start space-x-3">
                    
                    {/* Move Controls */}
                    <div className="flex flex-col space-y-1">
                      <button
                        onClick={() => moveUp(idx)}
                        disabled={idx === 0}
                        className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => moveDown(idx)}
                        disabled={idx === schedule.length - 1}
                        className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-center shrink-0 w-28 p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-indigo-400">
                      {item.time}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-sm font-extrabold text-white">{item.title}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                          {item.category}
                        </span>
                        
                        {/* Energy Score Tag */}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center space-x-1 ${
                          (item.energyScore || 7) >= 8
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : (item.energyScore || 7) >= 5
                            ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                            : "bg-slate-800 text-slate-400"
                        }`}>
                          <Zap className="w-3 h-3 text-amber-400" />
                          <span>Energy Score {item.energyScore || 7}/10</span>
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 self-end md:self-center">
                    <button
                      onClick={() => splitBlock(idx)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1"
                      title="Split block into two halves"
                    >
                      <Split className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Split</span>
                    </button>

                    <button
                      onClick={() => insertBufferGap(idx)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1"
                      title="Insert energy buffer rest block after this task"
                    >
                      <Plus className="w-3.5 h-3.5 text-emerald-400" />
                      <span>+ Buffer</span>
                    </button>

                    <button
                      onClick={() => toggleLock(item.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        item.isLocked ? "bg-amber-500/20 border-amber-500/50 text-amber-300" : "bg-slate-800 border-slate-700 text-slate-400"
                      }`}
                      title={item.isLocked ? "Unlock block" : "Lock non-negotiable block"}
                    >
                      {item.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      onClick={() => startEdit(item)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      title="Edit Block"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Delete Block"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add New Block Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Plus className="w-5 h-5 text-indigo-400" />
              <span>Add Custom Routine Block</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">Time Window</label>
              <input
                type="text"
                placeholder="e.g. 02:00 PM - 03:00 PM"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">Block Title</label>
              <input
                type="text"
                placeholder="e.g. Options Volatility Review"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">Actionable Description</label>
              <input
                type="text"
                placeholder="e.g. Review delta exposure across active positions..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ScheduleCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Energy Intensity</label>
                <select
                  value={newEnergy}
                  onChange={(e) => setNewEnergy(e.target.value as "High" | "Medium" | "Low")}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="High">High Energy</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={addItem}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
              >
                Add Block
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
