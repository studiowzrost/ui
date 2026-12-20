"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/cn";

export interface ScrollProgressBarProps {
  scrollContainerRef?: RefObject<HTMLElement | null>;
  showBadge?: boolean;
  className?: string;
}

export function ScrollProgressBar({
  scrollContainerRef,
  showBadge = true,
  className,
}: ScrollProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const el = scrollContainerRef?.current;
    const target = el ?? window;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = el ? el.scrollTop : window.scrollY;
      const maxScroll = el
        ? el.scrollHeight - el.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;

      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      // Direct GPU transform write on the bar — silky 120fps
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (showBadge) {
        setPercent(Math.round(ratio * 100));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scrollContainerRef, showBadge]);

  const circumference = 2 * Math.PI * 11;
  const dashOffset = circumference * (1 - percent / 100);

  return (
    <>
      {/* Top 2.5px GPU-composited progress line */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none sticky top-0 z-30 h-[2.5px] w-full bg-zinc-500/15",
          className
        )}
      >
        <div
          ref={barRef}
          style={{ transform: "scaleX(0)" }}
          className="h-full w-full origin-left bg-[var(--stage-fg,var(--foreground))] will-change-transform"
        />
      </div>

      {/* Optional floating circular % pill */}
      {showBadge && (
        <div className="pointer-events-none sticky bottom-3 z-30 ml-auto mr-3 flex w-fit items-center gap-2 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/90 px-2.5 py-1.5 shadow-md backdrop-blur-md">
          <svg
            className="h-6 w-6 -rotate-90"
            viewBox="0 0 28 28"
            aria-hidden="true"
          >
            <circle
              cx="14"
              cy="14"
              r="11"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="2.4"
            />
            <circle
              cx="14"
              cy="14"
              r="11"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="font-mono text-[11px] font-medium tabular-nums pr-0.5">
            {percent}%
          </span>
        </div>
      )}
    </>
  );
}
