"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface StackCardItem {
  id: string;
  step: string;
  title: string;
  description: string;
  accent: string;
}

export interface StickyStackCardsProps {
  items: StackCardItem[];
  className?: string;
}

export function StickyStackCards({ items, className }: StickyStackCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const containerTop = container.getBoundingClientRect().top;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const nextCard = cardRefs.current[i + 1];
        if (!nextCard) {
          card.style.transform = "scale(1)";
          card.style.filter = "brightness(1)";
          return;
        }

        const cardRect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const stickyTop = containerTop + 16 + i * 12;

        // Distance remaining until nextCard overlaps current card
        const overlapStart = stickyTop + cardRect.height;
        const progress = Math.min(
          1,
          Math.max(0, (overlapStart - nextRect.top) / cardRect.height)
        );

        const scale = 1 - progress * 0.06;
        const brightness = 1 - progress * 0.16;

        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items.length]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-[340px] w-full max-w-lg overflow-y-auto rounded-[22px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-bg,var(--background))] px-4 pb-20 pt-4",
        className
      )}
    >
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{
              top: `${12 + idx * 12}px`,
            }}
            className="ui-elevation-md ui-border-gradient sticky origin-top rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3 will-change-[transform,filter]"
          >
            {/* Concentric: 20px - 12px = 8px */}
            <div className="rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/75 p-4">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                    item.accent
                  )}
                >
                  {item.step}
                </span>
                <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                  {idx + 1} / {items.length}
                </span>
              </div>
              <h4 className="mt-3 text-base font-semibold tracking-tight">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
