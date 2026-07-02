import { forwardRef, useState, type MouseEvent } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg" | "icon";

// Base on HTMLMotionProps (not React's ButtonHTMLAttributes) so the
// spread below is directly compatible with motion.button — mixing the
// two conflicts on onDrag/onAnimation* handler signatures.
interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-b from-primary-hover to-primary text-white shadow-glow hover:shadow-glow-lg border border-white/10",
  secondary: "glass text-text hover:border-white/20",
  ghost: "bg-transparent text-text-secondary hover:text-text hover:bg-white/5 border border-transparent",
  danger: "bg-gradient-to-b from-[#FF6B70] to-danger text-white shadow-danger border border-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm rounded-md gap-1.5",
  md: "h-11 px-5 text-sm rounded-md gap-2",
  lg: "h-[52px] px-7 text-base rounded-lg gap-2",
  icon: "h-11 w-11 rounded-md justify-center",
};

/**
 * Base Button. Every clickable action in OneID routes through this
 * component so hover glow, press scale, and ripple feedback stay
 * consistent everywhere.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", isLoading, icon, children, onClick, disabled, ...props },
    ref
  ) => {
    const [ripples, setRipples] = useState<Ripple[]>([]);

    function handleClick(e: MouseEvent<HTMLButtonElement>) {
      const rect = e.currentTarget.getBoundingClientRect();
      const rippleSize = Math.max(rect.width, rect.height) * 1.6;
      const ripple: Ripple = {
        id: Date.now(),
        x: e.clientX - rect.left - rippleSize / 2,
        y: e.clientY - rect.top - rippleSize / 2,
        size: rippleSize,
      };
      setRipples((prev) => [...prev, ripple]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 650);
      onClick?.(e);
    }

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={cn(
          "relative isolate inline-flex items-center overflow-hidden font-medium tracking-tight transition-all duration-300 ease-expensive",
          "disabled:opacity-40 disabled:pointer-events-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/25 animate-ping-once"
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
              animation: "ripple-fade 650ms ease-out forwards",
            }}
          />
        ))}
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          icon && <span className="shrink-0 [&>svg]:h-4 [&>svg]:w-4">{icon}</span>
        )}
        {children && <span className="truncate">{children}</span>}
        <style>{`
          @keyframes ripple-fade {
            0% { opacity: 0.5; transform: scale(0); }
            100% { opacity: 0; transform: scale(1); }
          }
        `}</style>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
