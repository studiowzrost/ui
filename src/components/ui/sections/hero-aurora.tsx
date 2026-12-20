import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { ShimmerButton } from "@/components/ui/buttons/shimmer-button";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { MaskReveal } from "@/components/ui/motion/scroll-reveal";
import { cn } from "@/lib/cn";

export interface HeroAuroraProps {
  badge?: string;
  headlineTop?: string;
  headlineBottom?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  palette?: "emerald" | "sky" | "amber";
  className?: string;
}

const PALETTE = {
  emerald: {
    blobA: "bg-emerald-500/35",
    blobB: "bg-teal-400/25",
    blobC: "bg-sky-500/20",
    beam: "from-emerald-400/30 via-emerald-300/10 to-transparent",
    accentText: "text-emerald-300",
    bar: "bg-emerald-400",
  },
  sky: {
    blobA: "bg-sky-500/38",
    blobB: "bg-cyan-400/25",
    blobC: "bg-indigo-500/22",
    beam: "from-sky-400/30 via-sky-300/10 to-transparent",
    accentText: "text-sky-300",
    bar: "bg-sky-400",
  },
  amber: {
    blobA: "bg-amber-500/32",
    blobB: "bg-orange-500/24",
    blobC: "bg-rose-500/20",
    beam: "from-amber-400/30 via-amber-300/10 to-transparent",
    accentText: "text-amber-300",
    bar: "bg-amber-400",
  },
} as const;

export function HeroAurora({
  badge = "Dostępne terminy na Q2 2026",
  headlineTop = "Strony, które pracują",
  headlineBottom = "na Twój wynik.",
  subtitle = "Projektujemy ultra-szybkie strony internetowe i design systemy bez ciężkiego balastu — 99/100 w Lighthouse i dopracowany ruch w 120 fps.",
  primaryCta = "Umów konsultację",
  secondaryCta = "Zobacz realizacje",
  palette = "emerald",
  className,
}: HeroAuroraProps) {
  const p = PALETTE[palette];

  return (
    <section
      className={cn(
        "relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#07080b] text-white",
        className
      )}
    >
      {/* Multi-layered Aurora Atmosphere + Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top spotlight beam */}
        <div
          className={cn(
            "absolute -top-24 left-1/2 h-80 w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-b blur-3xl",
            p.beam
          )}
        />
        <div
          className={cn(
            "ui-aurora-blob-a absolute -left-24 top-10 h-80 w-80 rounded-full blur-3xl will-change-transform",
            p.blobA
          )}
        />
        <div
          className={cn(
            "ui-aurora-blob-b absolute -right-20 top-24 h-96 w-96 rounded-full blur-3xl will-change-transform",
            p.blobB
          )}
        />
        <div
          className={cn(
            "absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-3xl",
            p.blobC
          )}
        />
        {/* Subtle masked grid */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 25%, #000 30%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 25%, #000 30%, transparent 100%)",
          }}
          className="absolute inset-0"
        />
      </div>

      {/* Top Glass Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/8 px-6 py-4 backdrop-blur-xs sm:px-10">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white" />
          <span className="text-sm font-semibold tracking-tight">
            Wzrost Studio
          </span>
        </div>

        <nav className="hidden items-center gap-6 text-xs text-zinc-400 sm:flex">
          <span className="transition-colors hover:text-white cursor-pointer">
            Realizacje
          </span>
          <span className="transition-colors hover:text-white cursor-pointer">
            System UI
          </span>
          <span className="transition-colors hover:text-white cursor-pointer">
            Cennik
          </span>
        </nav>

        <button
          type="button"
          className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/15 cursor-pointer"
        >
          Kontakt
        </button>
      </header>

      {/* Center Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pb-8 pt-10 text-center sm:px-10">
        <StatusBadge
          tone="success"
          pulse
          className={cn(
            "border-white/15 bg-white/8 backdrop-blur-md",
            p.accentText
          )}
        >
          {badge}
        </StatusBadge>

        <div className="mt-5">
          <MaskReveal duration={620}>
            <h1 className="type-display text-white">{headlineTop}</h1>
          </MaskReveal>
          <MaskReveal duration={620} delay={110}>
            <span className="type-display block bg-gradient-to-b from-white to-white/45 bg-clip-text text-transparent">
              {headlineBottom}
            </span>
          </MaskReveal>
        </div>

        <p className="type-body-sm mt-4 max-w-[52ch] text-zinc-300/90">
          {subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ShimmerButton variant="obsidian">{primaryCta}</ShimmerButton>
          <PrimaryButton
            variant="outline"
            className="border-white/18 bg-white/5 text-white hover:bg-white/12"
          >
            {secondaryCta}
          </PrimaryButton>
        </div>
      </div>

      {/* Bottom Product / Metrics Peek rising from the floor */}
      <div className="relative z-10 mx-auto w-full max-w-2xl px-6 sm:px-10">
        <div className="rounded-t-[20px] border-x border-t border-white/14 bg-white/[0.04] p-2.5 pb-0 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          {/* Concentric inner panel: 20px - 10px = 10px */}
          <div className="grid grid-cols-3 gap-2 rounded-t-[10px] border-x border-t border-white/10 bg-[#0d0f14]/90 p-4">
            {[
              { label: "Performance", value: "99/100", fill: "96%" },
              { label: "Konwersja", value: "+42%", fill: "82%" },
              { label: "LCP Mobile", value: "0,64s", fill: "90%" },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400">{item.label}</span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    {item.value}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{ width: item.fill }}
                    className={cn("h-full rounded-full", p.bar)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
