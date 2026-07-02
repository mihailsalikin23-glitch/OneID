import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export function Loading({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 py-10", className)}>
      <motion.div
        className="h-8 w-8 rounded-full border-2 border-white/10 border-t-primary"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
      />
      {label && <p className="text-sm text-text-secondary">{label}</p>}
    </div>
  );
}
