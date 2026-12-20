"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export type OtpStatus = "idle" | "success" | "error";

export interface OtpInputProps {
  length?: number;
  groupAfter?: number;
  value: string;
  onChange: (value: string) => void;
  status?: OtpStatus;
  successLabel?: string;
  showClear?: boolean;
  shakeKey?: number;
  accent?: FormAccent;
  className?: string;
}

export function OtpInput({
  length = 6,
  groupAfter = 3,
  value,
  onChange,
  status = "idle",
  successLabel = "Kod zweryfikowany",
  showClear = true,
  shakeKey = 0,
  accent = "mono",
  className,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [settledSuccess, setSettledSuccess] = useState(false);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");
  const a = FORM_ACCENT[accent];

  // Stage 1: emerald wave across the 6 cells -> Stage 2: morph into unified verified pill
  useEffect(() => {
    if (status !== "success") {
      setSettledSuccess(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSettledSuccess(true);
    }, 340);
    return () => window.clearTimeout(timer);
  }, [status]);

  const focusIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(length - 1, idx));
    inputsRef.current[clamped]?.focus();
    inputsRef.current[clamped]?.select();
  };

  const setDigit = (idx: number, char: string) => {
    const clean = char.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = clean;
    onChange(next.join(""));
    if (clean && idx < length - 1) {
      focusIndex(idx + 1);
    }
  };

  const handleKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[idx]) {
        const next = [...digits];
        next[idx] = "";
        onChange(next.join(""));
      } else if (idx > 0) {
        focusIndex(idx - 1);
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      focusIndex(idx - 1);
      e.preventDefault();
    } else if (e.key === "ArrowRight" && idx < length - 1) {
      focusIndex(idx + 1);
      e.preventDefault();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    focusIndex(Math.min(pasted.length, length - 1));
  };

  const handleClear = () => {
    onChange("");
    window.requestAnimationFrame(() => focusIndex(0));
  };

  const hasValue = value.length > 0;

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      {/* Stage 1: Digit Boxes + Inline Clear Button */}
      <div
        key={status === "error" ? `otp-err-${shakeKey}` : "otp-ok"}
        className={cn(
          "flex items-center gap-2 sm:gap-2.5 transition-[opacity,translate,scale,filter] duration-420 ease-[var(--ui-ease-out-expo)] will-change-[scale,opacity,filter]",
          status === "error" && "ui-error-shake",
          settledSuccess
            ? "pointer-events-none scale-[0.92] opacity-0 blur-[4px]"
            : "scale-100 opacity-100 blur-0"
        )}
      >
        {digits.map((digit, idx) => {
          const filled = Boolean(digit);
          const isSuccess = status === "success";
          const isError = status === "error";

          return (
            <Fragment key={idx}>
              {groupAfter > 0 && idx === groupAfter && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-0.5 h-0.5 w-2.5 rounded-full transition-colors duration-300",
                    isSuccess
                      ? "bg-emerald-500/60"
                      : "bg-[var(--stage-border,var(--border))]"
                  )}
                />
              )}
              <input
                ref={(el) => {
                  inputsRef.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={idx === 0 ? "one-time-code" : "off"}
                maxLength={1}
                aria-label={`Cyfra ${idx + 1} z ${length}`}
                value={digit}
                disabled={isSuccess}
                onChange={(e) => setDigit(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.currentTarget.select()}
                style={
                  {
                    "--otp-delay": `${idx * 42}ms`,
                    transitionDelay: isSuccess ? `${idx * 38}ms` : "0ms",
                  } as CSSProperties
                }
                className={cn(
                  "h-13 w-11 sm:h-14 sm:w-12 rounded-[12px] border bg-[var(--stage-card,var(--surface))] text-center font-mono text-lg font-semibold tabular-nums text-[var(--stage-fg,var(--foreground))] outline-none transition-[border-color,background-color,box-shadow,transform,color] duration-260 ease-[var(--ui-ease-out-expo)]",
                  isError &&
                    "border-rose-500/80 bg-rose-500/6 text-rose-500 focus:border-rose-500 focus:ring-3 focus:ring-rose-500/15",
                  isSuccess &&
                    "ui-otp-wave border-emerald-500/80 bg-emerald-500/10 text-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.14)]",
                  !isError &&
                    !isSuccess &&
                    cn(
                      filled
                        ? a.border
                        : "border-[var(--stage-border,var(--border))]",
                      a.focusBorder,
                      filled && "scale-[1.03]"
                    )
                )}
              />
            </Fragment>
          );
        })}

        {showClear && (
          <button
            type="button"
            onClick={handleClear}
            disabled={!hasValue || status === "success"}
            aria-label="Wyczyść kod"
            title="Wyczyść kod"
            className={cn(
              "relative ml-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] text-[var(--stage-muted,var(--foreground-muted))] transition-[opacity,transform,color,background-color,border-color] duration-220 ease-[var(--ui-ease-out-expo)] before:absolute before:-inset-1 before:content-[''] hover:border-zinc-400/60 hover:text-[var(--stage-fg,var(--foreground))] active:scale-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
              hasValue && status !== "success"
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-75 opacity-0"
            )}
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Stage 2: Smooth Verified Pill morphing cleanly into the exact same slot */}
      <div
        role="status"
        aria-live="polite"
        aria-hidden={!settledSuccess}
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-[opacity,translate,scale,filter] duration-480 ease-[var(--ui-ease-out-expo)] will-change-[scale,opacity,filter]",
          settledSuccess
            ? "pointer-events-auto scale-100 opacity-100 blur-0"
            : "pointer-events-none scale-[0.9] opacity-0 blur-[6px]"
        )}
      >
        <div className="relative flex h-14 items-center gap-3 overflow-hidden rounded-full border border-emerald-500/35 bg-emerald-500/10 pl-5 pr-3 shadow-[0_8px_30px_-10px_rgba(16,185,129,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md">
          {/* Single subtle sheen sweep */}
          {settledSuccess && (
            <span
              aria-hidden="true"
              className="ui-sheen-once pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent"
            />
          )}

          {/* Animated SVG Ring + Checkmark */}
          <svg
            className="relative z-10 h-6 w-6 shrink-0 text-emerald-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              className={settledSuccess ? "ui-ring-path" : ""}
            />
            <path
              d="M8 12.5l2.7 2.7L16.5 9.5"
              className={settledSuccess ? "ui-check-path" : ""}
              style={{ animationDelay: "260ms" }}
            />
          </svg>

          <span className="relative z-10 pr-1 text-sm font-medium tracking-tight text-emerald-600 dark:text-emerald-300">
            {successLabel}
          </span>

          {showClear && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Wpisz ponownie"
              title="Wpisz ponownie"
              className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full text-emerald-600/75 transition-colors hover:bg-emerald-500/15 hover:text-emerald-500 active:scale-90 dark:text-emerald-300/80 cursor-pointer"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
