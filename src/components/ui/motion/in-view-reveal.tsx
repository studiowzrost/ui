"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/cn";

export type ScrollRevealDirection = "up" | "down" | "left" | "right" | "scale";

export interface ScrollRevealProps {
  children: ReactNode;
  rootRef?: RefObject<HTMLElement | null>;
  direction?: ScrollRevealDirection;
  once?: boolean;
  threshold?: number;
  delayMs?: number;
  distance?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  rootRef,
  direction = "up",
  once = true,
  threshold = 0.2,
  delayMs = 0,
  distance = 24,
  className,
}: ScrollRevealProps) {
  // Observe a stationary outer wrapper so animating the inner element
  // never shifts the IntersectionObserver bounding box (prevents flicker when once=false).
  const triggerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        root: rootRef?.current ?? null,
        threshold,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootRef, threshold, once]);

  const hiddenTransform = {
    up: `translate3d(0, ${distance}px, 0)`,
    down: `translate3d(0, ${-distance}px, 0)`,
    left: `translate3d(${distance}px, 0, 0)`,
    right: `translate3d(${-distance}px, 0, 0)`,
    scale: "translate3d(0, 12px, 0) scale(0.92)",
  }[direction];

  return (
    <div ref={triggerRef} className={className}>
      <div
        style={{
          opacity: visible ? 1 : 0,
          filter: visible ? "blur(0px)" : "blur(5px)",
          transform: visible
            ? "translate3d(0, 0, 0) scale(1)"
            : hiddenTransform,
          transitionProperty: "opacity, transform, filter",
          transitionDuration: "540ms",
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: visible ? `${delayMs}ms` : "0ms",
        }}
        className="will-change-[transform,opacity,filter]"
      >
        {children}
      </div>
    </div>
  );
}
