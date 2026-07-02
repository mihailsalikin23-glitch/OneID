import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Card, Badge } from "@/components/ui";
import type { OneIDModule } from "@/types";
import { cn } from "@/utils/cn";

const accentClasses = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger",
};

const statusTone = {
  active: "success",
  attention: "warning",
  inactive: "neutral",
} as const;

const statusLabel = {
  active: "Active",
  attention: "Attention",
  inactive: "Inactive",
} as const;

interface ModuleCardProps {
  module: OneIDModule;
  index: number;
  onClick?: () => void;
}

export function ModuleCard({ module, index, onClick }: ModuleCardProps) {
  const Icon = module.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card interactive glow={module.accent} onClick={onClick} className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className={cn("flex h-11 w-11 items-center justify-center rounded-md", accentClasses[module.accent])}>
            <Icon className="h-5 w-5" />
          </div>
          <Badge tone={statusTone[module.status]} dot>
            {statusLabel[module.status]}
          </Badge>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold">{module.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-text-secondary line-clamp-2">{module.description}</p>
        </div>
        <div className="flex items-center justify-between pt-1">
          {module.metric ? (
            <span className="text-xs font-medium text-text-secondary">{module.metric}</span>
          ) : (
            <span />
          )}
          <ChevronRight className="h-4 w-4 text-text-secondary" />
        </div>
      </Card>
    </motion.div>
  );
}
