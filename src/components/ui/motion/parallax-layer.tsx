"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/cn";

export interface ParallaxLayerProps {
  children: ReactNode;
  /** Positive moves down as you scroll, negative moves up */
  speed?: number;
  /** Optional subtle rotation in degrees across scroll range */
  rotate?: number;
  /** Optional scale delta across scroll range (e.g. 0.1 -> 0.95 to 1.05) */
  scaleDelta?: number;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 32,
  rotate = 0,
  scaleDelta = 0,
  scrollContainerRef,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = scrollContainerRef?.current;
    const target = container ?? window;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = container ? container.scrollTop : window.scrollY;
      const maxScroll = container
        ? Math.max(1, container.scrollHeight - container.clientHeight)
        : Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          );
      // Clamped [-0.5, 0.5] so at mid-scroll offset is 0
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll)) - 0.5;
      const offsetY = progress * speed * 2;
      const deg = progress * rotate * 2;
      const sc = 1 + progress * scaleDelta;

      const rotPart = rotate !== 0 ? ` rotate(${deg.toFixed(2)}deg)` : "";
      const scalePart = scaleDelta !== 0 ? ` scale(${sc.toFixed(4)})` : "";
      el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)${rotPart}${scalePart}`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, [speed, rotate, scaleDelta, scrollContainerRef]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
