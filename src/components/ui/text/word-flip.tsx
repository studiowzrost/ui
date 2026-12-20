"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface WordFlipProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export function WordFlip({
  words,
  intervalMs = 2400,
  className,
}: WordFlipProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const measureRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const el = measureRefs.current[index];
    if (el) {
      setWidth(el.offsetWidth);
    }
  }, [index, words]);

  useEffect(() => {
    if (paused || words.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, intervalMs, words.length]);

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ width: width ? `${width}px` : undefined }}
      className={cn(
        "relative inline-grid align-bottom overflow-hidden transition-[width] duration-420 ease-[var(--ui-ease-out-expo)]",
        className
      )}
    >
      {words.map((word, i) => {
        const isCurrent = i === index;
        const isPrev = i === (index - 1 + words.length) % words.length;

        return (
          <span
            key={word}
            ref={(el) => {
              measureRefs.current[i] = el;
            }}
            aria-hidden={!isCurrent}
            className={cn(
              "col-start-1 row-start-1 whitespace-nowrap transition-[opacity,translate,filter] duration-460 ease-[var(--ui-ease-out-expo)] will-change-[translate,opacity,filter]",
              isCurrent && "translate-y-0 opacity-100 blur-0",
              !isCurrent &&
                isPrev &&
                "-translate-y-[85%] opacity-0 blur-[4px]",
              !isCurrent &&
                !isPrev &&
                "translate-y-[85%] opacity-0 blur-[4px] duration-0"
            )}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
