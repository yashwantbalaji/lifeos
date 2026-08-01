import React, { useState, useEffect } from "react";
import { 
  Zap, 
  Pause, 
  Play, 
  RotateCcw, 
  Volume2, 
  CheckCircle2, 
  X, 
  Sparkles, 
  CheckSquare, 
  ShieldCheck, 
  Flame 
} from "lucide-react";
import confetti from "canvas-confetti";
import { ScheduleItem } from "../types";

interface FocusModeOverlayProps {
  task: ScheduleItem;
  onClose: () => void;
  onCompleteTask: (taskId: string) => void;
}

export const FocusModeOverlay: React.FC<FocusModeOverlayProps> = ({
  task,
  onClose,
  onCompleteTask
}) => {
  const [timeLeft, setTimeLeft] = useState<number>((task.durationMins || 25) * 60);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [ambientSound, setAmbientSound] = useState<"none" | "brown" | "rain">("brown");
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [noiseNode, setNoiseNode] = useState<AudioNode | null>(null);
  const [checklist, setChecklist] = useState(task.checklist || [
    { id: "1", text: "Phone face down / Silent mode active", completed: false },
    { id: "2", text: "Browser tabs closed except single goal window", completed: false },
    { id: "3", text: "500ml water bottle at arm reach", completed: false }
  ]);

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Audio Ambience
  const toggleSound = (type: "brown" | "rain") => {
    if (ambientSound === type) {
      if (noiseNode) noiseNode.disconnect();
      setAmbientSound("none");
      return;
    }

    try {
      const ctx = audioCtx || new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!audioCtx) setAudioCtx(ctx);

      if (noiseNode) noiseNode.disconnect();

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const gain = ctx.createGain();
      gain.gain.value = 0.06;

      whiteNoise.connect(gain);
      gain.connect(ctx.destination);
      whiteNoise.start();

      setNoiseNode(whiteNoise as any);
      setAmbientSound(type);
    } catch (e) {
      console.warn("Audio Context init error", e);
    }
  };

  const toggleCheckItem = (id: string) => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(12); // light single pulse
      } catch (e) {
        // ignore
      }
    }
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const handleFinish = () => {
    if (noiseNode) noiseNode.disconnect();
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate([20, 40, 20, 40, 30]); // rewarding completion sequence
      } catch (e) {
        // ignore
      }
    }
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
    onCompleteTask(task.id);
    onClose();
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 font-sans text-white">
      
      {/* Top Header */}
      <div className="flex items-center justify-between max-w-4xl mx-auto w-full">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-black uppercase tracking-widest bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
          <Zap className="w-4 h-4 fill-current text-indigo-400 animate-pulse" />
          <span>LifeOS Deep Work Focus Engine</span>
        </div>

        <button
          onClick={() => {
            if (noiseNode) noiseNode.disconnect();
            onClose();
          }}
          className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Focus Core Area */}
      <div className="max-w-3xl mx-auto w-full text-center space-y-8 my-auto">
        
        {/* Task Title & Details */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 inline-block uppercase tracking-wider">
            {task.category} • Priority: {task.priority || "Critical"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl mx-auto">
            {task.title}
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            {task.description}
          </p>
        </div>

        {/* Large Focus Countdown Timer */}
        <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 shadow-2xl inline-block w-full max-w-md">
          <div className="text-6xl sm:text-8xl font-black font-mono tracking-widest text-indigo-300 my-2">
            {formatTimer(timeLeft)}
          </div>

          <div className="flex items-center justify-center space-x-4 mt-6">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center space-x-2 shadow-xl shadow-indigo-600/30 transition-all"
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isRunning ? "Pause Focus" : "Resume Focus"}</span>
            </button>

            <button
              onClick={() => {
                setIsRunning(false);
                setTimeLeft((task.durationMins || 25) * 60);
              }}
              className="p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Checklist & Audio Soundscape */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
          
          {/* Checklist Card */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
              <CheckSquare className="w-4 h-4 text-emerald-400" />
              <span>Session Execution Checklist</span>
            </span>

            <div className="space-y-2">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCheckItem(item.id)}
                  className="flex items-center space-x-2.5 text-xs text-slate-300 cursor-pointer hover:text-white"
                >
                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    item.completed ? "bg-emerald-500 border-emerald-500 text-slate-950" : "border-slate-700"
                  }`}>
                    {item.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span className={item.completed ? "line-through text-slate-500" : ""}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Soundscape Control */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
              <Volume2 className="w-4 h-4 text-purple-400" />
              <span>Focus Audio Synth</span>
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => toggleSound("brown")}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                  ambientSound === "brown" ? "bg-indigo-600 border-indigo-500 text-white shadow-md" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Deep Brown Noise
              </button>
              <button
                onClick={() => toggleSound("rain")}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                  ambientSound === "rain" ? "bg-indigo-600 border-indigo-500 text-white shadow-md" : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                Rain Frequency
              </button>
            </div>
          </div>

        </div>

        {/* Motivational Banner */}
        <div className="text-xs text-slate-400 italic">
          "Deep work is the superpower of the 21st century. Protect this session with absolute discipline."
        </div>

      </div>

      {/* Bottom Completion Bar */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between pt-4 border-t border-slate-800">
        <div className="text-xs text-slate-400 font-bold">
          Completion Reward: <strong className="text-amber-400">+{task.xp} XP</strong>
        </div>

        <button
          onClick={handleFinish}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-emerald-600/30 transition-all"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Mark Task Complete (+{task.xp} XP)</span>
        </button>
      </div>

    </div>
  );
};
