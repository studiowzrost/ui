"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#%";

export interface TextScrambleProps {
  text: string;
  chars?: string;
  speedMs?: number;
  className?: string;
}

export function TextScramble({
  text,
  chars = DEFAULT_CHARS,
  speedMs = 28,
  className,
}: TextScrambleProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);

  const runScramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const totalDuration = Math.max(260, text.length * speedMs);

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / totalDuration);
      const revealedCount = Math.floor(progress * text.length);

      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " ") {
          out += " ";
        } else if (i < revealedCount) {
          out += ch;
        } else {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
      }

      if (spanRef.current) {
        spanRef.current.textContent = out;
      }

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        if (spanRef.current) spanRef.current.textContent = text;
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (spanRef.current) spanRef.current.textContent = text;
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [text]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={runScramble}
      onFocus={runScramble}
      tabIndex={0}
      className={cn(
        "inline-block font-mono tracking-tight cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
        className
      )}
    >
      {text}
    </span>
  );
}
