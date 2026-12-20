import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TypographyVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "lead"
  | "body"
  | "body-sm"
  | "eyebrow"
  | "label"
  | "caption"
  | "metric";

const DEFAULT_TAG: Record<TypographyVariant, ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  "body-sm": "p",
  eyebrow: "span",
  label: "span",
  caption: "span",
  metric: "span",
};

const VARIANT_CLASS: Record<TypographyVariant, string> = {
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
  lead: "type-lead",
  body: "type-body",
  "body-sm": "type-body-sm",
  eyebrow: "type-eyebrow",
  label: "type-label",
  caption: "type-caption",
  metric: "type-metric",
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: ElementType;
  muted?: boolean;
  tabular?: boolean;
  children: ReactNode;
}

export function Typography({
  variant = "body",
  as,
  muted = false,
  tabular = false,
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = as ?? DEFAULT_TAG[variant];

  return (
    <Component
      className={cn(
        VARIANT_CLASS[variant],
        muted && "text-[var(--stage-muted,var(--foreground-muted))]",
        tabular && "tabular-nums",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
