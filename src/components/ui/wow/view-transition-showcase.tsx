"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const POSTS = [
  {
    id: "vt-1",
    tag: "Architektura",
    readTime: "3 min",
    metric: "0 KB JS",
    title: "Dlaczego 0 KB bibliotek animacji wygrywa w 2026",
    excerpt:
      "Natywne View Transitions, linear() i rAF pozwalają utrzymać 99/100 w Lighthouse.",
    body: "Przeglądarki wspierają dziś natywne View Transitions API (document.startViewTransition), dzięki czemu przejście z listy wpisów do pełnego artykułu odbywa się bezpośrednio na poziomie kompozytora bez dodatkowego runtime'u JS.",
    takeaway:
      "Klucz: nadaj pasujące viewTransitionName okładce i nagłówkowi — przeglądarka sama policzy geometrię i płynnie zmorfuje oba stany.",
    gradient: "from-sky-700 via-sky-900 to-zinc-950",
    orb: "bg-sky-400/30",
  },
  {
    id: "vt-2",
    tag: "Gesty & UX",
    readTime: "4 min",
    metric: "120 fps",
    title: "Tracking 1:1 i przerwalna fizyka na mobile",
    excerpt:
      "Dlaczego opóźnienie o 100 ms przy przeciąganiu psuje wrażenie natywnej aplikacji.",
    body: "Podczas fazy TRACK (palec na ekranie) element musi podążać 1:1 bez żadnego easingu i bez setState w trakcie ruchu. Dopiero po puszczeniu (RELEASE) przejmuje go fizyka z prędkością rzutu (velocity).",
    takeaway:
      "Nigdy nie używaj @keyframes na elementach, które użytkownik może złapać w locie — tylko przerwalne transition lub rAF.",
    gradient: "from-emerald-700 via-emerald-900 to-zinc-950",
    orb: "bg-emerald-400/30",
  },
  {
    id: "vt-3",
    tag: "Detale UI",
    readTime: "2 min",
    metric: "R_in = R - P",
    title: "Koncentryczne zaokrąglenia i optyka kart",
    excerpt:
      "Prosta zasada geometryczna, która natychmiast podnosi jakość interfejsu.",
    body: "Gdy zewnętrzna karta ma border-radius 20 px i padding 12 px, wewnętrzny obrazek czy przycisk musi mieć 8 px. Ten sam promień wszędzie tworzy optyczne wybrzuszenie w narożnikach.",
    takeaway:
      "Zawsze licz promień wewnętrzny wzorem max(4px, R_zewnętrzne − padding) — widać różnicę od pierwszego spojrzenia.",
    gradient: "from-amber-600 via-amber-900 to-zinc-950",
    orb: "bg-amber-400/30",
  },
];

export function ViewTransitionShowcase({ className }: { className?: string }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = POSTS.find((p) => p.id === selectedId) ?? null;

  const navigate = (nextId: string | null) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (
      typeof doc.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      doc.startViewTransition(() => {
        setSelectedId(nextId);
      });
    } else {
      setSelectedId(nextId);
    }
  };

  return (
    <div className={cn("w-full max-w-2xl", className)}>
      {selected ? (
        <article className="ui-elevation-md ui-border-gradient overflow-hidden rounded-[22px] bg-[var(--stage-card,var(--surface))] p-3">
          {/* Concentric: 22px - 12px = 10px */}
          <div
            style={{ viewTransitionName: `vt-cover-${selected.id}` }}
            className={cn(
              "relative flex h-44 flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br p-4 text-white",
              selected.gradient
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl",
                selected.orb
              )}
            />

            <div className="relative flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:bg-black/55 cursor-pointer"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
                Wróć do listy
              </button>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md">
                {selected.metric}
              </span>
            </div>

            <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/80">
              <span>{selected.tag}</span>
              <span>Czas czytania: {selected.readTime}</span>
            </div>
          </div>

          <div className="p-3 pt-4">
            <h3
              style={{ viewTransitionName: `vt-title-${selected.id}` }}
              className="text-lg font-semibold tracking-tight sm:text-xl"
            >
              {selected.title}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
              {selected.body}
            </p>
            <div className="mt-4 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 p-3 text-xs leading-relaxed">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                Wzrost Studio Takeaway
              </span>
              <p className="mt-1">{selected.takeaway}</p>
            </div>
          </div>
        </article>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => navigate(post.id)}
              className="ui-elevation-xs ui-border-gradient group flex flex-col rounded-[18px] bg-[var(--stage-card,var(--surface))] p-2.5 text-left transition-[transform,box-shadow] duration-260 ease-[var(--ui-ease-out-expo)] cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-lg"
            >
              {/* Concentric: 18px - 10px = 8px */}
              <div
                style={{ viewTransitionName: `vt-cover-${post.id}` }}
                className={cn(
                  "relative flex h-28 w-full flex-col justify-between overflow-hidden rounded-[8px] bg-gradient-to-br p-3 text-white",
                  post.gradient
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-xl transition-transform duration-500 group-hover:scale-125",
                    post.orb
                  )}
                />
                <span className="relative w-fit rounded-full bg-white/15 px-2 py-0.5 font-mono text-[9px] backdrop-blur-md">
                  {post.metric}
                </span>
                <span className="relative font-mono text-[10px] uppercase tracking-wider text-white/80">
                  {post.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-1.5 pt-3">
                <div>
                  <h4
                    style={{ viewTransitionName: `vt-title-${post.id}` }}
                    className="text-xs font-semibold leading-snug tracking-tight"
                  >
                    {post.title}
                  </h4>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors group-hover:text-[var(--stage-fg,var(--foreground))]">
                  Otwórz wpis
                  <svg
                    className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
