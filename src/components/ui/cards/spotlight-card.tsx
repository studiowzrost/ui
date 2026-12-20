"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SpotlightTone = "mono" | "sky" | "emerald" | "amber";

const SPOTLIGHT_RGBA: Record<SpotlightTone, { fill: string; border: string }> = {
  mono: {
    fill: "rgba(255, 255, 255, 0.11)",
    border: "rgba(255, 255, 255, 0.42)",
  },
  sky: {
    fill: "rgba(56, 189, 248, 0.14)",
    border: "rgba(56, 189, 248, 0.55)",
  },
  emerald: {
    fill: "rgba(16, 185, 129, 0.14)",
    border: "rgba(16, 185, 129, 0.55)",
  },
  amber: {
    fill: "rgba(245, 158, 11, 0.15)",
    border: "rgba(245, 158, 11, 0.55)",
  },
};

export interface SpotlightCardProps {
  children: ReactNode;
  tone?: SpotlightTone;
  radius?: number;
  className?: string;
}

export function SpotlightCard({
  children,
  tone = "mono",
  radius = 280,
  className,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const fillGlowRef = useRef<HTMLDivElement>(null);
  const borderGlowRef = useRef<HTMLDivElement>(null);
  const colors = SPOTLIGHT_RGBA[tone];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Direct DOM background writes on leaf glow overlays (0 React re-renders, 0 descendant recalc)
    if (fillGlowRef.current) {
      fillGlowRef.current.style.opacity = "1";
      fillGlowRef.current.style.background = `radial-gradient(${radius}px circle at ${x}px ${y}px, ${colors.fill}, transparent 72%)`;
    }
    if (borderGlowRef.current) {
      borderGlowRef.current.style.opacity = "1";
      borderGlowRef.current.style.background = `radial-gradient(${Math.round(radius * 0.85)}px circle at ${x}px ${y}px, ${colors.border}, transparent 68%)`;
    }
  };

  const handlePointerLeave = () => {
    if (fillGlowRef.current) fillGlowRef.current.style.opacity = "0";
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = "0";
  };

  return (
    /* Concentric: outer 20px - 12px padding = 8px inner elements */
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--ui-radius-outer": "20px",
          "--ui-radius-pad": "12px",
        } as React.CSSProperties
      }
      className={cn(
        "ui-elevation-sm relative overflow-hidden rounded-[20px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-3",
        className
      )}
    >
      {/* Dynamic 1px Border Spotlight (masked to 1px ring) */}
      <div
        ref={borderGlowRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-300"
      />

      {/* Dynamic Surface Spotlight */}
      <div
        ref={fillGlowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
