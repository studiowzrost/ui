import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface GlassCardProps {
  children: ReactNode;
  intensity?: "light" | "medium" | "strong";
  className?: string;
}

const FROST_CLASS = {
  light: "bg-white/10 backdrop-blur-md backdrop-saturate-150",
  medium: "bg-white/16 backdrop-blur-xl backdrop-saturate-180",
  strong: "bg-white/24 backdrop-blur-2xl backdrop-saturate-200",
} as const;

export function GlassCard({
  children,
  intensity = "medium",
  className,
}: GlassCardProps) {
  return (
    /* Concentric: outer 22px - 14px padding = 8px inner */
    <div
      style={
        {
          "--ui-radius-outer": "22px",
          "--ui-radius-pad": "14px",
        } as React.CSSProperties
      }
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-white/25 p-3.5 text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.4)]",
        FROST_CLASS[intensity],
        className
      )}
    >
      {/* Crisp top-edge specular sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
