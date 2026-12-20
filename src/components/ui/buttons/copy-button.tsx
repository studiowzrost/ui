"use client";

import { useState, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface CopyButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onCopy"> {
  value: string;
  label?: string;
  copiedLabel?: string;
  variant?: "pill" | "icon";
  showBubble?: boolean;
}

export function CopyButton({
  value,
  label = "Kopiuj link",
  copiedLabel = "Skopiowano!",
  variant = "pill",
  showBubble = true,
  className,
  onClick,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback if clipboard API is unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
    onClick?.(e);
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Floating confirmation bubble */}
      {showBubble && (
        <span
          role="status"
          aria-live="polite"
          className={cn(
            "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 origin-bottom whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white shadow-md transition-[opacity,translate,scale] ease-[var(--ui-ease-out-expo)] dark:bg-white dark:text-zinc-950",
            copied
              ? "translate-y-0 scale-100 opacity-100 duration-200"
              : "translate-y-1.5 scale-95 opacity-0 duration-160"
          )}
        >
          {copiedLabel}
        </span>
      )}

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? copiedLabel : label}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 border border-zinc-950/12 bg-white text-sm font-medium text-zinc-900 shadow-xs transition-[background-color,border-color,color,transform,scale] duration-200 ease-[var(--ui-ease-out-expo)] hover:bg-zinc-50 active:scale-[0.97] dark:border-white/12 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500",
          variant === "pill" && "min-h-11 rounded-full px-4",
          variant === "icon" && "h-11 w-11 rounded-xl",
          copied &&
            "ui-confirm-pulse border-emerald-500/40 text-emerald-600 dark:border-emerald-400/40 dark:text-emerald-400",
          className
        )}
        {...props}
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          {/* Copy icon — crossfade with blur (Rule #18) */}
          <svg
            className={cn(
              "absolute h-4 w-4 transition-[opacity,scale,filter] duration-200 ease-[var(--ui-ease-out-expo)]",
              copied ? "scale-75 opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
            )}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>

          {/* Animated Check icon — crossfade with blur (Rule #18) */}
          <svg
            className={cn(
              "absolute h-4 w-4 transition-[opacity,scale,filter] duration-200 ease-[var(--ui-ease-out-expo)]",
              copied ? "scale-100 opacity-100 blur-0" : "scale-75 opacity-0 blur-[4px]"
            )}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M5 13l4 4L19 7"
              className={copied ? "ui-check-path" : ""}
            />
          </svg>
        </span>

        {variant === "pill" && (
          <span className="inline-grid place-items-center overflow-hidden">
            <span
              aria-hidden={copied}
              className={cn(
                "col-start-1 row-start-1 transition-[opacity,transform] duration-200 ease-[var(--ui-ease-out-expo)]",
                copied
                  ? "-translate-y-2 opacity-0"
                  : "translate-y-0 opacity-100"
              )}
            >
              {label}
            </span>
            <span
              aria-hidden={!copied}
              className={cn(
                "col-start-1 row-start-1 transition-[opacity,transform] duration-200 ease-[var(--ui-ease-out-expo)]",
                copied
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              )}
            >
              {copiedLabel}
            </span>
          </span>
        )}
      </button>
    </div>
  );
}
