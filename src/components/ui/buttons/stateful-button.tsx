"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonState = "idle" | "loading" | "success" | "error";

export interface StatefulButtonProps {
  state: ButtonState;
  onClick?: () => void;
  idleLabel?: ReactNode;
  loadingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  className?: string;
}

export function StatefulButton({
  state,
  onClick,
  idleLabel = "Zapisz zmiany",
  loadingLabel = "Zapisywanie...",
  successLabel = "Zapisano",
  errorLabel = "Błąd zapisu",
  className,
}: StatefulButtonProps) {
  const isDisabled = state === "loading";

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-11 min-w-[164px] items-center justify-center overflow-hidden rounded-full px-5 text-sm font-medium transition-[background-color,color,transform,scale] duration-220 ease-[var(--ui-ease-out-expo)] active:scale-[0.97] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-wait disabled:active:scale-100",
        state === "idle" &&
          "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200",
        state === "loading" &&
          "bg-zinc-800 text-zinc-200 dark:bg-zinc-200 dark:text-zinc-900",
        state === "success" && "ui-confirm-pulse bg-emerald-600 text-white",
        state === "error" && "ui-error-shake bg-rose-600 text-white",
        className
      )}
    >
      <span
        key={state}
        className="ui-state-enter inline-flex items-center gap-2 whitespace-nowrap"
      >
        {state === "idle" && idleLabel}

        {state === "loading" && (
          <>
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="2.5"
              />
              <path
                d="M21 12a9 9 0 0 0-9-9"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            {loadingLabel}
          </>
        )}

        {state === "success" && (
          <>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 13l4 4L19 7" className="ui-check-path" />
            </svg>
            {successLabel}
          </>
        )}

        {state === "error" && (
          <>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            {errorLabel}
          </>
        )}
      </span>
    </button>
  );
}
