"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  contained?: boolean;
  className?: string;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  contained = false,
  className,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={cn(
        contained ? "absolute inset-0" : "fixed inset-0",
        "z-40 flex items-center justify-center p-4",
        open
          ? "pointer-events-auto visible transition-none"
          : "pointer-events-none invisible transition-[visibility] delay-220 duration-0"
      )}
    >
      {/* Smooth Backdrop Blur */}
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-black/50 backdrop-blur-[4px] transition-opacity will-change-[opacity]",
          open
            ? "opacity-100 duration-380 ease-[var(--ui-ease-out-expo)]"
            : "opacity-0 duration-220 ease-[var(--ui-ease-ios-sheet)]"
        )}
      />

      {/* Modal Panel — Concentric: outer 24px, padding 16px -> inner 8px */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={
          {
            "--ui-radius-outer": "24px",
            "--ui-radius-pad": "16px",
          } as CSSProperties
        }
        className={cn(
          "ui-elevation-lg ui-border-gradient relative z-10 w-full max-w-md rounded-[24px] bg-[var(--stage-card,var(--surface))] p-4 transition-[opacity,translate,scale,filter] will-change-[translate,scale,opacity,filter]",
          open
            ? "scale-100 translate-y-0 opacity-100 blur-0 duration-380 ease-[var(--ui-ease-out-expo)]"
            : "scale-[0.94] translate-y-3 opacity-0 blur-[4px] duration-220 ease-[cubic-bezier(0.4,0,0.2,1)]",
          className
        )}
      >
        <div className="flex items-start justify-between gap-3 px-1 pt-1">
          <div>
            <h3 className="text-base font-semibold tracking-tight">{title}</h3>
            {description && (
              <p className="mt-1 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij okno"
            className="-mr-1.5 -mt-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-white/10 hover:text-current cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-4">{children}</div>

        {footer && (
          <div className="mt-4 flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
