"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SmoothScrollMetrics {
  progress: number;
  velocity: number;
}

export interface SmoothScrollProps {
  children: ReactNode;
  /** Lower = silkier inertia (0.06–0.18). Default 0.1 */
  damping?: number;
  enabled?: boolean;
  onMetrics?: (metrics: SmoothScrollMetrics) => void;
  className?: string;
}

export function SmoothScroll({
  children,
  damping = 0.1,
  enabled = true,
  onMetrics,
  className,
}: SmoothScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onMetricsRef = useRef(onMetrics);
  onMetricsRef.current = onMetrics;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const emit = (velocity: number) => {
      const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
      const progress = Math.min(1, Math.max(0, el.scrollTop / maxScroll));
      onMetricsRef.current?.({ progress, velocity });
    };

    if (
      !enabled ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      let lastTop = el.scrollTop;
      const onNativeScroll = () => {
        const v = el.scrollTop - lastTop;
        lastTop = el.scrollTop;
        emit(v);
      };
      el.addEventListener("scroll", onNativeScroll, { passive: true });
      emit(0);
      return () => el.removeEventListener("scroll", onNativeScroll);
    }

    let current = el.scrollTop;
    let target = el.scrollTop;
    let rafId: number | null = null;

    const tick = () => {
      const delta = (target - current) * damping;
      current += delta;
      el.scrollTop = current;
      emit(delta);

      if (Math.abs(target - current) > 0.35) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        el.scrollTop = target;
        current = target;
        emit(0);
        rafId = null;
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Only intercept vertical wheel scroll; leave pinch-zoom and horizontal trackpad untouched
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      if (rafId === null) current = el.scrollTop;
      target = Math.min(maxScroll, Math.max(0, target + e.deltaY));
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    emit(0);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [damping, enabled]);

  return (
    <div ref={containerRef} className={cn("overflow-y-auto", className)}>
      {children}
    </div>
  );
}
