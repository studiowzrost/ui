"use client";

import { useId, type InputHTMLAttributes } from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface FloatingInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "placeholder"> {
  label: string;
  accent?: FormAccent;
  error?: string;
  helperText?: string;
  success?: boolean;
  shakeKey?: number;
}

export function FloatingInput({
  label,
  accent = "mono",
  error,
  helperText,
  success = false,
  shakeKey = 0,
  id,
  className,
  disabled,
  ...props
}: FloatingInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-msg`;
  const hasMessage = Boolean(error || helperText);
  const a = FORM_ACCENT[accent];

  return (
    <div className={cn("w-full max-w-sm", className)}>
      <div
        key={error ? `err-${shakeKey}` : "ok"}
        className={cn("relative", error && "ui-error-shake")}
      >
        <input
          id={inputId}
          placeholder=" "
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={hasMessage ? messageId : undefined}
          className={cn(
            "peer block min-h-[54px] w-full rounded-[14px] border bg-[var(--stage-card,var(--surface))] px-4 pb-2 pt-5 text-sm text-[var(--stage-fg,var(--foreground))] outline-none transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--ui-ease-out-expo)] disabled:cursor-not-allowed disabled:opacity-50",
            !error &&
              !success &&
              cn("border-[var(--stage-border,var(--border))]", a.focusBorder),
            error &&
              "border-rose-500/80 focus:border-rose-500 focus:ring-3 focus:ring-rose-500/15",
            success &&
              !error &&
              "border-emerald-500/70 focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15"
          )}
          {...props}
        />

        <label
          htmlFor={inputId}
          className={cn(
            "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-sm text-[var(--stage-muted,var(--foreground-muted))] transition-[transform,top,color,font-size] duration-200 ease-[var(--ui-ease-out-expo)]",
            "peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:font-medium",
            "peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium",
            error
              ? "text-rose-500 peer-focus:text-rose-500"
              : success
                ? "peer-focus:text-emerald-500"
                : a.focusLabel
          )}
        >
          {label}
        </label>

        {success && !error && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4L19 7" className="ui-check-path" />
            </svg>
          </span>
        )}
      </div>

      <div
        id={messageId}
        role={error ? "alert" : undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ui-ease-out-expo)]",
          hasMessage ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p
            className={cn(
              "px-1 pt-1.5 text-xs leading-relaxed",
              error
                ? "text-rose-500"
                : "text-[var(--stage-muted,var(--foreground-muted))]"
            )}
          >
            {error || helperText}
          </p>
        </div>
      </div>
    </div>
  );
}
