"use client";

import { useRef } from "react";
import { ShimmerButton } from "@/components/ui/buttons/shimmer-button";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

export function BigCtaFooterSection({ className }: { className?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      ref={scrollRef}
      className={cn(
        "h-[560px] w-full overflow-y-auto bg-[#07080b] text-white",
        className
      )}
    >
      <div className="mx-auto max-w-5xl px-6 pb-8 pt-10 sm:px-10">
        {/* Framed Concentric CTA Banner */}
        <section className="relative overflow-hidden rounded-[24px] border border-white/12 bg-[#0c0e14] p-8 text-center shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="ui-aurora-blob-a absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />
            <div className="ui-aurora-blob-b absolute -bottom-24 right-0 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
            <StatusBadge
              tone="success"
              pulse
              className="border-white/15 bg-white/8 text-emerald-300 backdrop-blur-md"
            >
              Wolne terminy • Q2 2026
            </StatusBadge>

            <h2 className="type-h1 mt-4 text-white">
              Zróbmy stronę, o której będzie głośno.
            </h2>

            <p className="mt-3 max-w-[46ch] text-xs leading-relaxed text-zinc-400">
              Napisz do nas — wrócimy z konkretną propozycją zakresu,
              harmonogramu i wyceny w ciągu 24 godzin.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ShimmerButton variant="obsidian">
                Umów bezpłatną rozmowę
              </ShimmerButton>
              <PrimaryButton
                variant="outline"
                className="border-white/18 bg-white/5 text-white hover:bg-white/12"
              >
                kontakt@wzroststudio.pl
              </PrimaryButton>
            </div>
          </div>
        </section>

        {/* Structured Footer */}
        <footer className="mt-12 border-t border-white/10 pt-10">
          <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 font-semibold tracking-tight text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Wzrost Studio</span>
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-zinc-400">
                Strony internetowe, design systemy i mikro-animacje 120 fps bez
                zbędnego balastu.
              </p>
            </div>

            {[
              {
                title: "Oferta",
                links: ["Landing Pages", "Design System", "Optymalizacja CWV"],
              },
              {
                title: "Studio",
                links: ["Realizacje", "Proces współpracy", "Cennik"],
              },
            ].map((col) => (
              <div key={col.title}>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {col.title}
                </div>
                <ul className="mt-3 space-y-2 text-zinc-400">
                  {col.links.map((l) => (
                    <li
                      key={l}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col items-start sm:items-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-white/12 active:scale-[0.97] cursor-pointer"
              >
                <span>Na górę</span>
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19V5" />
                  <path d="m5 12 7-7 7 7" />
                </svg>
              </button>
              <span className="mt-auto pt-4 font-mono text-[10px] text-zinc-500">
                Warszawa • Remote PL/EU
              </span>
            </div>
          </div>

          {/* Oversized Brand Wordmark */}
          <div
            aria-hidden="true"
            className="mt-12 overflow-hidden border-t border-white/8 pt-6 select-none text-center"
          >
            <span className="block bg-gradient-to-b from-white/22 via-white/10 to-transparent bg-clip-text text-[clamp(2.4rem,8.5vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.05em] text-transparent">
              WZROST STUDIO
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
            <span>© 2026 Wzrost Studio. Wszelkie prawa zastrzeżone.</span>
            <div className="flex items-center gap-4">
              <span className="hover:text-zinc-300 cursor-pointer">
                Polityka prywatności
              </span>
              <span className="hover:text-zinc-300 cursor-pointer">
                Regulamin
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
