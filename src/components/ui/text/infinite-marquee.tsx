"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface InfiniteMarqueeProps {
  items: ReactNode[];
  durationSec?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  showPauseControl?: boolean;
  className?: string;
}

export function InfiniteMarquee({
  items,
  durationSec = 22,
  reverse = false,
  pauseOnHover = true,
  showPauseControl = true,
  className,
}: InfiniteMarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={cn("w-full space-y-3", className)}>
      <div
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          maskImage:
            "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        }}
        className="ui-marquee-root relative w-full overflow-hidden py-2"
      >
        <div
          data-pause-on-hover={pauseOnHover ? "true" : "false"}
          data-paused={paused ? "true" : "false"}
          style={
            {
              "--marquee-duration": `${durationSec}s`,
              "--marquee-direction": reverse ? "reverse" : "normal",
            } as CSSProperties
          }
          className="ui-marquee-track gap-3"
        >
          {/* Duplicate track cleanly for seamless -50% loop */}
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-3 pr-3"
            >
              {items.map((item, idx) => (
                <div key={`${copy}-${idx}`} className="shrink-0">
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {showPauseControl && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3 py-1 text-[11px] font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
          >
            {paused ? "Wznów pasek" : "Zatrzymaj pasek"}
          </button>
        </div>
      )}
    </div>
  );
}
