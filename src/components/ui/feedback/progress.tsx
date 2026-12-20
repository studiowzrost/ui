import { cn } from "@/lib/cn";

export interface ProgressBarProps {
  value?: number;
  indeterminate?: boolean;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function ProgressBar({
  value = 0,
  indeterminate = false,
  label,
  showValue = true,
  className,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("w-full", className)}>
      {(label || (showValue && !indeterminate)) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label && (
            <span className="font-medium text-[var(--stage-muted,var(--foreground-muted))]">
              {label}
            </span>
          )}
          {showValue && (
            <span className="font-mono font-medium tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
              {indeterminate ? "Ładowanie..." : `${Math.round(clamped)}%`}
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-2 w-full overflow-hidden rounded-full bg-zinc-300/60 dark:bg-zinc-700/60"
      >
        {indeterminate ? (
          <div className="ui-progress-loop h-full w-full origin-left rounded-full bg-[var(--stage-fg,var(--foreground))] will-change-transform" />
        ) : (
          <div
            style={{ transform: `scaleX(${(clamped / 100).toFixed(4)})` }}
            className="h-full w-full origin-left rounded-full bg-[var(--stage-fg,var(--foreground))] transition-transform duration-420 ease-[var(--ui-ease-out-expo)] will-change-transform"
          />
        )}
      </div>
    </div>
  );
}

export interface ProgressRingProps {
  value?: number;
  indeterminate?: boolean;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

export function ProgressRing({
  value = 0,
  indeterminate = false,
  size = 76,
  strokeWidth = 5,
  label,
  className,
}: ProgressRingProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);

  return (
    <div className={cn("inline-flex flex-col items-center gap-2", className)}>
      <div
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{ width: size, height: size }}
        className="relative inline-flex items-center justify-center"
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className={cn(indeterminate ? "ui-ring-spin" : "-rotate-90")}
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={indeterminate ? circumference * 0.72 : offset}
            className={cn(
              indeterminate
                ? "ui-ring-dash"
                : "transition-[stroke-dashoffset] duration-420 ease-[var(--ui-ease-out-expo)]"
            )}
          />
        </svg>

        {!indeterminate && (
          <span className="absolute font-mono text-sm font-semibold tabular-nums">
            {Math.round(clamped)}%
          </span>
        )}
      </div>

      {label && (
        <span className="text-xs text-[var(--stage-muted,var(--foreground-muted))]">
          {label}
        </span>
      )}
    </div>
  );
}
