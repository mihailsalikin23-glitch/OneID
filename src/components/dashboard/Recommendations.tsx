import { motion } from "framer-motion";
import { ShieldAlert, KeyRound, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui";
import type { Recommendation } from "@/types";

const recommendations: Recommendation[] = [
  {
    id: "1",
    title: "Update 3 weak passwords",
    description: "These accounts are vulnerable to common attacks.",
    actionLabel: "Review",
    icon: KeyRound,
    priority: "high",
  },
  {
    id: "2",
    title: "Enable 2FA on Gmail",
    description: "Add an extra layer of protection in seconds.",
    actionLabel: "Enable",
    icon: ShieldAlert,
    priority: "medium",
  },
  {
    id: "3",
    title: "Renew Browser Profile",
    description: "Your isolated profile expires in 2 days.",
    actionLabel: "Renew",
    icon: Fingerprint,
    priority: "medium",
  },
];

export function Recommendations() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between px-5">
        <h2 className="font-display text-base font-semibold">Recommendations</h2>
      </div>
      <div className="flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * i, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass w-64 shrink-0 rounded-lg p-5"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <rec.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm font-semibold">{rec.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary">{rec.description}</p>
            <Button variant="secondary" size="sm" className="mt-4 w-full">
              {rec.actionLabel}
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
