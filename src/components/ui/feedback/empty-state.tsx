import type { ReactNode } from "react";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    /* Concentric: outer 20px - 12px = 8px */
    <div
      className={cn(
        "ui-border-gradient flex w-full max-w-md flex-col items-center rounded-[20px] bg-[var(--stage-card,var(--surface))] px-6 py-10 text-center",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] text-[var(--stage-muted,var(--foreground-muted))] shadow-2xs">
        {icon ?? (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <path d="M3 10h18" />
          </svg>
        )}
      </div>

      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 max-w-[34ch] text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
        {description}
      </p>

      {actionLabel && (
        <PrimaryButton size="sm" onClick={onAction} className="mt-5">
          {actionLabel}
        </PrimaryButton>
      )}
    </div>
  );
}
