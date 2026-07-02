import { cn } from "@/utils/cn";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("shimmer-bg animate-shimmer rounded-md bg-white/5", className)}
      aria-hidden="true"
    />
  );
}

/** Convenience preset matching the dashboard module card footprint. */
export function ModuleCardSkeleton() {
  return (
    <div className="glass rounded-lg p-5 space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-10 rounded-md" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}
