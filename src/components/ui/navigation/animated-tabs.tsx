"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: string;
  badge?: string;
  content?: ReactNode;
}

export interface AnimatedTabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: "pill" | "underline";
  className?: string;
}

export function AnimatedTabs({
  tabs,
  value,
  onChange,
  variant = "pill",
  className,
}: AnimatedTabsProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const activeEl = tabRefs.current.get(value);
    const listEl = listRef.current;
    if (!activeEl || !listEl) return;

    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [value]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measure, tabs]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.id === value);
    if (idx === -1) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = tabs[(idx + 1) % tabs.length];
      onChange(next.id);
      tabRefs.current.get(next.id)?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
      onChange(prev.id);
      tabRefs.current.get(prev.id)?.focus();
    }
  };

  const activeTab = tabs.find((t) => t.id === value);

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={listRef}
        role="tablist"
        onKeyDown={handleKeyDown}
        className={cn(
          "relative inline-flex items-center select-none",
          variant === "pill" &&
            "rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] p-1",
          variant === "underline" &&
            "gap-1 border-b border-[var(--stage-border,var(--border))]"
        )}
      >
        {/* Sliding Indicator — pure GPU transform + width on snappy spring */}
        {indicator.ready && (
          <span
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
            className={cn(
              "pointer-events-none absolute left-0 transition-[transform,width] duration-340 ease-[var(--ui-ease-spring-snappy)] will-change-transform",
              variant === "pill" &&
                "inset-y-1 rounded-full bg-[var(--stage-card,var(--surface))] shadow-xs ring-1 ring-[var(--stage-border,var(--border))]",
              variant === "underline" &&
                "-bottom-px h-0.5 rounded-full bg-[var(--stage-fg,var(--foreground))]"
            )}
          />
        )}

        {tabs.map((tab) => {
          const active = tab.id === value;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) tabRefs.current.set(tab.id, el);
                else tabRefs.current.delete(tab.id);
              }}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative z-10 inline-flex min-h-9 items-center gap-1.5 px-3.5 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                variant === "pill" ? "rounded-full" : "pb-2.5 pt-2 rounded-t-lg",
                active
                  ? "text-[var(--stage-fg,var(--foreground))]"
                  : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-[var(--stage-fg,var(--foreground))]"
              )}
            >
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="rounded-full bg-zinc-500/15 px-1.5 py-0.5 font-mono text-[10px] tabular-nums">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeTab?.content && (
        <div
          key={activeTab.id}
          role="tabpanel"
          className="ui-state-enter mt-4"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
