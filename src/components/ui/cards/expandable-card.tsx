"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface ExpandableCardItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  details: string;
  metrics: { label: string; value: string }[];
  accentGradient: string;
}

export interface ExpandableCardGridProps {
  items: ExpandableCardItem[];
  className?: string;
}

export function ExpandableCardGrid({
  items,
  className,
}: ExpandableCardGridProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const originRectRef = useRef<DOMRect | null>(null);
  const cardRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const modalRef = useRef<HTMLDivElement>(null);

  const activeItem = items.find((i) => i.id === activeId) ?? null;

  const openCard = (id: string) => {
    const el = cardRefs.current.get(id);
    originRectRef.current = el ? el.getBoundingClientRect() : null;
    setClosing(false);
    setActiveId(id);
  };

  const closeCard = () => {
    const modal = modalRef.current;
    const origin = originRectRef.current;

    if (
      modal &&
      origin &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const target = modal.getBoundingClientRect();
      const dx = origin.left + origin.width / 2 - (target.left + target.width / 2);
      const dy = origin.top + origin.height / 2 - (target.top + target.height / 2);
      const sx = origin.width / target.width;
      const sy = origin.height / target.height;

      setClosing(true);
      modal.style.transition =
        "transform 300ms cubic-bezier(0.32, 0.72, 0, 1), opacity 240ms ease-out";
      modal.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      modal.style.opacity = "0";

      window.setTimeout(() => {
        setActiveId(null);
        setClosing(false);
      }, 280);
    } else {
      setActiveId(null);
    }
  };

  // Native FLIP entry: invert from clicked card rect -> play to final centered modal
  useEffect(() => {
    if (!activeId) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCard();
    };
    window.addEventListener("keydown", onKeyDown);

    const modal = modalRef.current;
    const origin = originRectRef.current;

    if (
      modal &&
      origin &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const target = modal.getBoundingClientRect();
      const dx = origin.left + origin.width / 2 - (target.left + target.width / 2);
      const dy = origin.top + origin.height / 2 - (target.top + target.height / 2);
      const sx = origin.width / target.width;
      const sy = origin.height / target.height;

      modal.style.transition = "none";
      modal.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      modal.style.opacity = "0.75";

      // Force layout flush before playing
      modal.getBoundingClientRect();

      modal.style.transition =
        "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease-out";
      modal.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
      modal.style.opacity = "1";
    }

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  return (
    <div className={cn("relative w-full max-w-xl", className)}>
      {/* Compact Grid — Concentric: outer 18px - 10px = 8px */}
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const isHidden = activeId === item.id && !closing;
          return (
            <button
              key={item.id}
              ref={(el) => {
                if (el) cardRefs.current.set(item.id, el);
                else cardRefs.current.delete(item.id);
              }}
              type="button"
              onClick={() => openCard(item.id)}
              className={cn(
                "ui-elevation-xs ui-border-gradient ui-hover-lift group flex flex-col rounded-[18px] bg-[var(--stage-card,var(--surface))] p-2.5 text-left transition-[opacity,transform,box-shadow] duration-240 cursor-pointer",
                isHidden && "opacity-0 pointer-events-none"
              )}
            >
              <div
                className={cn(
                  "flex h-24 w-full items-end rounded-[8px] p-3 text-white",
                  item.accentGradient
                )}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
                  {item.tag}
                </span>
              </div>
              <div className="px-1.5 pb-1 pt-2.5">
                <div className="text-sm font-semibold tracking-tight">
                  {item.title}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                  {item.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded FLIP Detail View */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={closeCard}
            className={cn(
              "absolute inset-0 bg-black/55 backdrop-blur-xs transition-opacity duration-300",
              closing ? "opacity-0" : "opacity-100"
            )}
          />

          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="ui-elevation-lg ui-border-gradient relative z-10 w-full max-w-md overflow-hidden rounded-[24px] bg-[var(--stage-card,var(--surface))] p-3.5 will-change-transform"
          >
            {/* Concentric: 24px - 14px = 10px */}
            <div
              className={cn(
                "relative flex h-36 flex-col justify-between rounded-[10px] p-4 text-white",
                activeItem.accentGradient
              )}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md">
                  {activeItem.tag}
                </span>
                <button
                  type="button"
                  onClick={closeCard}
                  aria-label="Zamknij szczegóły"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/50 cursor-pointer"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <h3 className="text-lg font-semibold tracking-tight">
                {activeItem.title}
              </h3>
            </div>

            <div className="p-2 pt-3.5">
              <p className="text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                {activeItem.details}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {activeItem.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] p-2.5 text-center"
                  >
                    <div className="font-mono text-sm font-semibold tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
