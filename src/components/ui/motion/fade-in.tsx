import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FadeDirection = "up" | "down" | "left" | "right" | "none";

export interface FadeInProps {
  children: ReactNode;
  direction?: FadeDirection;
  distance?: number;
  blur?: boolean;
  duration?: number;
  delay?: number;
  className?: string;
}

export function FadeIn({
  children,
  direction = "up",
  distance = 20,
  blur = true,
  duration = 520,
  delay = 0,
  className,
}: FadeInProps) {
  const offset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <div
      style={
        {
          "--ui-x": `${offset.x}px`,
          "--ui-y": `${offset.y}px`,
          "--ui-blur": blur ? "8px" : "0px",
          "--ui-duration": `${duration}ms`,
          "--ui-delay": `${delay}ms`,
        } as CSSProperties
      }
      className={cn("ui-fade-in will-change-transform", className)}
    >
      {children}
    </div>
  );
}
