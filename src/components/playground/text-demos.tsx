"use client";

import { useState } from "react";
import { WordFlip } from "@/components/ui/text/word-flip";
import { TextScramble } from "@/components/ui/text/text-scramble";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { ScrollTextHighlight } from "@/components/ui/text/scroll-text-highlight";
import { InfiniteMarquee } from "@/components/ui/text/infinite-marquee";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";

export function WordFlipDemo({ intervalMs }: { intervalMs: number }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className="type-h2">
        Projektujemy strony{" "}
        <WordFlip
          intervalMs={intervalMs}
          words={["szybkie.", "skuteczne.", "dopracowane.", "bez balastu."]}
          className="text-[var(--stage-fg)] underline decoration-zinc-500/40 decoration-2 underline-offset-8"
        />
      </h2>
      <p className="text-xs text-[var(--stage-muted)]">
        Szerokość słowa płynnie się dopasowuje — najedź kursorem, aby zatrzymać.
      </p>
    </div>
  );
}

export function TextScrambleDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-6">
        {["WZROST STUDIO", "REALIZACJE 2026", "UMÓW ROZMOWĘ →"].map((label) => (
          <TextScramble
            key={label}
            text={label}
            className="rounded-xl border border-[var(--stage-border)] bg-[var(--stage-card)] px-4 py-2.5 text-sm font-semibold"
          />
        ))}
      </div>
      <p className="text-xs text-[var(--stage-muted)]">
        Najedź kursorem na dowolną etykietę (albo przejdź klawiszem Tab), aby
        odpalić deszyfrowanie w 60 fps.
      </p>
    </div>
  );
}

export function OdometerDemo() {
  const [value, setValue] = useState(14850);

  return (
    <div className="flex flex-col items-center gap-6">
      <OdometerCounter
        value={value}
        suffix="zł"
        className="text-4xl sm:text-5xl"
      />

      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { label: "4 900 zł", val: 4900 },
          { label: "14 850 zł", val: 14850 },
          { label: "42 300 zł", val: 42300 },
          { label: "+1 250", val: value + 1250 },
        ].map((btn) => (
          <PrimaryButton
            key={btn.label}
            size="sm"
            variant={value === btn.val ? "solid" : "outline"}
            onClick={() => setValue(btn.val)}
          >
            {btn.label}
          </PrimaryButton>
        ))}
      </div>
    </div>
  );
}

export function ScrollTextHighlightDemo() {
  return (
    <ScrollTextHighlight text="Dobra strona internetowa nie potrzebuje ciężkich bibliotek ani przypadkowych fajerwerków. Wystarczy czysta typografia, przemyślany rytm, koncentryczne detale i płynny ruch w 120 klatkach na sekundę." />
  );
}

export function InfiniteMarqueeDemo({
  durationSec,
  reverse,
}: {
  durationSec: number;
  reverse: boolean;
}) {
  const tags = [
    "Next.js 16",
    "Tailwind v4",
    "0 KB animacji",
    "Gesty 1:1",
    "Koncentryczne rogi",
    "99/100 Lighthouse",
    "Linear() Springs",
    "Wzrost Studio",
  ];

  return (
    <div className="w-full max-w-2xl">
      <InfiniteMarquee
        durationSec={durationSec}
        reverse={reverse}
        items={tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full border border-[var(--stage-border)] bg-[var(--stage-card)] px-4 py-2 text-xs font-medium shadow-2xs"
          >
            {tag}
          </span>
        ))}
      />
    </div>
  );
}
