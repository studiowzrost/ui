import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "ui-skeleton rounded-[8px] bg-zinc-950/8 dark:bg-white/8",
        className
      )}
    />
  );
}

export function SkeletonCard() {
  return (
    /* Concentric: outer 20px - 12px padding = 8px inner blocks */
    <div className="ui-elevation-xs ui-border-gradient w-full max-w-sm rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3">
      <Skeleton className="h-36 w-full rounded-[8px]" />
      <div className="mt-3 flex items-center gap-3 px-1">
        <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-3/4 rounded-[6px]" />
          <Skeleton className="h-2.5 w-1/2 rounded-[6px]" />
        </div>
      </div>
      <div className="mt-3 space-y-2 px-1 pb-1">
        <Skeleton className="h-2.5 w-full rounded-[6px]" />
        <Skeleton className="h-2.5 w-5/6 rounded-[6px]" />
      </div>
    </div>
  );
}
