"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface ScrollTextHighlightProps {
  text: string;
  className?: string;
}

export function ScrollTextHighlight({
  text,
  className,
}: ScrollTextHighlightProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const words = text.split(" ");

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(1, container.scrollHeight - container.clientHeight);
      const progress = Math.min(1, Math.max(0, container.scrollTop / maxScroll));
      const total = wordRefs.current.length;

      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        const start = idx / total;
        const end = Math.min(1, (idx + 3) / total);
        const local = Math.min(1, Math.max(0, (progress - start) / Math.max(0.01, end - start)));
        el.style.opacity = String((0.18 + local * 0.82).toFixed(3));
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
  }, [words.length]);

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative h-[300px] w-full max-w-xl overflow-y-auto rounded-[20px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]",
        className
      )}
    >
      {/* Tall scroll runway so the sticky text illuminates smoothly word by word */}
      <div className="relative h-[780px] p-6">
        <div className="sticky top-10">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
            Przewiń w dół, aby czytać ↓
          </div>
          <p className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                style={{ opacity: 0.18 }}
                className="mr-[0.28em] inline-block will-change-[opacity]"
              >
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
