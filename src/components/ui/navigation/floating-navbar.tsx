"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { cn } from "@/lib/cn";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FloatingNavbarProps {
  brand?: string;
  links: NavLinkItem[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  /** Optional scroll container ref (defaults to window) */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function FloatingNavbar({
  brand = "Wzrost",
  links,
  ctaLabel = "Wycena",
  onCtaClick,
  scrollContainerRef,
  className,
}: FloatingNavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState(links[0]?.label ?? "");
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const lastYRef = useRef(0);
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const measureIndicator = useCallback(() => {
    const activeEl = linkRefs.current.get(activeLink);
    if (!activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeLink]);

  useEffect(() => {
    measureIndicator();
    const ro = new ResizeObserver(measureIndicator);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measureIndicator, links]);

  useEffect(() => {
    const target = scrollContainerRef?.current ?? window;

    const getScrollY = () =>
      scrollContainerRef?.current
        ? scrollContainerRef.current.scrollTop
        : window.scrollY;

    const onScroll = () => {
      const y = getScrollY();
      const delta = y - lastYRef.current;

      setScrolled(y > 24);

      if (y < 48) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastYRef.current = y;
    };

    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [scrollContainerRef]);

  return (
    <header
      className={cn(
        "sticky top-3 z-30 mx-auto flex w-full max-w-xl justify-center px-3 transition-[opacity,translate] duration-360 ease-[var(--ui-ease-out-expo)] will-change-[translate,opacity]",
        hidden
          ? "-translate-y-[140%] opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100 pointer-events-auto",
        className
      )}
    >
      {/* Concentric pill: outer rounded-full + p-1.5 -> inner buttons rounded-full */}
      <nav
        aria-label="Nawigacja główna"
        className={cn(
          "ui-border-gradient flex w-full items-center justify-between gap-2 rounded-full p-1.5 pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          scrolled
            ? "ui-elevation-md bg-[var(--stage-card,var(--surface))]/88 backdrop-blur-md"
            : "ui-elevation-xs bg-[var(--stage-card,var(--surface))]/70 backdrop-blur-sm"
        )}
      >
        <span className="text-sm font-semibold tracking-tight">{brand}</span>

        <ul
          ref={listRef}
          className="relative hidden items-center gap-0.5 sm:flex"
        >
          {/* Sliding pill indicator identical to AnimatedTabs */}
          {indicator.ready && (
            <span
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-zinc-950/8 transition-[transform,width] duration-340 ease-[var(--ui-ease-spring-snappy)] will-change-transform dark:bg-white/12"
            />
          )}

          {links.map((link) => {
            const active = activeLink === link.label;
            return (
              <li key={link.label}>
                <button
                  ref={(el) => {
                    if (el) linkRefs.current.set(link.label, el);
                    else linkRefs.current.delete(link.label);
                  }}
                  type="button"
                  onClick={() => setActiveLink(link.label)}
                  className={cn(
                    "relative z-10 min-h-9 rounded-full px-3 text-xs font-medium transition-colors duration-200 cursor-pointer",
                    active
                      ? "text-[var(--stage-fg,var(--foreground))]"
                      : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-[var(--stage-fg,var(--foreground))]"
                  )}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        <PrimaryButton size="sm" onClick={onCtaClick} className="min-h-9 px-4">
          {ctaLabel}
        </PrimaryButton>
      </nav>
    </header>
  );
}
