"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface ComboboxOption {
  value: string;
  label: string;
  meta?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  accent?: FormAccent;
  className?: string;
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder = "Wybierz opcję...",
  searchPlaceholder = "Szukaj...",
  emptyLabel = "Brak dopasowań",
  accent = "mono",
  className,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const clearQueryTimerRef = useRef<number | null>(null);
  const a = FORM_ACCENT[accent];

  const selected = useMemo(
    () => options.find((o) => o.value === value),
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.meta?.toLowerCase().includes(q)
    );
  }, [options, query]);

  const clearTimers = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (clearQueryTimerRef.current !== null) {
      window.clearTimeout(clearQueryTimerRef.current);
      clearQueryTimerRef.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  const closeSmoothly = (delayMs = 0) => {
    clearTimers();
    const runClose = () => {
      setOpen(false);
      // Clear filter only after close transition finishes so list height never jumps mid-close
      clearQueryTimerRef.current = window.setTimeout(() => {
        setQuery("");
      }, 320);
    };

    if (delayMs > 0) {
      closeTimerRef.current = window.setTimeout(runClose, delayMs);
    } else {
      runClose();
    }
  };

  const selectOption = (nextValue: string) => {
    onChange(nextValue);
    // Brief 130ms beat so the user sees the checkmark draw & highlight before closing smoothly
    closeSmoothly(130);
  };

  useEffect(() => {
    setHighlighted(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => searchRef.current?.focus(), 60);

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        closeSmoothly(0);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      closeSmoothly(0);
      return;
    }
    if (!open) {
      if (e.key === "Enter" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        clearTimers();
        setOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[highlighted]) {
      e.preventDefault();
      selectOption(filtered[highlighted].value);
    }
  };

  return (
    <div
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className={cn("relative w-full max-w-xs", className)}
    >
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          if (open) {
            closeSmoothly(0);
          } else {
            clearTimers();
            setOpen(true);
          }
        }}
        className={cn(
          "flex h-11 w-full items-center justify-between gap-2 overflow-hidden rounded-[14px] border bg-[var(--stage-card,var(--surface))] px-3.5 text-sm transition-[border-color,box-shadow,transform] duration-220 ease-[var(--ui-ease-out-expo)] active:scale-[0.985] cursor-pointer select-none focus-visible:outline-none",
          open
            ? cn(a.border, a.focusBorder)
            : cn("border-[var(--stage-border,var(--border))]", a.focusBorder)
        )}
      >
        <span
          key={selected?.value ?? "placeholder"}
          className={cn(
            "ui-state-enter truncate",
            selected
              ? "font-medium text-[var(--stage-fg,var(--foreground))]"
              : "text-[var(--stage-muted,var(--foreground-muted))]"
          )}
        >
          {selected ? selected.label : placeholder}
        </span>

        <svg
          className={cn(
            "h-4 w-4 shrink-0 text-[var(--stage-muted,var(--foreground-muted))] transition-transform duration-360 ease-[var(--ui-ease-out-expo)]",
            open && "rotate-180"
          )}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown listbox — Concentric: outer 16px - 6px = 10px */}
      <div
        role="listbox"
        aria-hidden={!open}
        className={cn(
          "ui-elevation-lg ui-border-gradient absolute left-0 right-0 top-full z-30 mt-1.5 origin-top rounded-[16px] bg-[var(--stage-card,var(--surface))] p-[6px] transition-[opacity,translate,scale,filter] will-change-[translate,scale,opacity,filter]",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0 duration-360 ease-[var(--ui-ease-out-expo)]"
            : "pointer-events-none -translate-y-2 scale-[0.96] opacity-0 blur-[2px] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)]"
        )}
      >
        <div className="mb-1.5 flex items-center gap-2 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] px-2.5">
          <svg
            className="h-3.5 w-3.5 shrink-0 text-[var(--stage-muted,var(--foreground-muted))]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 w-full bg-transparent text-xs text-[var(--stage-fg,var(--foreground))] placeholder:text-[var(--stage-muted,var(--foreground-muted))] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Wyczyść filtr"
              className="text-[var(--stage-muted,var(--foreground-muted))] hover:text-current cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        <div className="max-h-52 overflow-y-auto space-y-0.5">
          {filtered.length === 0 ? (
            <div className="px-3 py-5 text-center text-xs text-[var(--stage-muted,var(--foreground-muted))]">
              {emptyLabel}
            </div>
          ) : (
            filtered.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlighted;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlighted(idx)}
                  onClick={() => selectOption(opt.value)}
                  className={cn(
                    "flex min-h-10 w-full items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-left text-xs transition-[background-color,color] duration-150 cursor-pointer",
                    isHighlighted && "bg-zinc-950/6 dark:bg-white/8",
                    isSelected && cn("font-medium", a.softBg)
                  )}
                >
                  <span className="min-w-0 truncate">
                    {opt.label}
                    {opt.meta && (
                      <span className="ml-2 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                        {opt.meta}
                      </span>
                    )}
                  </span>

                  {isSelected && (
                    <svg
                      className="h-3.5 w-3.5 shrink-0"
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
                        className="ui-check-path"
                        style={{ animationDuration: "140ms", animationDelay: "0ms" }}
                      />
                    </svg>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
