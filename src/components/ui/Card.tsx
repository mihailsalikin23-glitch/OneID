import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

// Base on HTMLMotionProps only — intersecting it with React's own
// HTMLAttributes causes type conflicts on onDrag/onAnimation* handlers,
// since Framer Motion redefines those with its own signatures.
interface CardProps extends HTMLMotionProps<"div"> {
  interactive?: boolean;
  glow?: "primary" | "success" | "warning" | "danger" | "none";
}

const glowClasses: Record<NonNullable<CardProps["glow"]>, string> = {
  primary: "hover:shadow-glow",
  success: "hover:shadow-[0_0_0_1px_rgba(0,209,125,0.15),0_8px_30px_-8px_rgba(0,209,125,0.35)]",
  warning: "hover:shadow-[0_0_0_1px_rgba(255,181,71,0.15),0_8px_30px_-8px_rgba(255,181,71,0.35)]",
  danger: "hover:shadow-danger",
  none: "",
};

/**
 * Glass card primitive: gradient-tinted surface, soft border, backdrop
 * blur. Pass `interactive` for hover lift on tappable cards (modules,
 * marketplace items); leave it off for static content containers.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive = false, glow = "primary", children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "glass relative rounded-lg p-5 shadow-card transition-all duration-300 ease-expensive",
          interactive && "cursor-pointer active:scale-[0.98]",
          interactive && glowClasses[glow],
          className
        )}
        whileHover={interactive ? { y: -4 } : undefined}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        {...props}
      >
        {/* subtle top sheen — gives glass surfaces depth without noise */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-lg bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";
