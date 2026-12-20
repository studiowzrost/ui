"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MegaMenuSection {
  id: string;
  label: string;
  width: number;
  content: ReactNode;
}

export interface MegaMenuProps {
  sections: MegaMenuSection[];
  variant?: "merged" | "detached";
  closedWidth?: number;
  className?: string;
}

export function MegaMenu({
  sections,
  variant = "merged",
  closedWidth = 324,
  className,
}: MegaMenuProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [lastId, setLastId] = useState<string>(sections[0]?.id ?? "");
  const [direction, setDirection] = useState<1 | -1>(1);
  const closeTimerRef = useRef<number | null>(null);
  const prevIndexRef = useRef<number>(-1);

  const isOpen = activeId !== null;
  const displaySection =
    sections.find((s) => s.id === (activeId ?? lastId)) ?? sections[0];

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveId(null);
      prevIndexRef.current = -1;
    }, 150);
  };

  const openSection = (id: string, idx: number) => {
    cancelClose();
    if (prevIndexRef.current !== -1 && prevIndexRef.current !== idx) {
      setDirection(idx > prevIndexRef.current ? 1 : -1);
    }
    prevIndexRef.current = idx;
    setLastId(id);
    setActiveId(id);
  };

  useEffect(() => cancelClose, []);

  const navButtons = (
    <div className="flex items-center justify-center gap-1 p-1.5">
      {sections.map((section, idx) => {
        const active = section.id === activeId;
        return (
          <button
            key={section.id}
            type="button"
            aria-expanded={active}
            onMouseEnter={() => openSection(section.id, idx)}
            onClick={() =>
              active ? setActiveId(null) : openSection(section.id, idx)
            }
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-200 cursor-pointer",
              active
                ? "bg-zinc-950/8 text-[var(--stage-fg,var(--foreground))] dark:bg-white/12"
                : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-[var(--stage-fg,var(--foreground))]"
            )}
          >
            <span>{section.label}</span>
            <svg
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ui-ease-out-expo)]",
                active && "rotate-180"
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
        );
      })}
    </div>
  );

  if (variant === "merged") {
    const targetWidth = isOpen
      ? Math.max(closedWidth, displaySection?.width ?? closedWidth)
      : closedWidth;

    return (
      <div
        onMouseLeave={scheduleClose}
        style={{ width: `${closedWidth}px` }}
        className={cn("relative inline-flex h-12 justify-center", className)}
      >
        {/* Single unified surface — exact same fluid morphing pattern as DropdownMenu merged */}
        <nav
          aria-label="Mega Menu"
          onMouseEnter={cancelClose}
          style={{ width: `${targetWidth}px` }}
          className={cn(
            "ui-border-gradient absolute top-0 left-1/2 z-30 flex -translate-x-1/2 flex-col overflow-hidden bg-[var(--stage-card,var(--surface))] transition-[width,border-radius,box-shadow] will-change-[width]",
            isOpen
              ? "ui-elevation-lg rounded-[20px] duration-360 ease-[var(--ui-ease-out-expo)]"
              : "ui-elevation-xs rounded-[24px] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)]"
          )}
        >
          {navButtons}

          {/* Smooth CSS Grid row unfold — content stays mounted while tucking back in */}
          <div
            aria-hidden={!isOpen}
            className={cn(
              "grid transition-[grid-template-rows,opacity]",
              isOpen
                ? "grid-rows-[1fr] opacity-100 duration-360 ease-[var(--ui-ease-out-expo)]"
                : "grid-rows-[0fr] opacity-0 duration-260 ease-[cubic-bezier(0.4,0,0.2,1)]"
            )}
          >
            <div className="overflow-hidden">
              <div className="mx-3 h-px bg-[var(--stage-border,var(--border))]" />
              {displaySection && (
                <div
                  key={displaySection.id}
                  style={
                    {
                      "--ui-x": `${direction * 18}px`,
                      "--ui-y": "0px",
                      "--ui-blur": "2px",
                      "--ui-duration": "260ms",
                    } as CSSProperties
                  }
                  className="ui-fade-in p-3"
                >
                  {displaySection.content}
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div
      onMouseLeave={scheduleClose}
      className={cn("relative inline-flex flex-col items-center", className)}
    >
      {/* Detached Top Bar */}
      <nav
        aria-label="Mega Menu"
        className="ui-elevation-xs ui-border-gradient inline-flex items-center rounded-full bg-[var(--stage-card,var(--surface))]"
      >
        {navButtons}
      </nav>

      {/* Detached Floating Panel */}
      <div onMouseEnter={cancelClose} className="absolute top-full z-30 pt-2">
        <div
          style={{
            width: `${displaySection?.width ?? 360}px`,
          }}
          className={cn(
            "ui-elevation-lg ui-border-gradient relative overflow-hidden rounded-[20px] bg-[var(--stage-card,var(--surface))] transition-[width,opacity,translate,scale,filter] will-change-[width,translate,scale,opacity]",
            isOpen
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0 duration-360 ease-[var(--ui-ease-out-expo)]"
              : "pointer-events-none -translate-y-2 scale-[0.96] opacity-0 blur-[2px] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)]"
          )}
        >
          {displaySection && (
            <div
              key={displaySection.id}
              style={
                {
                  "--ui-x": `${direction * 18}px`,
                  "--ui-y": "0px",
                  "--ui-blur": "2px",
                  "--ui-duration": "260ms",
                } as CSSProperties
              }
              className="ui-fade-in p-3"
            >
              {displaySection.content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
