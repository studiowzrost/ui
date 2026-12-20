"use client";

import { useState, type CSSProperties } from "react";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

interface Testimonial {
  author: string;
  role: string;
  quote: string;
  metric: string;
}

const COLUMNS: Testimonial[][] = [
  [
    {
      author: "Marek Kowalski",
      role: "CTO w Kinetic AI",
      quote:
        "Przejście na zero-zależnościowy system komponentów ścięło nam czas ładowania o ponad połowę. Konwersja poszła w górę w pierwszym tygodniu.",
      metric: "+38% konwersji",
    },
    {
      author: "Anna Nowak",
      role: "Head of Product, Veloce",
      quote:
        "Każdy detal — od koncentrycznych rogów po gesty na mobile — sprawia, że klienci pytają, kto projektował naszą aplikację.",
      metric: "99/100 LCP",
    },
    {
      author: "Tomasz Zieliński",
      role: "Founder, NordicPay",
      quote:
        "Najczystszy kod front-endowy jaki dostaliśmy od zewnętrznego studia. Zero zbędnych paczek i świetna dokumentacja.",
      metric: "-64% bundle",
    },
  ],
  [
    {
      author: "Karolina Wiśniewska",
      role: "Marketing Lead, Polaris",
      quote:
        "Nowy cennik z animowanymi licznikami i płynnym przełącznikiem rocznym podniósł udział planów rocznych z 18% do 41%.",
      metric: "2.2× plany roczne",
    },
    {
      author: "Piotr Kamiński",
      role: "Design Director, Strata",
      quote:
        "Gesty 1:1 w Bottom Sheet i Drawerze działają na iPhonie jak natywna apka w SwiftUI. Niesamowity szlif.",
      metric: "120 fps mobile",
    },
    {
      author: "Julia Mazur",
      role: "CEO, Verdant",
      quote:
        "W 10 dni postawiliśmy nowy landing page i design system, z którego nasz zespół korzysta codziennie przy kolejnych wdrożeniach.",
      metric: "10 dni wdrożenia",
    },
  ],
  [
    {
      author: "Michał Lewandowski",
      role: "VP Engineering, Synapse",
      quote:
        "Brak ciężkiego runtime'u animacji oznacza zero problemów przy aktualizacjach Next.js i Reacta. Czysty CSS robi robotę.",
      metric: "0 zależności",
    },
    {
      author: "Ewa Dąbrowska",
      role: "Product Manager, Lumina",
      quote:
        "Własna przeglądarka komponentów z podglądem Light/Dark i kopiowaniem kodu zaoszczędziła nam dziesiątki godzin miesięcznie.",
      metric: "-40h / mies.",
    },
    {
      author: "Dawid Kaczmarek",
      role: "Co-founder, Orbital",
      quote:
        "Świetne wyczucie ruchu — animacje pomagają zrozumieć interfejs, a nie męczą oka. Do tego pełne prefers-reduced-motion.",
      metric: "100% A11y",
    },
  ],
];

const HORIZONTAL_ROWS: Testimonial[][] = [
  [...COLUMNS[0], ...COLUMNS[2].slice(0, 2)],
  [...COLUMNS[1], ...COLUMNS[2].slice(1)],
];

function TestimonialCard({
  item,
  className,
}: {
  item: Testimonial;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "ui-border-gradient rounded-[18px] bg-[var(--stage-card,var(--surface))] p-4 shadow-xs",
        className
      )}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
          {item.metric}
        </span>
      </div>
      <p className="text-xs leading-relaxed text-[var(--stage-fg,var(--foreground))]/90">
        „{item.quote}”
      </p>
      <div className="mt-3.5 border-t border-[var(--stage-border,var(--border))] pt-2.5">
        <div className="text-xs font-semibold">{item.author}</div>
        <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
          {item.role}
        </div>
      </div>
    </article>
  );
}

export interface TestimonialsWallSectionProps {
  orientation?: "vertical" | "horizontal";
  className?: string;
}

export function TestimonialsWallSection({
  orientation = "vertical",
  className,
}: TestimonialsWallSectionProps) {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className={cn(
        "flex min-h-[560px] w-full flex-col justify-between bg-[var(--stage-bg,var(--background))] px-6 py-10 sm:px-10",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-end justify-between gap-4">
        <div>
          <Typography variant="eyebrow" muted>
            Opinie klientów
          </Typography>
          <Typography variant="h2" className="mt-1.5">
            Wyniki, które mówią same za siebie.
          </Typography>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3.5 py-1.5 text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
        >
          {paused ? "Wznów przewijanie" : "Zatrzymaj ruch"}
        </button>
      </div>

      {orientation === "horizontal" ? (
        <div
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            maskImage:
              "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          }}
          className="mx-auto mt-6 flex w-full max-w-5xl flex-col gap-3 overflow-hidden py-1"
        >
          {HORIZONTAL_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="ui-marquee-root overflow-hidden">
              <div
                data-pause-on-hover="true"
                data-paused={paused ? "true" : "false"}
                style={
                  {
                    "--marquee-duration": rowIdx === 0 ? "34s" : "38s",
                    "--marquee-direction": rowIdx === 1 ? "reverse" : "normal",
                  } as CSSProperties
                }
                className="ui-marquee-track gap-3"
              >
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 items-stretch gap-3 pr-3"
                  >
                    {row.map((item) => (
                      <TestimonialCard
                        key={`${copy}-${item.author}`}
                        item={item}
                        className="w-[300px] shrink-0"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            WebkitMaskImage:
              "linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)",
            maskImage:
              "linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)",
          }}
          className="mx-auto mt-6 grid h-[390px] w-full max-w-5xl grid-cols-1 gap-3 overflow-hidden sm:grid-cols-2 lg:grid-cols-3"
        >
          {COLUMNS.map((col, colIdx) => {
            const isReverse = colIdx === 1;
            const duration = colIdx === 1 ? 30 : colIdx === 2 ? 26 : 24;

            return (
              <div
                key={colIdx}
                className={cn(
                  "ui-marquee-y-col overflow-hidden",
                  colIdx === 1 && "hidden sm:block",
                  colIdx === 2 && "hidden lg:block"
                )}
              >
                <div
                  data-paused={paused ? "true" : "false"}
                  style={
                    {
                      "--marquee-duration": `${duration}s`,
                      "--marquee-direction": isReverse ? "reverse" : "normal",
                    } as CSSProperties
                  }
                  className="ui-marquee-y-track gap-3"
                >
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      aria-hidden={copy === 1}
                      className="flex flex-col gap-3 pb-3"
                    >
                      {col.map((item) => (
                        <TestimonialCard
                          key={`${copy}-${item.author}`}
                          item={item}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
