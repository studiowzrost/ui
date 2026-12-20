import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SurfaceElevation = "none" | "xs" | "sm" | "md" | "lg";
export type SurfaceBorder = "none" | "hairline" | "gradient" | "specular";

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  elevation?: SurfaceElevation;
  border?: SurfaceBorder;
  /** Outer border-radius in px (automatically passed to nested SurfaceInner) */
  radius?: number;
  /** Container padding in px (used to compute concentric inner radius: R - P) */
  padding?: number;
}

const ELEVATION_CLASS: Record<SurfaceElevation, string> = {
  none: "",
  xs: "ui-elevation-xs",
  sm: "ui-elevation-sm",
  md: "ui-elevation-md",
  lg: "ui-elevation-lg",
};

export function Surface({
  children,
  elevation = "sm",
  border = "hairline",
  radius = 20,
  padding = 12,
  className,
  style,
  ...props
}: SurfaceProps) {
  return (
    <div
      style={
        {
          "--ui-radius-outer": `${radius}px`,
          "--ui-radius-pad": `${padding}px`,
          ...style,
        } as CSSProperties
      }
      className={cn(
        "ui-concentric relative bg-[var(--stage-card,var(--surface))] transition-[transform,box-shadow] duration-250 ease-[var(--ui-ease-out-expo)]",
        ELEVATION_CLASS[elevation],
        border === "hairline" && "ring-1 ring-[var(--stage-border,var(--border))]",
        border === "gradient" && "ui-border-gradient",
        border === "specular" &&
          "ui-border-gradient after:pointer-events-none after:absolute after:inset-x-6 after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-white/35 after:to-transparent",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SurfaceInnerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Automatically inherits concentric border radius from parent <Surface>:
 * R_inner = max(4px, R_outer - padding)
 */
export function SurfaceInner({
  children,
  className,
  ...props
}: SurfaceInnerProps) {
  return (
    <div
      className={cn(
        "ui-concentric-inner bg-[var(--stage-card-nested,var(--surface-muted))]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
