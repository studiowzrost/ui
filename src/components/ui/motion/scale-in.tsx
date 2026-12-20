import type { CSSProperties, ReactNode } from "react";
import { UI_EASE } from "@/components/ui/motion/tokens";
import { cn } from "@/lib/cn";

export interface ScaleInProps {
  children: ReactNode;
  initialScale?: number;
  spring?: boolean;
  blur?: boolean;
  duration?: number;
  delay?: number;
  className?: string;
}

export function ScaleIn({
  children,
  initialScale = 0.86,
  spring = true,
  blur = false,
  duration = 620,
  delay = 0,
  className,
}: ScaleInProps) {
  return (
    <div
      style={
        {
          "--ui-scale": initialScale,
          "--ui-blur": blur ? "6px" : "0px",
          "--ui-duration": `${duration}ms`,
          "--ui-delay": `${delay}ms`,
          "--ui-ease": spring ? UI_EASE.spring : UI_EASE.outExpo,
        } as CSSProperties
      }
      className={cn("ui-scale-in will-change-transform", className)}
    >
      {children}
    </div>
  );
}
