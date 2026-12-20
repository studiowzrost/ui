import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MaskRevealProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  delay?: number;
  className?: string;
}

export function MaskReveal({
  children,
  direction = "up",
  duration = 650,
  delay = 0,
  className,
}: MaskRevealProps) {
  const offset = {
    up: { x: "0%", y: "105%" },
    down: { x: "0%", y: "-105%" },
    left: { x: "105%", y: "0%" },
    right: { x: "-105%", y: "0%" },
  }[direction];

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        style={
          {
            "--ui-mask-x": offset.x,
            "--ui-mask-y": offset.y,
            "--ui-duration": `${duration}ms`,
            "--ui-delay": `${delay}ms`,
          } as CSSProperties
        }
        className="ui-mask-reveal will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
