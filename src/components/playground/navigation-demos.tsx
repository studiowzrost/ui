"use client";

import { useEffect, useRef, useState } from "react";
import {
  Compass,
  FolderKanban,
  Home,
  Layers,
  MessageSquare,
  Settings,
  Sparkles,
} from "lucide-react";
import { AnimatedTabs } from "@/components/ui/navigation/animated-tabs";
import { FloatingNavbar } from "@/components/ui/navigation/floating-navbar";
import { ScrollProgressBar } from "@/components/ui/navigation/scroll-progress";
import { CommandPalette } from "@/components/ui/navigation/command-palette";
import { MegaMenu } from "@/components/ui/navigation/mega-menu";
import { MobileMenu } from "@/components/ui/navigation/mobile-menu";
import { Breadcrumbs } from "@/components/ui/navigation/breadcrumbs";
import { MacDock } from "@/components/ui/navigation/mac-dock";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { Typography } from "@/components/ui/foundations/typography";

export function AnimatedTabsDemo({
  variant,
}: {
  variant: "pill" | "underline";
}) {
  const [tab, setTab] = useState("overview");

  return (
    <div className="w-full max-w-lg">
      <AnimatedTabs
        variant={variant}
        value={tab}
        onChange={setTab}
        tabs={[
          {
            id: "overview",
            label: "Przegląd",
            content: (
              <div className="rounded-[16px] border border-[var(--stage-border)] bg-[var(--stage-card)] p-4">
                <Typography variant="h4">Płynny wskaźnik na sprężynie</Typography>
                <Typography variant="body-sm" muted className="mt-1">
                  Przełączaj zakładki myszką albo strzałkami ← / → na
                  klawiaturze. Wskaźnik mierzy szerokość przez ResizeObserver i
                  płynie na GPU transform.
                </Typography>
              </div>
            ),
          },
          {
            id: "tokens",
            label: "Tokeny",
            badge: "12",
            content: (
              <div className="rounded-[16px] border border-[var(--stage-border)] bg-[var(--stage-card)] p-4">
                <Typography variant="h4">System tokenów Wzrost Studio</Typography>
                <Typography variant="body-sm" muted className="mt-1">
                  Kolory Light/Dark, płynna typografia clamp(), warstwowe cienie
                  i koncentryczne zaokrąglenia.
                </Typography>
              </div>
            ),
          },
          {
            id: "motion",
            label: "Gesty & Ruch",
            badge: "0-dep",
            content: (
              <div className="rounded-[16px] border border-[var(--stage-border)] bg-[var(--stage-card)] p-4">
                <Typography variant="h4">Natywny CSS + Pointer Events</Typography>
                <Typography variant="body-sm" muted className="mt-1">
                  Zero ciężkich bibliotek animacyjnych — tylko transform,
                  opacity, clip-path i 1:1 tracking.
                </Typography>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

export function FloatingNavbarDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="relative h-[340px] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-[var(--stage-border)] bg-[var(--stage-bg)]"
    >
      <FloatingNavbar
        scrollContainerRef={scrollRef}
        brand="Wzrost Studio"
        links={[
          { label: "Realizacje", href: "#work" },
          { label: "Usługi", href: "#services" },
          { label: "Proces", href: "#process" },
        ]}
        ctaLabel="Wycena"
      />

      <div className="space-y-4 px-5 pb-12 pt-8">
        <div className="rounded-[14px] border border-[var(--stage-border)] bg-[var(--stage-card)] p-5">
          <Typography variant="eyebrow" muted>
            Przewiń to okno w dół i w górę ↓
          </Typography>
          <Typography variant="h3" className="mt-1.5">
            Pasek chowa się przy scrollu w dół i wraca przy ruchu w górę.
          </Typography>
          <Typography variant="body-sm" muted className="mt-1.5">
            Używa pasywnego listenera scrolla i czystego translateY na GPU.
          </Typography>
        </div>

        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="rounded-[14px] border border-[var(--stage-border)] bg-[var(--stage-card)]/70 p-5"
          >
            <div className="font-mono text-[11px] text-[var(--stage-muted)]">
              Sekcja 0{n}
            </div>
            <div className="mt-1 text-sm font-medium">
              Przykładowa treść strony — scrolluj dalej w dół, potem lekko w
              górę.
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScrollProgressDemo({ showBadge }: { showBadge: boolean }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="relative h-[340px] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-[var(--stage-border)] bg-[var(--stage-bg)]"
    >
      <ScrollProgressBar
        scrollContainerRef={scrollRef}
        showBadge={showBadge}
      />

      <article className="space-y-4 px-6 pb-8 pt-6">
        <Typography variant="eyebrow" muted>
          Artykuł • Przewiń w dół
        </Typography>
        <Typography variant="h3">
          Jak budować strony z wynikiem 99/100 w Lighthouse
        </Typography>
        {[
          "Zamiast ładować ciężkie runtime'y animacyjne, opieramy wejścia i mikrointerakcje na natywnym CSS (transform, opacity, clip-path) oraz funkcji linear() dla sprężyn.",
          "Pasek postępu u góry tej ramki zapisuje transform: scaleX(...) bezpośrednio w requestAnimationFrame — bez żadnego re-renderu Reacta przy przewijaniu.",
          "Okrągły wskaźnik procentowy w prawym dolnym rogu korzysta z tabular-nums, więc liczby od 0% do 100% nigdy nie skaczą w poziomie.",
          "Koncentryczne zaokrąglenia (R_wew = R_zew − padding) sprawiają, że zagnieżdżone karty i przyciski zawsze optycznie do siebie pasują.",
          "Gesty na mobile (Bottom Sheet, Drawer, Slider) działają 1:1 z palcem podczas ciągnięcia i oddają kontrolę fizyce dopiero po puszczeniu.",
        ].map((paragraph, i) => (
          <Typography key={i} variant="body-sm" muted>
            {paragraph}
          </Typography>
        ))}
      </article>
    </div>
  );
}

export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [lastCommand, setLastCommand] = useState("Brak wybranej komendy");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setOpen(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <PrimaryButton variant="outline" onClick={() => setOpen(true)}>
        <span>Otwórz paletę komend</span>
        <kbd className="rounded border border-[var(--stage-border)] px-1.5 py-0.5 font-mono text-[10px]">
          ⌘K
        </kbd>
      </PrimaryButton>
      <span className="font-mono text-[11px] text-[var(--stage-muted)]">
        {lastCommand}
      </span>

      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        contained
        items={[
          {
            id: "nav-home",
            label: "Przejdź do strony głównej",
            section: "Nawigacja",
            shortcut: "G H",
            onSelect: () => setLastCommand("Wykonano: Strona główna"),
          },
          {
            id: "nav-work",
            label: "Otwórz realizacje (Case Studies)",
            section: "Nawigacja",
            shortcut: "G W",
            onSelect: () => setLastCommand("Wykonano: Realizacje"),
          },
          {
            id: "act-copy",
            label: "Kopiuj tokeny CSS",
            section: "Akcje",
            shortcut: "⌘C",
            onSelect: () => setLastCommand("Wykonano: Skopiowano tokeny"),
          },
          {
            id: "act-theme",
            label: "Przełącz motyw Light / Dark",
            section: "Akcje",
            shortcut: "⌘J",
            onSelect: () => setLastCommand("Wykonano: Zmiana motywu"),
          },
        ]}
      />
    </div>
  );
}

export function MegaMenuDemo({
  variant,
}: {
  variant: "merged" | "detached";
}) {
  return (
    <div className="flex flex-col items-center pb-56 pt-2">
      <MegaMenu
        variant={variant}
        sections={[
          {
            id: "produkt",
            label: "Produkt",
            width: 420,
            content: (
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  {
                    title: "Design System",
                    desc: "Tokeny kolorów, cieni i typografii",
                  },
                  {
                    title: "Komponenty UI",
                    desc: "Gotowe bloki bez zewnętrznych paczek",
                  },
                  {
                    title: "Gesty 1:1",
                    desc: "Bottom Sheet, Drawer i slajdery mobile",
                  },
                  {
                    title: "Animacje CSS",
                    desc: "Natywne linear() sprężyny 60/120 fps",
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="rounded-[12px] p-2.5 text-left transition-colors hover:bg-zinc-950/5 dark:hover:bg-white/8 cursor-pointer"
                  >
                    <div className="text-xs font-semibold">{item.title}</div>
                    <div className="mt-0.5 text-[11px] text-[var(--stage-muted)]">
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>
            ),
          },
          {
            id: "rozwiazania",
            label: "Rozwiązania",
            width: 310,
            content: (
              <div className="space-y-1">
                {[
                  { title: "Landing Pages", desc: "Wysoka konwersja i 99/100 LCP" },
                  { title: "Aplikacje SaaS", desc: "Szybkie panele i formularze" },
                  { title: "Portfolio Agencyjne", desc: "Mikro-interakcje i motion" },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="flex w-full flex-col rounded-[12px] px-3 py-2 text-left transition-colors hover:bg-zinc-950/5 dark:hover:bg-white/8 cursor-pointer"
                  >
                    <span className="text-xs font-semibold">{item.title}</span>
                    <span className="text-[11px] text-[var(--stage-muted)]">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            ),
          },
          {
            id: "zasoby",
            label: "Zasoby",
            width: 260,
            content: (
              <div className="rounded-[12px] bg-[var(--stage-card-nested)] p-3.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted)]">
                  Wzrost Studio
                </span>
                <div className="mt-1 text-sm font-semibold">
                  Checklista 80+ komponentów
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--stage-muted)]">
                  Zbudowana bez ciężkich bibliotek animacyjnych.
                </p>
              </div>
            ),
          },
        ]}
      />
      <p className="mt-4 text-xs text-[var(--stage-muted)]">
        Najedź na „Produkt”, „Rozwiązania” i „Zasoby” — panel płynnie zmienia
        rozmiar i kierunek treści.
      </p>
    </div>
  );
}

export function MobileMenuDemo() {
  return (
    <MobileMenu
      contained
      brand="Wzrost Studio"
      links={[
        { label: "Realizacje", tag: "01" },
        { label: "Usługi", tag: "02" },
        { label: "Proces", tag: "03" },
        { label: "Kontakt", tag: "04" },
      ]}
      ctaLabel="Umów rozmowę"
    />
  );
}

export function BreadcrumbsDemo({ maxVisible }: { maxVisible: number }) {
  const [clicked, setClicked] = useState("OTP Code Input");

  return (
    <div className="flex flex-col items-center gap-4">
      <Breadcrumbs
        maxVisible={maxVisible}
        onNavigate={(item) => setClicked(item.label)}
        items={[
          { label: "Wzrost Studio" },
          { label: "Biblioteka UI" },
          { label: "Faza 1" },
          { label: "Formularze" },
          { label: "OTP Code Input" },
        ]}
      />
      <p className="text-xs text-[var(--stage-muted)]">
        Kliknij „•••”, aby płynnie rozwinąć ukryte poziomy • Aktywny:{" "}
        <span className="font-medium text-[var(--stage-fg)]">{clicked}</span>
      </p>
    </div>
  );
}

export function MacDockDemo() {
  const [active, setActive] = useState("home");

  return (
    <div className="flex flex-col items-center gap-6 pt-12">
      <MacDock
        activeId={active}
        onSelect={setActive}
        items={[
          { id: "home", label: "Start", icon: <Home className="h-5 w-5" /> },
          {
            id: "explore",
            label: "Katalog",
            icon: <Compass className="h-5 w-5" />,
          },
          {
            id: "layers",
            label: "Tokeny",
            icon: <Layers className="h-5 w-5" />,
          },
          {
            id: "projects",
            label: "Projekty",
            icon: <FolderKanban className="h-5 w-5" />,
          },
          {
            id: "motion",
            label: "Animacje",
            icon: <Sparkles className="h-5 w-5" />,
          },
          {
            id: "chat",
            label: "Kontakt",
            icon: <MessageSquare className="h-5 w-5" />,
          },
          {
            id: "settings",
            label: "Ustawienia",
            icon: <Settings className="h-5 w-5" />,
          },
        ]}
      />
      <p className="text-xs text-[var(--stage-muted)]">
        Przesuń kursorem wzdłuż docka — krzywa Gaussa 120 fps bez re-renderów
        Reacta.
      </p>
    </div>
  );
}
