import { motion } from "framer-motion";
import { ShieldCheck, KeyRound, Globe2, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui";
import type { ActivityItem } from "@/types";
import { cn } from "@/utils/cn";

const activity: ActivityItem[] = [
  {
    id: "1",
    title: "Security scan completed",
    description: "No new threats found across 128 accounts.",
    timestamp: "2m ago",
    icon: ShieldCheck,
    tone: "success",
  },
  {
    id: "2",
    title: "Password updated",
    description: "Netflix password strengthened automatically.",
    timestamp: "1h ago",
    icon: KeyRound,
    tone: "neutral",
  },
  {
    id: "3",
    title: "New device connected",
    description: "VPN session started from Frankfurt.",
    timestamp: "3h ago",
    icon: Globe2,
    tone: "neutral",
  },
  {
    id: "4",
    title: "Weak password detected",
    description: "Your Figma password should be updated.",
    timestamp: "Yesterday",
    icon: AlertTriangle,
    tone: "warning",
  },
];

const toneClasses = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger",
  neutral: "bg-white/5 text-text-secondary",
};

export function RecentActivity() {
  return (
    <section className="px-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold">Recent Activity</h2>
      </div>
      <Card glow="none" className="divide-y divide-white/5 p-0">
        {activity.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-3 px-5 py-4 first:pt-5 last:pb-5"
          >
            <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-md", toneClasses[item.tone])}>
              <item.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text">{item.title}</p>
              <p className="mt-0.5 truncate text-xs text-text-secondary">{item.description}</p>
            </div>
            <span className="shrink-0 text-[11px] text-text-secondary">{item.timestamp}</span>
          </motion.div>
        ))}
      </Card>
    </section>
  );
}
