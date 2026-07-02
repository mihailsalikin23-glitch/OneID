import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface TagProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

/** Selectable chip used for marketplace categories and filters. */
export function Tag({ active = false, className, children, ...props }: TagProps) {
  return (
    <button
      type="button"
      className={cn(
        "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ease-expensive",
        active
          ? "border-primary/40 bg-primary/15 text-primary shadow-glow"
          : "border-white/8 bg-white/[0.03] text-text-secondary hover:text-text hover:border-white/15",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
