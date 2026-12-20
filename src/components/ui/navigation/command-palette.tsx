"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/cn";

export interface CommandItem {
  id: string;
  label: string;
  section: string;
  shortcut?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  placeholder?: string;
  contained?: boolean;
}

export function CommandPalette({
  open,
  onClose,
  items,
  placeholder = "Wpisz komendę lub szukaj...",
  contained = false,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.section.toLowerCase().includes(q)
    );
  }, [items, query]);

  const sections = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.section) ?? [];
      list.push(item);
      map.set(item.section, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect?.();
      onClose();
      setQuery("");
    }
  };

  let flatCursor = -1;

  return (
    <div
      aria-hidden={!open}
      className={cn(
        contained ? "absolute inset-0" : "fixed inset-0",
        "z-40 flex items-start justify-center p-4 pt-12 sm:pt-16",
        open
          ? "pointer-events-auto visible transition-none"
          : "pointer-events-none invisible transition-[visibility] delay-240 duration-0"
      )}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-black/50 backdrop-blur-[4px] transition-opacity",
          open
            ? "opacity-100 duration-320 ease-[var(--ui-ease-out-expo)]"
            : "opacity-0 duration-220 ease-[cubic-bezier(0.4,0,0.2,1)]"
        )}
      />

      {/* Palette Card — Concentric: outer 20px, inner p-[8px] -> items 12px */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Paleta komend"
        className={cn(
          "ui-elevation-lg ui-border-gradient relative z-10 w-full max-w-md overflow-hidden rounded-[20px] bg-[var(--stage-card,var(--surface))] transition-[opacity,translate,scale,filter] will-change-[translate,scale,opacity,filter]",
          open
            ? "translate-y-0 scale-100 opacity-100 blur-0 duration-340 ease-[var(--ui-ease-out-expo)]"
            : "-translate-y-2 scale-[0.95] opacity-0 blur-[3px] duration-220 ease-[cubic-bezier(0.4,0,0.2,1)]"
        )}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--stage-border,var(--border))] px-4">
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="h-12 w-full bg-transparent text-sm text-[var(--stage-fg,var(--foreground))] placeholder:text-[var(--stage-muted,var(--foreground-muted))] focus:outline-none"
          />
          <kbd className="rounded-md border border-[var(--stage-border,var(--border))] px-1.5 py-0.5 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
            ESC
          </kbd>
        </div>

        <div className="max-h-64 overflow-y-auto p-2">
          {sections.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--stage-muted,var(--foreground-muted))]">
              Brak komend dla „{query}”
            </div>
          ) : (
            sections.map(([section, sectionItems]) => (
              <div key={section} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  {section}
                </div>
                {sectionItems.map((item) => {
                  flatCursor += 1;
                  const idx = flatCursor;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.onSelect?.();
                        onClose();
                        setQuery("");
                      }}
                      className={cn(
                        "flex min-h-10 w-full items-center justify-between gap-3 rounded-[12px] px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-zinc-950/8 text-[var(--stage-fg,var(--foreground))] dark:bg-white/10"
                          : "text-[var(--stage-muted,var(--foreground-muted))]"
                      )}
                    >
                      <span>{item.label}</span>
                      {item.shortcut && (
                        <kbd className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                          {item.shortcut}
                        </kbd>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
