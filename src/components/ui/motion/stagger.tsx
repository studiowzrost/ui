import {
  Children,
  isValidElement,
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
}

export function StaggerContainer({
  children,
  staggerDelay = 30,
  delayChildren = 20,
  className,
}: StaggerContainerProps) {
  return (
    <div className={cn(className)}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child;
        const computedDelay = delayChildren + index * staggerDelay;
        return cloneElement(
          child as ReactElement<{ delay?: number }>,
          { delay: computedDelay }
        );
      })}
    </div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
  y?: number;
  className?: string;
}

export function StaggerItem({
  children,
  duration = 460,
  delay = 0,
  y = 16,
  className,
}: StaggerItemProps) {
  return (
    <div
      style={
        {
          "--ui-x": "0px",
          "--ui-y": `${y}px`,
          "--ui-blur": "4px",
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
