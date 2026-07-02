import { cn } from "@/utils/cn";

interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg";
  online?: boolean;
  src?: string;
}

const sizeClasses = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-lg",
};

export function Avatar({ initials, size = "md", online, src }: AvatarProps) {
  return (
    <div className="relative shrink-0">
      <div
        className={cn(
          "flex items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-primary/30 to-primary/5 font-display font-semibold text-white",
          sizeClasses[size]
        )}
      >
        {src ? (
          <img src={src} alt={initials} className="h-full w-full rounded-full object-cover" />
        ) : (
          initials
        )}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-success" />
      )}
    </div>
  );
}
