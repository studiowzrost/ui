"use client";

import { useState } from "react";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

const FAQ_ITEMS = [
  {
    id: "q1",
    question: "Dlaczego nie używacie ciężkich bibliotek animacyjnych?",
    answer:
      "Natywny CSS (transform, opacity, clip-path, linear() spring) oraz lekki rAF działają bezpośrednio na wątku GPU, nie zwiększają bundle'u JS i nie psują się przy aktualizacjach Reacta czy Next.js.",
  },
  {
    id: "q2",
    question: "Czy komponenty działają poprawnie na telefonach i dotyku?",
    answer:
      "Tak — wszystkie gesty (Bottom Sheet, Drawer, Carousel, Toast) śledzą palec 1:1 w Pointer Events, mają strefy dotyku ≥ 44×44 px, poprawny touch-action i hover ograniczony do urządzeń z kursorem.",
  },
  {
    id: "q3",
    question: "Jak szybko możemy wdrożyć nową stronę lub design system?",
    answer:
      "Dzięki gotowej bazie przetestowanych komponentów i tokenów pierwszy klikalny prototyp dostarczamy w 3–4 dni, a pełną stronę produkcyjną zwykle w 10 dni roboczych.",
  },
  {
    id: "q4",
    question: "Czy całość wspiera tryb Light / Dark i prefers-reduced-motion?",
    answer:
      "Każdy komponent ma zdefiniowane tokeny pod oba motywy (w tym osobne cienie i ramki 1 px dla Dark Mode) oraz automatycznie ogranicza ruch dla osób z włączonym prefers-reduced-motion.",
  },
];

export interface FaqAccordionSectionProps {
  allowMultiple?: boolean;
  className?: string;
}

export function FaqAccordionSection({
  allowMultiple = false,
  className,
}: FaqAccordionSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>(["q1"]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (exists) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <section
      className={cn(
        "flex min-h-[560px] w-full flex-col items-center justify-center bg-[var(--stage-bg,var(--background))] px-6 py-12 sm:px-10",
        className
      )}
    >
      <div className="mx-auto w-full max-w-2xl">
        <div className="text-center">
          <Typography variant="eyebrow" muted>
            FAQ • Najczęstsze pytania
          </Typography>
          <Typography variant="h2" className="mt-2">
            Wszystko, co warto wiedzieć przed startem.
          </Typography>
        </div>

        <div className="mt-8 space-y-2.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="ui-border-gradient overflow-hidden rounded-[18px] bg-[var(--stage-card,var(--surface))] transition-shadow duration-250"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(item.id)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold tracking-tight transition-colors hover:bg-zinc-950/[0.025] dark:hover:bg-white/[0.03] cursor-pointer"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--stage-border,var(--border))] transition-transform duration-320 ease-[var(--ui-ease-out-expo)]",
                      isOpen && "rotate-45 bg-zinc-950/6 dark:bg-white/10"
                    )}
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                {/* Zero-jump smooth height expand via CSS Grid rows */}
                <div
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-340 ease-[var(--ui-ease-out-expo)]",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
