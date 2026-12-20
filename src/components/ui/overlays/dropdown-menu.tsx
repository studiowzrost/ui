"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DropdownItem {
  id: string;
  label: string;
  shortcut?: string;
  destructive?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  label: ReactNode;
  items: DropdownItem[];
  variant?: "merged" | "detached";
  align?: "left" | "right";
  closedWidth?: number;
  openWidth?: number;
  className?: string;
}

export function DropdownMenu({
  label,
  items,
  variant = "merged",
  align = "left",
  closedWidth = 196,
  openWidth = 244,
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (variant === "detached") {
    return (
      <div
        ref={rootRef}
        className={cn("relative inline-block", className)}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((o) => !o)}
          style={{ minWidth: `${closedWidth}px` }}
          className="ui-elevation-xs ui-border-gradient relative z-20 inline-flex h-11 items-center justify-between gap-3 rounded-full bg-[var(--stage-card,var(--surface))] px-4 text-sm font-medium text-[var(--stage-fg,var(--foreground))] transition-[background-color,transform,scale] duration-200 hover:bg-zinc-950/4 active:scale-[0.97] dark:hover:bg-white/[0.06] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          <span className="truncate">{label}</span>
          <svg
            className={cn(
              "h-4 w-4 shrink-0 text-[var(--stage-muted,var(--foreground-muted))] transition-transform duration-300 ease-[var(--ui-ease-out-expo)]",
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

        {/* Detached floating panel — Concentric: outer 16px - 6px = 10px */}
        <div
          role="menu"
          aria-hidden={!open}
          style={{ width: `${openWidth}px` }}
          className={cn(
            "ui-elevation-lg ui-border-gradient absolute top-full z-30 mt-2 rounded-[16px] bg-[var(--stage-card,var(--surface))] p-[6px] transition-[opacity,translate,scale,filter] will-change-[translate,scale,opacity,filter]",
            align === "left"
              ? "left-0 origin-top-left"
              : "right-0 origin-top-right",
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0 duration-220 ease-[var(--ui-ease-out-expo)]"
              : "pointer-events-none -translate-y-1.5 scale-95 opacity-0 blur-[2px] duration-175 ease-[cubic-bezier(0.4,0,0.2,1)]"
          )}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              tabIndex={open ? 0 : -1}
              onClick={() => {
                item.onSelect?.();
                setOpen(false);
              }}
              className={cn(
                "flex min-h-10 w-full items-center justify-between gap-4 rounded-[10px] px-3 py-2 text-left text-xs font-medium transition-colors duration-150 cursor-pointer",
                item.destructive
                  ? "text-rose-500 hover:bg-rose-500/10"
                  : "text-[var(--stage-fg,var(--foreground))] hover:bg-zinc-950/6 dark:hover:bg-white/8"
              )}
            >
              <span className="whitespace-nowrap">{item.label}</span>
              {item.shortcut && (
                <kbd className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                  {item.shortcut}
                </kbd>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      style={{ width: `${closedWidth}px` }}
      className={cn("relative inline-block h-11", className)}
    >
      {/* Single unified morphing surface (button + menu merged as one shape) */}
      <div
        style={{
          width: `${open ? openWidth : closedWidth}px`,
        }}
        className={cn(
          "ui-border-gradient absolute top-0 z-30 flex flex-col overflow-hidden bg-[var(--stage-card,var(--surface))] transition-[width,border-radius,box-shadow] will-change-[width]",
          align === "left" ? "left-0" : "right-0",
          open
            ? "ui-elevation-lg rounded-[18px] duration-360 ease-[var(--ui-ease-out-expo)]"
            : "ui-elevation-xs rounded-[22px] duration-240 ease-[var(--ui-ease-ios-sheet)]"
        )}
      >
        {/* Top Trigger Row */}
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-full items-center justify-between gap-3 px-4 text-sm font-medium text-[var(--stage-fg,var(--foreground))] transition-colors hover:bg-zinc-950/4 dark:hover:bg-white/[0.04] cursor-pointer select-none focus-visible:outline-none"
        >
          <span className="truncate">{label}</span>
          <svg
            className={cn(
              "h-4 w-4 shrink-0 text-[var(--stage-muted,var(--foreground-muted))] transition-transform duration-320 ease-[var(--ui-ease-out-expo)]",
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

        {/* Fluidly Expanding Menu Body inside the same outer border */}
        <div
          role="menu"
          aria-hidden={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity]",
            open
              ? "grid-rows-[1fr] opacity-100 duration-360 ease-[var(--ui-ease-out-expo)]"
              : "grid-rows-[0fr] opacity-0 duration-220 ease-[var(--ui-ease-ios-sheet)]"
          )}
        >
          <div className="overflow-hidden">
            <div className="mx-3 h-px bg-[var(--stage-border,var(--border))]" />

            {/* Concentric padding: outer 18px - 6px = 12px inner items */}
            <div className="p-[6px]">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  tabIndex={open ? 0 : -1}
                  onClick={() => {
                    item.onSelect?.();
                    setOpen(false);
                  }}
                  style={{
                    transitionDelay: open ? `${35 + idx * 24}ms` : "0ms",
                  }}
                  className={cn(
                    "flex min-h-10 w-full items-center justify-between gap-4 rounded-[12px] px-3 py-2 text-left text-xs font-medium transition-[background-color,color,opacity,transform] duration-260 ease-[var(--ui-ease-out-expo)] cursor-pointer",
                    open
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-1.5 opacity-0",
                    item.destructive
                      ? "text-rose-500 hover:bg-rose-500/10"
                      : "text-[var(--stage-fg,var(--foreground))] hover:bg-zinc-950/6 dark:hover:bg-white/8"
                  )}
                >
                  <span className="whitespace-nowrap">{item.label}</span>
                  {item.shortcut && (
                    <kbd className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
