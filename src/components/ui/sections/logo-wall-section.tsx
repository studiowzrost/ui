"use client";

import { useEffect, useState } from "react";
import { InfiniteMarquee } from "@/components/ui/text/infinite-marquee";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

const LOGO_SETS = [
  [
    { name: "NORDIC", tag: "Fintech" },
    { name: "KINETIC", tag: "AI Lab" },
    { name: "VELOCE", tag: "Mobility" },
    { name: "SYNAPSE", tag: "Cloud" },
    { name: "MONOLITH", tag: "Architecture" },
    { name: "POLARIS", tag: "SaaS" },
  ],
  [
    { name: "ORBITAL", tag: "SpaceTech" },
    { name: "VERDANT", tag: "CleanTech" },
    { name: "LUMINA", tag: "Design" },
    { name: "STRATA", tag: "Data" },
    { name: "APEX LAB", tag: "Robotics" },
    { name: "VECTOR", tag: "DevTools" },
  ],
];

function BrandMark({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-wider">
      <svg
        className="h-4 w-4 opacity-80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path d="M9 15 15 9" />
      </svg>
      <span className="font-mono">{name}</span>
    </span>
  );
}

export interface LogoWallSectionProps {
  mode?: "slots" | "marquee";
  className?: string;
}

export function LogoWallSection({
  mode = "slots",
  className,
}: LogoWallSectionProps) {
  const [setIndex, setSetIndex] = useState(0);

  useEffect(() => {
    if (mode !== "slots") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setSetIndex((i) => (i + 1) % LOGO_SETS.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [mode]);

  const activeLogos = LOGO_SETS[setIndex];
  const allLogos = [...LOGO_SETS[0], ...LOGO_SETS[1]];

  return (
    <section
      className={cn(
        "flex min-h-[560px] w-full flex-col items-center justify-center bg-[var(--stage-bg,var(--background))] px-6 py-14 sm:px-10",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Typography variant="eyebrow" muted>
          Zaufali nam liderzy branży
        </Typography>
        <Typography variant="h2" className="mt-2.5 max-w-xl">
          Ponad 40 zespołów produktowych korzysta z naszych systemów UI.
        </Typography>

        {mode === "marquee" ? (
          <div className="mt-10 w-full">
            <InfiniteMarquee
              durationSec={26}
              items={allLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex h-16 items-center gap-3 rounded-[14px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-6 text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:border-zinc-400/50 hover:text-[var(--stage-fg,var(--foreground))]"
                >
                  <BrandMark name={logo.name} />
                </div>
              ))}
            />
          </div>
        ) : (
          <div className="mt-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
            {activeLogos.map((logo, idx) => (
              <div
                key={`slot-${idx}`}
                className="ui-border-gradient relative flex h-24 items-center justify-center overflow-hidden rounded-[18px] bg-[var(--stage-card,var(--surface))] px-4"
              >
                <div
                  key={`${setIndex}-${logo.name}`}
                  style={{
                    animationDelay: `${idx * 65}ms`,
                  }}
                  className="ui-state-enter flex flex-col items-center gap-1 text-[var(--stage-fg,var(--foreground))]"
                >
                  <BrandMark name={logo.name} />
                  <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                    {logo.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-8 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
          {mode === "slots"
            ? "Logotypy płynnie wymieniają się w slotach kaskadowo co 3 sekundy."
            : "Najedź kursorem na pasek, aby zatrzymać ruch, lub użyj przycisku Pauza."}
        </p>
      </div>
    </section>
  );
}
