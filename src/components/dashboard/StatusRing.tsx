import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

interface StatusRingProps {
  score: number;
}

/**
 * The dashboard's centerpiece: a large animated ring communicating
 * overall digital-safety status at a glance, with a soft breathing glow
 * behind it to make the "everything is protected" state feel alive.
 */
export function StatusRing({ score }: StatusRingProps) {
  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center py-4">
      {/* Breathing glow behind the ring */}
      <motion.div
        className="absolute h-48 w-48 rounded-full bg-primary/20 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.95, 1.05, 0.95] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
      />

      <svg width="176" height="176" viewBox="0 0 176 176" className="relative -rotate-90">
        <circle cx="88" cy="88" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <motion.circle
          cx="88"
          cy="88"
          r={radius}
          fill="none"
          stroke="url(#ring-gradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
        <defs>
          <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#49A2FF" />
            <stop offset="100%" stopColor="#00D17D" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute flex flex-col items-center">
        <motion.span
          className="font-display text-4xl font-bold tabular-nums"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {score}%
        </motion.span>
        <span className="mt-1 flex items-center gap-1 text-xs text-text-secondary">
          <ShieldCheck className="h-3.5 w-3.5 text-success" />
          Everything is protected
        </span>
      </div>
    </div>
  );
}
