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

export interface SearchSuggestion {
  id: string;
  label: string;
  category?: string;
}

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  suggestions: SearchSuggestion[];
  onSelect?: (item: SearchSuggestion) => void;
  placeholder?: string;
  expandable?: boolean;
  accent?: FormAccent;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  suggestions,
  onSelect,
  placeholder = "Szukaj komponentów, sekcji...",
  expandable = true,
  accent = "mono",
  className,
}: SearchInputProps) {
  const [focused, setFocused] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const a = FORM_ACCENT[accent];

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return suggestions.slice(0, 5);
    return suggestions
      .filter(
        (s) =>
          s.label.toLowerCase().includes(q) ||
          s.category?.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [suggestions, value]);

  const showList = focused && filtered.length > 0;
  const expanded = !expandable || focused || value.length > 0;

  useEffect(() => {
    setHighlighted(0);
  }, [value, focused]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const selectSuggestion = (item: SearchSuggestion) => {
    onChange(item.label);
    onSelect?.(item);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setFocused(false);
      inputRef.current?.blur();
    }, 110);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setFocused(false);
      inputRef.current?.blur();
    } else if (e.key === "ArrowDown" && showList) {
      e.preventDefault();
      setHighlighted((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp" && showList) {
      e.preventDefault();
      setHighlighted((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && showList && filtered[highlighted]) {
      e.preventDefault();
      selectSuggestion(filtered[highlighted]);
    }
  };

  const renderHighlightedText = (text: string) => {
    const q = value.trim();
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="rounded bg-zinc-950/12 px-0.5 text-current dark:bg-white/18">
          {text.slice(idx, idx + q.length)}
        </mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div
      ref={rootRef}
      style={{
        maxWidth: expanded ? "384px" : "232px",
      }}
      className={cn(
        "relative w-full transition-[max-width] duration-380 ease-[var(--ui-ease-out-expo)]",
        className
      )}
    >
      <div
        className={cn(
          "relative flex h-11 items-center rounded-full border bg-[var(--stage-card,var(--surface))] px-3.5 transition-[border-color,box-shadow] duration-220",
          focused
            ? cn(a.border, a.focusBorder)
            : "border-[var(--stage-border,var(--border))]"
        )}
      >
        <svg
          className="h-4 w-4 shrink-0 text-[var(--stage-muted,var(--foreground-muted))]"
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
          ref={inputRef}
          type="text"
          value={value}
          onFocus={() => setFocused(true)}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="h-full w-full bg-transparent px-2.5 text-sm text-[var(--stage-fg,var(--foreground))] placeholder:text-[var(--stage-muted,var(--foreground-muted))] focus:outline-none"
        />

        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          aria-label="Wyczyść wyszukiwanie"
          className={cn(
            "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-950/8 text-[var(--stage-muted,var(--foreground-muted))] transition-[opacity,transform,color] duration-200 hover:text-[var(--stage-fg,var(--foreground))] active:scale-90 dark:bg-white/10 cursor-pointer",
            value.length > 0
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
      </div>

      {/* Suggestions Tray — Concentric: 16px - 6px = 10px */}
      <div
        aria-hidden={!showList}
        className={cn(
          "ui-elevation-lg ui-border-gradient absolute left-0 right-0 top-full z-30 mt-1.5 origin-top rounded-[16px] bg-[var(--stage-card,var(--surface))] p-[6px] transition-[opacity,translate,scale,filter] will-change-[translate,scale,opacity,filter]",
          showList
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0 duration-360 ease-[var(--ui-ease-out-expo)]"
            : "pointer-events-none -translate-y-2 scale-[0.96] opacity-0 blur-[2px] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)]"
        )}
      >
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setHighlighted(idx)}
            onClick={() => selectSuggestion(item)}
            className={cn(
              "flex min-h-10 w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-left text-xs transition-colors duration-150 cursor-pointer",
              idx === highlighted && "bg-zinc-950/6 dark:bg-white/8"
            )}
          >
            <span className="truncate font-medium">
              {renderHighlightedText(item.label)}
            </span>
            {item.category && (
              <span className="shrink-0 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                {item.category}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
