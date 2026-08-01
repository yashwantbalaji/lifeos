import React, { useState } from "react";
import { 
  Crown, 
  CheckCircle2, 
  ShieldCheck, 
  X, 
  Zap, 
  Sparkles, 
  QrCode, 
  CreditCard, 
  Lock,
  ArrowRight
} from "lucide-react";
import confetti from "canvas-confetti";

interface UnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessPayment: () => void;
}

export const UnlockModal: React.FC<UnlockModalProps> = ({ isOpen, onClose, onSuccessPayment }) => {
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayNow = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      // Trigger confetti!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      onSuccessPayment();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 w-full max-w-xl shadow-2xl relative overflow-hidden text-slate-100 my-8">
        
        {/* Top Glow & Close Button */}
        <div className="absolute top-0 right-0 p-4">
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Header */}
        <div className="text-center mb-6 pt-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-3">
            <Crown className="w-4 h-4 fill-amber-400" />
            <span>Lifetime Operating System Access</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Unlock LifeOS Pro
          </h2>

          <div className="mt-3 flex items-baseline justify-center space-x-2">
            <span className="text-4xl font-black text-amber-400">₹65</span>
            <span className="text-slate-400 text-sm font-semibold line-through">₹1,999</span>
            <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              97% OFF Lifetime
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">One-time payment. No subscription fees ever.</p>
        </div>

        {/* Included Pro Features */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5 mb-6 text-xs text-slate-300">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Full Daily Execution Dashboard:</strong> Interactive hour-by-hour timeline checks</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>AI Discipline Mentor & Chat:</strong> Unlimited 24/7 behavior insights</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Gamified Leaderboards & Badges:</strong> Rank among traders, devs & pros</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Habit Heatmap & Deep Analytics:</strong> Track consistency trends</span>
          </div>
        </div>

        {/* Payment Tabs */}
        <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-bold">
          <button
            onClick={() => setPaymentMethod("upi")}
            className={`py-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
              paymentMethod === "upi" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>UPI / GPay / PhonePe</span>
          </button>

          <button
            onClick={() => setPaymentMethod("card")}
            className={`py-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
              paymentMethod === "card" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Cards & NetBanking</span>
          </button>
        </div>

        {/* Simulated Payment Trigger */}
        <button
          onClick={handlePayNow}
          disabled={isProcessing}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
        >
          {isProcessing ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              <span>Verifying Payment (₹65)...</span>
            </div>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>Pay ₹65 & Activate Lifetime OS</span>
            </>
          )}
        </button>

        {/* Money Back Guarantee Footer */}
        <div className="mt-4 text-center flex items-center justify-center space-x-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>256-Bit SSL Encrypted • 100% Money-Back Discipline Guarantee</span>
        </div>

      </div>
    </div>
  );
};
