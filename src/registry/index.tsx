"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  Bookmark,
  Heart,
  Layers,
  Share2,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import { FadeIn, type FadeDirection } from "@/components/ui/motion/fade-in";
import { ScaleIn } from "@/components/ui/motion/scale-in";
import { StaggerContainer, StaggerItem } from "@/components/ui/motion/stagger";
import { MaskReveal } from "@/components/ui/motion/scroll-reveal";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import {
  SlideFillButton,
  type FillDirection,
} from "@/components/ui/buttons/slide-fill-button";
import { TactileButton } from "@/components/ui/buttons/tactile-button";
import { CopyButton } from "@/components/ui/buttons/copy-button";
import { IconButton } from "@/components/ui/buttons/icon-button";
import { SpringToggle } from "@/components/ui/buttons/spring-toggle";
import { MagneticButton } from "@/components/ui/buttons/magnetic-button";
import { ShimmerButton } from "@/components/ui/buttons/shimmer-button";
import {
  StatefulButton,
  type ButtonState,
} from "@/components/ui/buttons/stateful-button";
import { TypographySpecimen } from "@/components/playground/typography-specimen";
import { ElevationSpecimen } from "@/components/playground/elevation-specimen";
import {
  BottomSheetDemo,
  DialogDemo,
  DrawerDemo,
  DropdownDemo,
  TooltipDemo,
} from "@/components/playground/overlay-demos";
import {
  AutoResizeTextareaDemo,
  ChoiceControlsDemo,
  ComboboxDemo,
  DateRangePickerDemo,
  FileDropzoneDemo,
  FloatingInputDemo,
  MultiStepWizardDemo,
  OtpInputDemo,
  RangeSliderDemo,
  SearchInputDemo,
} from "@/components/playground/form-demos";
import {
  AnimatedTabsDemo,
  BreadcrumbsDemo,
  CommandPaletteDemo,
  FloatingNavbarDemo,
  MacDockDemo,
  MegaMenuDemo,
  MobileMenuDemo,
  ScrollProgressDemo,
} from "@/components/playground/navigation-demos";
import {
  EmptyStateDemo,
  ProgressDemo,
  SkeletonDemo,
  StatusBadgeDemo,
  ToastStackDemo,
} from "@/components/playground/feedback-demos";
import {
  BentoGridDemo,
  ExpandableCardDemo,
  GlassCardDemo,
  SpotlightCardDemo,
  StickyStackCardsDemo,
  TiltCardDemo,
} from "@/components/playground/card-demos";
import {
  InfiniteMarqueeDemo,
  OdometerDemo,
  ScrollTextHighlightDemo,
  TextScrambleDemo,
  WordFlipDemo,
} from "@/components/playground/text-demos";
import {
  BeforeAfterDemo,
  LightboxGalleryDemo,
  ParallaxImageDemo,
  PhysicsCarouselDemo,
  VideoShowcaseDemo,
} from "@/components/playground/media-demos";
import { HeroAurora } from "@/components/ui/sections/hero-aurora";
import { HeroInteractiveGrid } from "@/components/ui/sections/hero-interactive-grid";
import { HeroSplitScreen } from "@/components/ui/sections/hero-split-screen";
import { HeroVideoScroll } from "@/components/ui/sections/hero-video-scroll";
import { LogoWallSection } from "@/components/ui/sections/logo-wall-section";
import { TestimonialsWallSection } from "@/components/ui/sections/testimonials-wall-section";
import { PricingSection } from "@/components/ui/sections/pricing-section";
import { ComparisonTableSection } from "@/components/ui/sections/comparison-table-section";
import { ScrollTimelineSection } from "@/components/ui/sections/scroll-timeline-section";
import { FaqAccordionSection } from "@/components/ui/sections/faq-accordion-section";
import { StickyHowItWorksSection } from "@/components/ui/sections/sticky-how-it-works-section";
import { BigCtaFooterSection } from "@/components/ui/sections/big-cta-footer-section";
import {
  AnimatedChartsDemo,
  CustomCursorDemo,
  DataTableDemo,
  DragToReorderDemo,
  HorizontalScrollDemo,
  KpiCardsDemo,
  MagneticWrapperDemo,
  ParallaxLayerDemo,
  ScrollRevealDemo,
  SmoothScrollDemo,
  ViewTransitionDemo,
} from "@/components/playground/phase4-demos";
import {
  QualityConcentricLab,
  QualityMotionGesturesLab,
  QualityStatesA11yLab,
} from "@/components/playground/quality-standard-lab";
import { CollapsibleSidebar } from "@/components/ui/saas/collapsible-sidebar";
import { NotificationCenter } from "@/components/ui/saas/notification-center";
import { FilterBar } from "@/components/ui/saas/filter-bar";
import { OnboardingChecklist } from "@/components/ui/saas/onboarding-checklist";
import { AuthCard } from "@/components/ui/saas/auth-card";
import { TeamRolesManager } from "@/components/ui/saas/team-roles-manager";
import { ApiKeysManager } from "@/components/ui/saas/api-keys-manager";
import { HoldToConfirm } from "@/components/ui/saas/hold-to-confirm";
import { KanbanBoard } from "@/components/ui/crm/kanban-board";
import { RecordInspector } from "@/components/ui/crm/record-inspector";
import { ActivityFeed } from "@/components/ui/crm/activity-feed";
import { InlineEditableDemo } from "@/components/ui/crm/inline-editable-field";
import { AvatarStackPicker } from "@/components/ui/crm/avatar-stack-picker";
import { SplitInbox } from "@/components/ui/crm/split-inbox";
import { UsageQuotaCard } from "@/components/ui/saas/usage-quota-card";
import { BillingInvoicesPanel } from "@/components/ui/saas/billing-invoices-panel";
import { SettingsMatrix } from "@/components/ui/saas/settings-matrix";
import { ScheduleWeekGrid } from "@/components/ui/crm/schedule-week-grid";
import { ActivityHeatmap } from "@/components/ui/crm/activity-heatmap";
import { ConversionFunnel } from "@/components/ui/crm/conversion-funnel";
import { TreeView } from "@/components/ui/crm/tree-view";
import { CrmDashboardTemplate } from "@/components/ui/templates/crm-dashboard-template";
import { CrmPipelineWorkspace } from "@/components/ui/templates/crm-pipeline-workspace";
import { SaasSettingsHub } from "@/components/ui/templates/saas-settings-hub";
import type { SpotlightTone } from "@/components/ui/cards/spotlight-card";
import type { FormAccent } from "@/components/ui/forms/accent";
import type { PlaygroundItem } from "@/registry/types";

const FORM_ACCENT_CONTROL = {
  type: "select" as const,
  key: "accent",
  label: "Kolor akcentu",
  defaultValue: "mono",
  options: [
    { label: "Mono", value: "mono" },
    { label: "Blue", value: "blue" },
    { label: "Emerald", value: "emerald" },
    { label: "Amber", value: "amber" },
  ],
};

function SpringToggleDemo({
  size,
  accent,
  disabled,
}: {
  size: "sm" | "md" | "lg";
  accent: "mono" | "indigo" | "emerald";
  disabled: boolean;
}) {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4">
      <SpringToggle
        checked={checked}
        onChange={setChecked}
        size={size}
        accent={accent}
        disabled={disabled}
        label={checked ? "Animacje włączone" : "Animacje wyłączone"}
      />
      <p className="text-xs text-[var(--stage-muted)]">
        Przytrzymaj przycisk myszy / palec, żeby poczuć rozciągnięcie (squash &
        stretch)
      </p>
    </div>
  );
}

function StatefulButtonDemo({
  forcedState,
  outcome,
}: {
  forcedState: string;
  outcome: string;
}) {
  const [liveState, setLiveState] = useState<ButtonState>("idle");

  useEffect(() => {
    if (forcedState !== "interactive") {
      setLiveState(forcedState as ButtonState);
    } else {
      setLiveState("idle");
    }
  }, [forcedState]);

  const handleClick = () => {
    if (forcedState !== "interactive") return;
    if (liveState !== "idle") return;

    setLiveState("loading");
    window.setTimeout(() => {
      setLiveState(outcome === "error" ? "error" : "success");
      window.setTimeout(() => {
        setLiveState("idle");
      }, 1800);
    }, 1100);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <StatefulButton state={liveState} onClick={handleClick} />
      <p className="text-xs text-[var(--stage-muted)]">
        {forcedState === "interactive"
          ? "Kliknij przycisk, aby uruchomić pełną sekwencję stanów"
          : `Podgląd wymuszonego stanu: ${forcedState}`}
      </p>
    </div>
  );
}

export const REGISTRY_ITEMS: PlaygroundItem[] = [
  {
    id: "typography-scale",
    name: "Skala typografii",
    category: "Fundamenty systemu",
    priority: "P1",
    description:
      "Płynna skala typograficzna (clamp + rem, text-wrap: balance/pretty, optyczny tracking i tabular-nums) gotowa pod każdy projekt.",
    filePath: "src/components/ui/foundations/typography.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "mode",
        label: "Tryb podglądu",
        defaultValue: "scale",
        options: [
          { label: "Skala (Specimen)", value: "scale" },
          { label: "Kompozycja", value: "editorial" },
          { label: "Tabular Nums", value: "tabular" },
        ],
      },
      {
        type: "select",
        key: "align",
        label: "Wyrównanie",
        defaultValue: "left",
        options: [
          { label: "Do lewej", value: "left" },
          { label: "Do środka", value: "center" },
        ],
      },
      {
        type: "boolean",
        key: "showSpecs",
        label: "Pokaż tokeny i parametry",
        defaultValue: true,
      },
    ],
    code: `/* globals.css — Fluid Typography Tokens (WCAG 200% zoom safe) */
:root {
  --type-display: clamp(2.5rem, 1.8rem + 3vw, 4.5rem);
  --type-h1: clamp(2rem, 1.55rem + 1.9vw, 3.25rem);
  --type-h2: clamp(1.625rem, 1.35rem + 1.15vw, 2.375rem);
  --type-h3: clamp(1.25rem, 1.1rem + 0.65vw, 1.625rem);
  --type-h4: clamp(1.0625rem, 1rem + 0.3vw, 1.25rem);
  --type-lead: clamp(1.0625rem, 1rem + 0.25vw, 1.25rem);
  --type-body: 1rem;
  --type-body-sm: 0.875rem;
  --type-label: 0.8125rem;
  --type-eyebrow: 0.75rem;
  --type-caption: 0.75rem;
  --type-metric: clamp(1.75rem, 1.4rem + 1.5vw, 2.75rem);
}

/* typography.tsx — 0-dependency Server Component */
import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TypographyVariant =
  | "display" | "h1" | "h2" | "h3" | "h4"
  | "lead" | "body" | "body-sm"
  | "eyebrow" | "label" | "caption" | "metric";

const DEFAULT_TAG: Record<TypographyVariant, ElementType> = {
  display: "h1", h1: "h1", h2: "h2", h3: "h3", h4: "h4",
  lead: "p", body: "p", "body-sm": "p",
  eyebrow: "span", label: "span", caption: "span", metric: "span",
};

export function Typography({
  variant = "body",
  as,
  muted = false,
  tabular = false,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  variant?: TypographyVariant;
  as?: ElementType;
  muted?: boolean;
  tabular?: boolean;
  children: ReactNode;
}) {
  const Component = as ?? DEFAULT_TAG[variant];
  return (
    <Component
      className={cn(
        \`type-\${variant}\`,
        muted && "text-foreground-muted",
        tabular && "tabular-nums",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}`,
    render: ({ values }) => (
      <TypographySpecimen
        mode={values.mode as "scale" | "editorial" | "tabular"}
        showSpecs={Boolean(values.showSpecs)}
        align={values.align as "left" | "center"}
      />
    ),
  },
  {
    id: "elevation-borders",
    name: "Cienie, ramki i rogi",
    category: "Fundamenty systemu",
    priority: "P1",
    description:
      "Warstwowe cienie Light/Dark, 1px ramki gradientowe (mask-composite) oraz automatyczne koncentryczne zaokrąglenia (R_wew = R_zew − padding).",
    filePath: "src/components/ui/foundations/surface.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "mode",
        label: "Tryb podglądu",
        defaultValue: "concentric",
        options: [
          { label: "Koncentryczne rogi", value: "concentric" },
          { label: "Cienie (Elevation)", value: "shadows" },
          { label: "Ramki 1px", value: "borders" },
        ],
      },
      {
        type: "range",
        key: "radius",
        label: "Promień zewnętrzny (R)",
        min: 12,
        max: 32,
        step: 2,
        unit: "px",
        defaultValue: 20,
      },
      {
        type: "range",
        key: "padding",
        label: "Odstęp (Padding)",
        min: 4,
        max: 20,
        step: 2,
        unit: "px",
        defaultValue: 12,
      },
    ],
    code: `/* globals.css — 1px Gradient Border + Concentric Radius */
.ui-border-gradient {
  position: relative;
}
.ui-border-gradient::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    180deg,
    var(--ui-border-grad-top, rgba(255, 255, 255, 0.24)) 0%,
    var(--ui-border-grad-mid, rgba(255, 255, 255, 0.08)) 48%,
    var(--ui-border-grad-bot, rgba(255, 255, 255, 0.03)) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

.ui-concentric {
  border-radius: var(--ui-radius-outer, 16px);
  padding: var(--ui-radius-pad, 12px);
}
.ui-concentric-inner {
  border-radius: max(4px, calc(var(--ui-radius-outer, 16px) - var(--ui-radius-pad, 12px)));
}

/* surface.tsx — 0-dependency Server Component */
export function Surface({
  children,
  elevation = "sm",
  border = "gradient",
  radius = 20,
  padding = 12,
}: {
  children: React.ReactNode;
  elevation?: "none" | "xs" | "sm" | "md" | "lg";
  border?: "none" | "hairline" | "gradient" | "specular";
  radius?: number;
  padding?: number;
}) {
  return (
    <div
      style={{
        "--ui-radius-outer": \`\${radius}px\`,
        "--ui-radius-pad": \`\${padding}px\`,
      } as React.CSSProperties}
      className={\`ui-concentric ui-elevation-\${elevation} \${border === "gradient" ? "ui-border-gradient" : ""}\`}
    >
      {children}
    </div>
  );
}

export function SurfaceInner({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={\`ui-concentric-inner \${className ?? ""}\`}>{children}</div>;
}`,
    render: ({ values }) => (
      <ElevationSpecimen
        mode={values.mode as "shadows" | "borders" | "concentric"}
        radius={Number(values.radius)}
        padding={Number(values.padding)}
      />
    ),
  },
  {
    id: "primary-button",
    name: "Primary Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Bazowy przycisk CTA z górnym refleksem, hover-liftem tylko na urządzeniach z kursorem (hover: hover), wciśnięciem active:scale i ergonomią dotyku ≥ 44 px.",
    filePath: "src/components/ui/buttons/primary-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Wariant",
        defaultValue: "solid",
        options: [
          { label: "Solid", value: "solid" },
          { label: "Secondary", value: "secondary" },
          { label: "Outline", value: "outline" },
          { label: "Ghost", value: "ghost" },
        ],
      },
      {
        type: "select",
        key: "size",
        label: "Rozmiar",
        defaultValue: "md",
        options: [
          { label: "SM", value: "sm" },
          { label: "MD", value: "md" },
          { label: "LG", value: "lg" },
        ],
      },
      {
        type: "boolean",
        key: "disabled",
        label: "Stan disabled",
        defaultValue: false,
      },
    ],
    code: `import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function PrimaryButton({
  children,
  variant = "solid",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "solid" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}) {
  return (
    <button
      type="button"
      className={cn(
        "ui-hover-lift inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.97] cursor-pointer disabled:pointer-events-none disabled:opacity-45",
        size === "sm" && "min-h-10 px-4 text-xs",
        size === "md" && "min-h-11 px-5 text-sm",
        size === "lg" && "min-h-12 px-7 text-base",
        variant === "solid" && "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950",
        variant === "secondary" && "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100",
        variant === "outline" && "border border-zinc-300 dark:border-zinc-700",
        variant === "ghost" && "hover:bg-zinc-950/6 dark:hover:bg-white/10",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}`,
    render: ({ values }) => (
      <PrimaryButton
        variant={values.variant as "solid" | "secondary" | "outline" | "ghost"}
        size={values.size as "sm" | "md" | "lg"}
        disabled={Boolean(values.disabled)}
      >
        <span>Umów bezpłatną konsultację</span>
        <ArrowRight className="h-4 w-4" />
      </PrimaryButton>
    ),
  },
  {
    id: "slide-fill-button",
    name: "Slide Fill Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Przycisk z płynnym, przerwalnym wypełnieniem tła na GPU (translate3d) wjeżdżającym z wybranego kierunku.",
    filePath: "src/components/ui/buttons/slide-fill-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "direction",
        label: "Kierunek wypełnienia",
        defaultValue: "bottom",
        options: [
          { label: "Z dołu", value: "bottom" },
          { label: "Z góry", value: "top" },
          { label: "Z lewej", value: "left" },
          { label: "Z prawej", value: "right" },
        ],
      },
      {
        type: "select",
        key: "accent",
        label: "Akcent",
        defaultValue: "mono",
        options: [
          { label: "Mono", value: "mono" },
          { label: "Indigo", value: "indigo" },
          { label: "Emerald", value: "emerald" },
        ],
      },
    ],
    code: `import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

const ORIGIN = {
  bottom: "translate-y-full group-hover:translate-y-0",
  top: "-translate-y-full group-hover:translate-y-0",
  left: "-translate-x-full group-hover:translate-x-0",
  right: "translate-x-full group-hover:translate-x-0",
} as const;

export function SlideFillButton({
  children,
  direction = "bottom",
  accent = "mono",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  direction?: keyof typeof ORIGIN;
  accent?: "mono" | "indigo" | "emerald";
}) {
  return (
    <button
      type="button"
      className={cn(
        "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-2.5 text-sm font-medium transition-colors duration-300 active:scale-[0.97] cursor-pointer",
        accent === "mono" && "border-zinc-900/20 text-zinc-950 hover:text-white dark:border-white/20 dark:text-white dark:hover:text-zinc-950",
        accent === "indigo" && "border-indigo-500/40 text-indigo-600 hover:text-white dark:text-indigo-300",
        accent === "emerald" && "border-emerald-500/40 text-emerald-700 hover:text-white dark:text-emerald-300",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full transition-transform duration-350 ease-[var(--ui-ease-out-expo)] will-change-transform",
          ORIGIN[direction],
          accent === "mono" && "bg-zinc-950 dark:bg-white",
          accent === "indigo" && "bg-indigo-600",
          accent === "emerald" && "bg-emerald-600"
        )}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}`,
    render: ({ values }) => (
      <SlideFillButton
        direction={values.direction as FillDirection}
        accent={values.accent as "mono" | "indigo" | "emerald"}
      >
        <span>Zobacz realizacje</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </SlideFillButton>
    ),
  },
  {
    id: "tactile-button",
    name: "Tactile 3D Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P2",
    description:
      "Fizyczny przycisk 3D z wyczuwalnym wciśnięciem klawisza i dynamicznym dolnym cieniem — 100% czysty CSS.",
    filePath: "src/components/ui/buttons/tactile-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "color",
        label: "Kolor",
        defaultValue: "indigo",
        options: [
          { label: "Indigo", value: "indigo" },
          { label: "Obsidian", value: "obsidian" },
          { label: "Emerald", value: "emerald" },
          { label: "Amber", value: "amber" },
        ],
      },
      {
        type: "range",
        key: "depth",
        label: "Głębokość skoku",
        min: 2,
        max: 7,
        step: 1,
        unit: "px",
        defaultValue: 4,
      },
    ],
    code: `/* globals.css */
.ui-tactile {
  transform: translate3d(0, 0, 0);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 var(--tactile-depth, 4px) 0 0 var(--tactile-lip);
  transition: transform 120ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 120ms cubic-bezier(0.16, 1, 0.3, 1);
}
.ui-tactile:active:not(:disabled) {
  transform: translate3d(0, var(--tactile-depth, 4px), 0);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), 0 0 0 0 var(--tactile-lip);
}`,
    render: ({ values }) => (
      <TactileButton
        color={values.color as "obsidian" | "indigo" | "emerald" | "amber"}
        depth={Number(values.depth)}
      >
        <span>Wciśnij mnie</span>
      </TactileButton>
    ),
  },
  {
    id: "copy-button",
    name: "Copy Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Przycisk kopiowania z mikro-animacją podmiany ikony (Copy → rysowany Check SVG) i dymkiem „Skopiowano!”.",
    filePath: "src/components/ui/buttons/copy-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Wariant",
        defaultValue: "pill",
        options: [
          { label: "Z etykietą (Pill)", value: "pill" },
          { label: "Sama ikona (Icon)", value: "icon" },
        ],
      },
      {
        type: "boolean",
        key: "showBubble",
        label: "Pokaż dymek nad przyciskiem",
        defaultValue: true,
      },
    ],
    code: `"use client";

import { useState } from "react";

export function CopyButton({ value, label = "Kopiuj link" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={handleCopy} className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium active:scale-[0.96] cursor-pointer">
      {copied ? "Skopiowano!" : label}
    </button>
  );
}`,
    render: ({ values }) => (
      <CopyButton
        value="https://wzroststudio.pl"
        variant={values.variant as "pill" | "icon"}
        showBubble={Boolean(values.showBubble)}
      />
    ),
  },
  {
    id: "icon-button",
    name: "Icon Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Przycisk ikony z niewidzialnym obszarem dotyku ≥ 44×44 px, okrągłym podświetleniem i czysto CSS-owym tooltipem.",
    filePath: "src/components/ui/buttons/icon-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Wariant",
        defaultValue: "subtle",
        options: [
          { label: "Subtle", value: "subtle" },
          { label: "Outline", value: "outline" },
          { label: "Ghost", value: "ghost" },
        ],
      },
      {
        type: "select",
        key: "tooltipPosition",
        label: "Pozycja tooltipu",
        defaultValue: "top",
        options: [
          { label: "Góra", value: "top" },
          { label: "Dół", value: "bottom" },
        ],
      },
      {
        type: "select",
        key: "size",
        label: "Rozmiar wizualny",
        defaultValue: "md",
        options: [
          { label: "SM (36px + hitbox 44px)", value: "sm" },
          { label: "MD (44px)", value: "md" },
        ],
      },
    ],
    code: `import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function IconButton({
  children,
  label,
  tooltipPosition = "top",
  variant = "subtle",
  size = "md",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  label: string;
  tooltipPosition?: "top" | "bottom";
  variant?: "ghost" | "subtle" | "outline";
  size?: "sm" | "md";
}) {
  return (
    <span className="group/icon relative inline-flex items-center justify-center">
      <button
        type="button"
        aria-label={label}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full transition-all active:scale-[0.92] before:absolute before:-inset-1 before:content-[''] cursor-pointer",
          size === "sm" ? "h-9 w-9" : "h-11 w-11",
          variant === "subtle" && "bg-zinc-950/6 hover:bg-zinc-950/12 dark:bg-white/8 dark:hover:bg-white/16"
        )}
        {...props}
      >
        {children}
      </button>
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 scale-95 transition-all group-hover/icon:opacity-100 group-hover/icon:scale-100 group-focus-within/icon:opacity-100 dark:bg-white dark:text-zinc-950",
          tooltipPosition === "top" ? "bottom-full mb-2" : "top-full mt-2"
        )}
      >
        {label}
      </span>
    </span>
  );
}`,
    render: ({ values }) => (
      <div className="flex items-center gap-3">
        {[
          { label: "Polub projekt", icon: Heart },
          { label: "Zapisz na później", icon: Bookmark },
          { label: "Udostępnij", icon: Share2 },
          { label: "Powiadomienia", icon: Bell },
        ].map(({ label, icon: Icon }) => (
          <IconButton
            key={label}
            label={label}
            variant={values.variant as "ghost" | "subtle" | "outline"}
            tooltipPosition={values.tooltipPosition as "top" | "bottom"}
            size={values.size as "sm" | "md"}
          >
            <Icon className="h-4 w-4" />
          </IconButton>
        ))}
      </div>
    ),
  },
  {
    id: "spring-toggle",
    name: "Spring Toggle",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Przełącznik z fizyką sprężyny (CSS linear()) i subtelnym rozciągnięciem kulki (squash & stretch) podczas przyciśnięcia.",
    filePath: "src/components/ui/buttons/spring-toggle.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "accent",
        label: "Kolor aktywny",
        defaultValue: "indigo",
        options: [
          { label: "Indigo", value: "indigo" },
          { label: "Emerald", value: "emerald" },
          { label: "Mono", value: "mono" },
        ],
      },
      {
        type: "select",
        key: "size",
        label: "Rozmiar",
        defaultValue: "md",
        options: [
          { label: "SM", value: "sm" },
          { label: "MD", value: "md" },
          { label: "LG", value: "lg" },
        ],
      },
      {
        type: "boolean",
        key: "disabled",
        label: "Stan disabled",
        defaultValue: false,
      },
    ],
    code: `"use client";

import { useState } from "react";

export function SpringToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}) {
  const [pressed, setPressed] = useState(false);
  const thumbWidth = pressed ? 28 : 22;
  const translateX = checked ? 24 - (pressed ? 6 : 0) : 0;

  return (
    <label className="inline-flex min-h-11 items-center gap-3 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        className={\`relative inline-flex h-7 w-[52px] items-center rounded-full p-[3px] transition-colors \${checked ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700"}\`}
      >
        <span
          style={{ width: \`\${thumbWidth}px\`, height: "22px", transform: \`translate3d(\${translateX}px, 0, 0)\` }}
          className="ui-toggle-thumb block rounded-full bg-white shadow-sm will-change-transform"
        />
      </button>
      {label && <span className="text-sm font-medium">{label}</span>}
    </label>
  );
}`,
    render: ({ values }) => (
      <SpringToggleDemo
        size={values.size as "sm" | "md" | "lg"}
        accent={values.accent as "mono" | "indigo" | "emerald"}
        disabled={Boolean(values.disabled)}
      />
    ),
  },
  {
    id: "magnetic-button",
    name: "Magnetic Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P2",
    description:
      "Przycisk z własną, lekką fizyką sprężyny (requestAnimationFrame) i paralaksą etykiety — zero bibliotek animacyjnych.",
    filePath: "src/components/ui/buttons/magnetic-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Wariant",
        defaultValue: "solid",
        options: [
          { label: "Solid", value: "solid" },
          { label: "Outline", value: "outline" },
          { label: "Glass", value: "glass" },
        ],
      },
      {
        type: "range",
        key: "strength",
        label: "Siła przyciągania",
        min: 0.1,
        max: 0.65,
        step: 0.05,
        defaultValue: 0.35,
      },
    ],
    code: `"use client";

import { useEffect, useRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function MagneticButton({
  children,
  strength = 0.35,
  variant = "solid",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  strength?: number;
  variant?: "solid" | "outline" | "glass";
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 });

  const startLoop = () => {
    if (rafRef.current !== null) return;
    const tick = () => {
      const cur = s.current;
      cur.vx = (cur.vx + (cur.tx - cur.x) * 0.16) * 0.72;
      cur.vy = (cur.vy + (cur.ty - cur.y) * 0.16) * 0.72;
      cur.x += cur.vx;
      cur.y += cur.vy;

      if (buttonRef.current) {
        buttonRef.current.style.transform = \`translate3d(\${cur.x.toFixed(2)}px, \${cur.y.toFixed(2)}px, 0)\`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = \`translate3d(\${(cur.x * 0.35).toFixed(2)}px, \${(cur.y * 0.35).toFixed(2)}px, 0)\`;
      }

      if (
        Math.abs(cur.tx - cur.x) < 0.05 &&
        Math.abs(cur.ty - cur.y) < 0.05 &&
        Math.abs(cur.vx) < 0.05 &&
        Math.abs(cur.vy) < 0.05
      ) {
        rafRef.current = null;
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  const onMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    s.current.tx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    s.current.ty = (e.clientY - (rect.top + rect.height / 2)) * strength;
    startLoop();
  };

  const onMouseLeave = () => {
    s.current.tx = 0;
    s.current.ty = 0;
    startLoop();
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors active:scale-[0.96] will-change-transform cursor-pointer",
        variant === "solid" && "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950",
        variant === "outline" && "border border-zinc-300 dark:border-zinc-700",
        variant === "glass" && "border border-white/20 bg-white/10 backdrop-blur-md",
        className
      )}
      {...props}
    >
      <span ref={labelRef} className="inline-flex items-center gap-2 will-change-transform">
        {children}
      </span>
    </button>
  );
}`,
    render: ({ values }) => (
      <div className="flex flex-col items-center gap-4">
        <MagneticButton
          variant={values.variant as "solid" | "outline" | "glass"}
          strength={Number(values.strength)}
        >
          <span>Porozmawiajmy o projekcie</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </MagneticButton>
        <p className="text-xs text-[var(--stage-muted)]">
          Najedź kursorem wokół przycisku — 100% natywny JS (0 KB bibliotek)
        </p>
      </div>
    ),
  },
  {
    id: "shimmer-button",
    name: "Shimmer Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Przycisk z promieniem połysku na czystym CSS (GPU transform), bez JavaScriptu i z pełnym wsparciem prefers-reduced-motion.",
    filePath: "src/components/ui/buttons/shimmer-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Kolor",
        defaultValue: "obsidian",
        options: [
          { label: "Obsidian", value: "obsidian" },
          { label: "Indigo", value: "indigo" },
          { label: "Emerald", value: "emerald" },
        ],
      },
      {
        type: "range",
        key: "duration",
        label: "Czas połysku",
        min: 1.2,
        max: 4.5,
        step: 0.2,
        unit: "s",
        defaultValue: 2.4,
      },
    ],
    code: `import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ShimmerButton({
  children,
  variant = "obsidian",
  shimmerDuration = 2.4,
  className,
  style,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "obsidian" | "indigo" | "emerald";
  shimmerDuration?: number;
}) {
  return (
    <button
      type="button"
      style={{ "--shimmer-duration": \`\${shimmerDuration}s\`, ...style } as CSSProperties}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] cursor-pointer",
        variant === "obsidian" && "border border-white/15 bg-gradient-to-b from-zinc-800 to-zinc-950",
        variant === "indigo" && "border border-indigo-400/30 bg-gradient-to-b from-indigo-500 to-indigo-600",
        variant === "emerald" && "border border-emerald-400/30 bg-gradient-to-b from-emerald-500 to-emerald-600",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
      <span className="ui-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}`,
    render: ({ values, speed }) => (
      <ShimmerButton
        variant={values.variant as "obsidian" | "indigo" | "emerald"}
        shimmerDuration={Number(values.duration) * speed}
      >
        <Sparkles className="h-4 w-4" />
        <span>Rozpocznij za darmo</span>
      </ShimmerButton>
    ),
  },
  {
    id: "stateful-button",
    name: "Stateful Button",
    category: "Przyciski i mikrointerakcje",
    priority: "P1",
    description:
      "Przycisk przechodzący między stanami (idle → loading → success / error) na czystym CSS i wbudowanym SVG — zero paczek ikon i animacji.",
    filePath: "src/components/ui/buttons/stateful-button.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "forcedState",
        label: "Tryb podglądu",
        defaultValue: "interactive",
        options: [
          { label: "Interaktywny", value: "interactive" },
          { label: "Idle", value: "idle" },
          { label: "Loading", value: "loading" },
          { label: "Success", value: "success" },
          { label: "Error", value: "error" },
        ],
      },
      {
        type: "select",
        key: "outcome",
        label: "Wynik po kliknięciu",
        defaultValue: "success",
        options: [
          { label: "Sukces", value: "success" },
          { label: "Błąd", value: "error" },
        ],
      },
    ],
    code: `"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonState = "idle" | "loading" | "success" | "error";

export function StatefulButton({
  state,
  onClick,
  idleLabel = "Zapisz zmiany",
  loadingLabel = "Zapisywanie...",
  successLabel = "Zapisano",
  errorLabel = "Błąd zapisu",
}: {
  state: ButtonState;
  onClick?: () => void;
  idleLabel?: ReactNode;
  loadingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={state === "loading"}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-11 min-w-[164px] items-center justify-center overflow-hidden rounded-full px-5 text-sm font-medium transition-[background-color,color,transform] duration-250 active:scale-[0.97] cursor-pointer",
        state === "idle" && "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950",
        state === "loading" && "bg-zinc-800 text-zinc-200 dark:bg-zinc-200 dark:text-zinc-900",
        state === "success" && "bg-emerald-600 text-white",
        state === "error" && "ui-error-shake bg-rose-600 text-white"
      )}
    >
      <span key={state} className="ui-state-enter inline-flex items-center gap-2 whitespace-nowrap">
        {state === "idle" && idleLabel}
        {state === "loading" && (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            {loadingLabel}
          </>
        )}
        {state === "success" && (
          <>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 13l4 4L19 7" className="ui-check-path" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {successLabel}
          </>
        )}
        {state === "error" && errorLabel}
      </span>
    </button>
  );
}`,
    render: ({ values }) => (
      <StatefulButtonDemo
        forcedState={String(values.forcedState)}
        outcome={String(values.outcome)}
      />
    ),
  },
  {
    id: "floating-input",
    name: "Floating Input + Walidacja",
    category: "Formularze i pola",
    priority: "P1",
    description:
      "Pole tekstowe z płynnie unoszącą się etykietą, stanem sukcesu (rysowany ptaszek) oraz walidacją (shake + płynnie wysuwany komunikat błędu).",
    filePath: "src/components/ui/forms/floating-input.tsx",
    dependencies: [],
    controls: [
      FORM_ACCENT_CONTROL,
      {
        type: "select",
        key: "state",
        label: "Stan walidacji",
        defaultValue: "interactive",
        options: [
          { label: "Interaktywny", value: "interactive" },
          { label: "Błąd (Shake)", value: "error" },
          { label: "Sukces", value: "success" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/forms/floating-input.tsx
// 0 zależności — czysty CSS :placeholder-shown + grid-rows expand + ui-error-shake

<FloatingInput
  label="Adres e-mail"
  type="email"
  accent="mono"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={error}
  success={isValid}
  helperText="Wyślemy wycenę w ciągu 24 godzin."
/>`,
    render: ({ values }) => (
      <FloatingInputDemo
        accent={values.accent as FormAccent}
        state={values.state as "interactive" | "error" | "success"}
      />
    ),
  },
  {
    id: "auto-resize-textarea",
    name: "Auto-Resize Textarea",
    category: "Formularze i pola",
    priority: "P1",
    description:
      "Pole wieloliniowe z płynną animacją rozsuwania wysokości (240ms ease-out-expo), koncentrycznymi rogami i licznikiem znaków tabular-nums.",
    filePath: "src/components/ui/forms/auto-resize-textarea.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/auto-resize-textarea.tsx
// Concentric: outer 16px - 8px padding = 8px inner textarea + płynna animacja wysokości

<AutoResizeTextarea
  label="Opisz krótko projekt"
  accent="mono"
  value={text}
  onChange={(e) => setText(e.target.value)}
  maxLength={280}
/>`,
    render: ({ values }) => (
      <AutoResizeTextareaDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "choice-controls",
    name: "Checkbox & Radio (SVG)",
    category: "Formularze i pola",
    priority: "P1",
    description:
      "Checkbox z rysowanym znacznikiem (SVG stroke-dashoffset) oraz Radio z kropką na natywnej sprężynie CSS linear().",
    filePath: "src/components/ui/forms/choice-controls.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/choice-controls.tsx
// 0 zależności — SVG path draw + CSS linear() spring + >= 44px touch target

<AnimatedCheckbox
  checked={checked}
  onChange={setChecked}
  accent="mono"
  label="Powiadomienia o nowych komponentach"
/>

<AnimatedRadioGroup
  name="plan"
  value={plan}
  onChange={setPlan}
  accent="mono"
  options={[{ value: "pro", label: "Strona + Design System" }]}
/>`,
    render: ({ values }) => (
      <ChoiceControlsDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "otp-input",
    name: "OTP Code Input",
    category: "Formularze i pola",
    priority: "P2",
    description:
      "6-cyfrowe pole kodu (123 · 123) z automatycznym przeskokiem, wklejaniem całego kodu, błędem (shake) i kaskadową animacją sukcesu.",
    filePath: "src/components/ui/forms/otp-input.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/otp-input.tsx
// 0 zależności — podział 123 · 123, wklejanie 6 cyfr, error shake + kaskadowy success

<OtpInput
  value={code}
  onChange={setCode}
  status={status} // "idle" | "success" | "error"
  accent="mono"
/>`,
    render: ({ values }) => (
      <OtpInputDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "range-slider",
    name: "Range Slider (1:1 Gest)",
    category: "Formularze i pola",
    priority: "P2",
    description:
      "Suwak z bezpośrednim trackingiem 1:1 (Pointer Events, touch-action: none), obsługą klawiatury i pływającą etykietą przechylającą się zgodnie z prędkością ruchu.",
    filePath: "src/components/ui/forms/range-slider.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/range-slider.tsx
// 0 zależności — 44px strefa dotyku, bezpośredni przechył tooltipu z prędkości ruchu

<RangeSlider
  label="Budżet projektu"
  accent="mono"
  value={budget}
  onChange={setBudget}
  min={4000}
  max={30000}
  step={500}
  unit=" zł"
/>`,
    render: ({ values }) => (
      <RangeSliderDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "combobox",
    name: "Combobox / Select",
    category: "Formularze i pola",
    priority: "P1",
    description:
      "Własna lista rozwijana z filtrowaniem na żywo, nawigacją klawiaturą (↑/↓/Enter/Esc), rysowanym ptaszkiem i koncentrycznymi rogami (16px → 10px).",
    filePath: "src/components/ui/forms/combobox.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/combobox.tsx
// 0 zależności — filtrowanie, nawigacja strzałkami, concentric 16px - 6px = 10px

<Combobox
  accent="mono"
  value={framework}
  onChange={setFramework}
  options={[
    { value: "nextjs", label: "Next.js (App Router)", meta: "React" },
    { value: "astro", label: "Astro", meta: "Static" },
  ]}
/>`,
    render: ({ values }) => (
      <ComboboxDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "search-input",
    name: "Search Input (Podpowiedzi)",
    category: "Formularze i pola",
    priority: "P2",
    description:
      "Rozwijane pole wyszukiwania z przyciskiem czyszczenia, listą podpowiedzi, podświetlaniem dopasowanych fraz i nawigacją klawiaturą.",
    filePath: "src/components/ui/forms/search-input.tsx",
    dependencies: [],
    controls: [
      FORM_ACCENT_CONTROL,
      {
        type: "boolean",
        key: "expandable",
        label: "Rozwijanie na focus",
        defaultValue: true,
      },
    ],
    code: `// Pełny kod w src/components/ui/forms/search-input.tsx
// 0 zależności — rozwijana szerokość, podświetlanie dopasowań <mark>, ↑/↓/Enter/Esc

<SearchInput
  value={query}
  onChange={setQuery}
  accent="mono"
  expandable
  suggestions={[{ id: "1", label: "Bottom Sheet", category: "Nakładki" }]}
/>`,
    render: ({ values }) => (
      <SearchInputDemo
        accent={values.accent as FormAccent}
        expandable={Boolean(values.expandable)}
      />
    ),
  },
  {
    id: "file-dropzone",
    name: "File Dropzone (Drag & Drop)",
    category: "Formularze i pola",
    priority: "P2",
    description:
      "Strefa wrzucania plików reagująca na przeciągnięcie, z koncentryczną geometrią (20px − 12px = 8px) i płynnym paskiem postępu.",
    filePath: "src/components/ui/forms/file-dropzone.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/file-dropzone.tsx
// 0 zależności — natywne drag & drop + click upload + pasek postępu

<FileDropzone accent="mono" maxFiles={4} />`,
    render: ({ values }) => (
      <FileDropzoneDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "date-range-picker",
    name: "Date / Range Picker",
    category: "Formularze i pola",
    priority: "P3",
    description:
      "Polski kalendarz (0 zależności) z kierunkowym przełączaniem miesięcy, podglądem zakresu na hover i liczbami tabular-nums.",
    filePath: "src/components/ui/forms/date-range-picker.tsx",
    dependencies: [],
    controls: [
      FORM_ACCENT_CONTROL,
      {
        type: "select",
        key: "mode",
        label: "Tryb wyboru",
        defaultValue: "range",
        options: [
          { label: "Zakres dat", value: "range" },
          { label: "Pojedyncza data", value: "single" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/forms/date-range-picker.tsx
// 0 zależności — tryb range / single, płynna zmiana miesięcy, concentric 20px -> 8px

<DateRangePicker
  mode="range"
  accent="mono"
  value={range}
  onChange={setRange}
/>`,
    render: ({ values }) => (
      <DateRangePickerDemo
        accent={values.accent as FormAccent}
        mode={values.mode as "range" | "single"}
      />
    ),
  },
  {
    id: "multi-step-wizard",
    name: "Multi-step Wizard",
    category: "Formularze i pola",
    priority: "P2",
    description:
      "Formularz wieloetapowy z płynnym paskiem postępu, klikalnymi krokami, kierunkowym przejściem lewo/prawo i animacją wysłania.",
    filePath: "src/components/ui/forms/multi-step-wizard.tsx",
    dependencies: [],
    controls: [FORM_ACCENT_CONTROL],
    code: `// Pełny kod w src/components/ui/forms/multi-step-wizard.tsx
// 0 zależności — kierunkowy slide kroków, pasek postępu + ekran sukcesu

<MultiStepWizard
  accent="mono"
  steps={[
    { id: "scope", title: "Zakres", content: <div /> },
    { id: "contact", title: "Kontakt", content: <div /> },
  ]}
/>`,
    render: ({ values }) => (
      <MultiStepWizardDemo accent={values.accent as FormAccent} />
    ),
  },
  {
    id: "animated-tabs",
    name: "Animated Tabs (Wskaźnik)",
    category: "Nawigacja",
    priority: "P1",
    description:
      "Zakładki z płynnie przesuwanym wskaźnikiem (Pill lub Underline) mierzonym przez ResizeObserver, na sprężynie CSS i ze wsparciem strzałek ← / →.",
    filePath: "src/components/ui/navigation/animated-tabs.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Styl wskaźnika",
        defaultValue: "pill",
        options: [
          { label: "Pill (Tło)", value: "pill" },
          { label: "Underline (Linia)", value: "underline" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/navigation/animated-tabs.tsx
// 0 zależności — ResizeObserver + GPU translate3d na sprężynie CSS + strzałki klawiatury

<AnimatedTabs
  variant="pill" // lub "underline"
  value={tab}
  onChange={setTab}
  tabs={[
    { id: "overview", label: "Przegląd", content: <div>...</div> },
    { id: "tokens", label: "Tokeny", badge: "12", content: <div>...</div> },
  ]}
/>`,
    render: ({ values }) => (
      <AnimatedTabsDemo variant={values.variant as "pill" | "underline"} />
    ),
  },
  {
    id: "floating-navbar",
    name: "Floating Pill Navbar",
    category: "Nawigacja",
    priority: "P1",
    description:
      "Pływający pasek nawigacji, który chowa się płynnie przy przewijaniu w dół, wraca przy ruchu w górę i wzmacnia szkło po odejściu od góry strony.",
    filePath: "src/components/ui/navigation/floating-navbar.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/navigation/floating-navbar.tsx
// 0 zależności — pasywny scroll listener, GPU translateY, korzysta z naszego PrimaryButton

<FloatingNavbar
  brand="Wzrost Studio"
  links={[
    { label: "Realizacje", href: "#work" },
    { label: "Usługi", href: "#services" },
  ]}
  ctaLabel="Wycena"
/>`,
    render: () => <FloatingNavbarDemo />,
  },
  {
    id: "scroll-progress",
    name: "Scroll Progress Bar",
    category: "Nawigacja",
    priority: "P2",
    description:
      "Cienka linia postępu czytania na GPU (transform: scaleX w rAF — 0 re-renderów na scroll) + opcjonalny pływający licznik kołowy tabular-nums.",
    filePath: "src/components/ui/navigation/scroll-progress.tsx",
    dependencies: [],
    controls: [
      {
        type: "boolean",
        key: "showBadge",
        label: "Pokaż okrągły licznik %",
        defaultValue: true,
      },
    ],
    code: `// Pełny kod w src/components/ui/navigation/scroll-progress.tsx
// 0 zależności — bezpośredni zapis transform: scaleX(...) w requestAnimationFrame

<ScrollProgressBar showBadge />`,
    render: ({ values }) => (
      <ScrollProgressDemo showBadge={Boolean(values.showBadge)} />
    ),
  },
  {
    id: "command-palette",
    name: "Command Palette (⌘K)",
    category: "Nawigacja",
    priority: "P2",
    description:
      "Szybka wyszukiwarka komend z podziałem na sekcje, filtrowaniem na żywo, nawigacją klawiaturą (↑/↓/Enter/Esc) i koncentrycznym oknem (20px → 12px).",
    filePath: "src/components/ui/navigation/command-palette.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/navigation/command-palette.tsx
// 0 zależności — sekcje, skróty klawiszowe, pełna obsługa klawiatury

<CommandPalette
  open={open}
  onClose={() => setOpen(false)}
  items={[
    { id: "home", label: "Strona główna", section: "Nawigacja", shortcut: "G H" },
  ]}
/>`,
    render: () => <CommandPaletteDemo />,
  },
  {
    id: "mega-menu",
    name: "Mega Menu (Morphing Panel)",
    category: "Nawigacja",
    priority: "P2",
    description:
      "Wspólny pływający panel płynnie zmieniający szerokość i wysokość (ResizeObserver) z kierunkowym przejściem treści między zakładkami.",
    filePath: "src/components/ui/navigation/mega-menu.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Styl menu",
        defaultValue: "merged",
        options: [
          { label: "Scalone (Merged)", value: "merged" },
          { label: "Osobne (Detached)", value: "detached" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/navigation/mega-menu.tsx
// Obsługuje tryb variant="merged" (zlane z górnym paskiem) oraz variant="detached"

<MegaMenu
  variant="merged" // lub "detached"
  sections={[
    { id: "produkt", label: "Produkt", width: 420, content: <div /> },
    { id: "zasoby", label: "Zasoby", width: 260, content: <div /> },
  ]}
/>`,
    render: ({ values }) => (
      <MegaMenuDemo variant={values.variant as "merged" | "detached"} />
    ),
  },
  {
    id: "mobile-menu",
    name: "Fullscreen Mobile Menu",
    category: "Nawigacja",
    priority: "P1",
    description:
      "Pełnoekranowe menu mobilne z animowanym hamburgerem (→ ×), kaskadowym wejściem linków (stagger) i gestem 1:1 przeciągnięcia w górę do zamknięcia (/gestures).",
    filePath: "src/components/ui/navigation/mobile-menu.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/navigation/mobile-menu.tsx
// 0 zależności — animacja hamburger -> X, stagger linków + 1:1 swipe-up dismiss

<MobileMenu
  brand="Wzrost Studio"
  links={[{ label: "Realizacje", tag: "01" }, { label: "Kontakt", tag: "02" }]}
  ctaLabel="Umów rozmowę"
/>`,
    render: () => <MobileMenuDemo />,
  },
  {
    id: "breadcrumbs",
    name: "Breadcrumbs (Zwijane)",
    category: "Nawigacja",
    priority: "P2",
    description:
      "Ścieżka nawigacji z ikonami SVG i eleganckim zwijaniem długich gałęzi pod przyciskiem „•••”.",
    filePath: "src/components/ui/navigation/breadcrumbs.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "maxVisible",
        label: "Maks. widocznych przed zwinięciem",
        min: 2,
        max: 5,
        step: 1,
        defaultValue: 3,
      },
    ],
    code: `// Pełny kod w src/components/ui/navigation/breadcrumbs.tsx
// 0 zależności — aria-current="page" + rozwijanie ukrytych segmentów

<Breadcrumbs
  maxVisible={3}
  items={[{ label: "Start" }, { label: "Biblioteka" }, { label: "Faza 1" }, { label: "OTP" }]}
/>`,
    render: ({ values }) => (
      <BreadcrumbsDemo maxVisible={Number(values.maxVisible)} />
    ),
  },
  {
    id: "mac-dock",
    name: "macOS Dock (120 fps)",
    category: "Nawigacja",
    priority: "P3",
    description:
      "Szklany dock z płynnym powiększaniem ikon proporcjonalnie do odległości kursora (krzywa Gaussa w rAF bez re-renderów Reacta), tooltipami i koncentrycznymi rogami (22px → 14px).",
    filePath: "src/components/ui/navigation/mac-dock.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/navigation/mac-dock.tsx
// 0 zależności — 120fps requestAnimationFrame, zero re-renderów Reacta przy ruchu myszą

<MacDock
  activeId={active}
  onSelect={setActive}
  items={[{ id: "home", label: "Start", icon: <HomeIcon /> }]}
/>`,
    render: () => <MacDockDemo />,
  },
  {
    id: "bottom-sheet",
    name: "Bottom Sheet (1:1 Gest)",
    category: "Nakładki i okna",
    priority: "P1",
    description:
      "Dolny arkusz zgodny z /gestures: tracking 1:1 bezpośrednio na transform, opór rubber-band, zamykanie dystansem lub prędkością (velocity), przerwalny w locie.",
    filePath: "src/components/ui/overlays/bottom-sheet.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/overlays/bottom-sheet.tsx
// 0 zależności — czyste Pointer Events + bezpośredni zapis transform (0 re-renderów na move)
// Krzywa zamykania iOS: cubic-bezier(0.32, 0.72, 0, 1)
// Próg zamknięcia: offsetY > height * 0.35 || velocityY > 520

<BottomSheet
  open={open}
  onClose={() => setOpen(false)}
  title="Szybkie akcje projektu"
  description="Przeciągnij w dół, aby zamknąć."
>
  {/* Wewnętrzne elementy dziedziczą koncentryczny promień: 24px - 16px = 8px */}
  <div className="ui-concentric-inner p-3">Treść arkusza</div>
</BottomSheet>`,
    render: () => <BottomSheetDemo />,
  },
  {
    id: "drawer",
    name: "Drawer (Szuflada boczna)",
    category: "Nakładki i okna",
    priority: "P1",
    description:
      "Panel boczny (lewy / prawy) z gestem przeciągania 1:1 w poziomie, powiązaną przezroczystością tła i oporem przy krawędzi.",
    filePath: "src/components/ui/overlays/drawer.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "side",
        label: "Strona otwierania",
        defaultValue: "right",
        options: [
          { label: "Z prawej", value: "right" },
          { label: "Z lewej", value: "left" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/overlays/drawer.tsx
// 0 zależności — Pointer Events 1:1 + velocity dismiss + Escape

<Drawer open={open} onClose={() => setOpen(false)} side="right" title="Ustawienia">
  <div className="ui-concentric-inner p-3">Zawartość szuflady</div>
</Drawer>`,
    render: ({ values }) => (
      <DrawerDemo side={values.side as "right" | "left"} />
    ),
  },
  {
    id: "dialog",
    name: "Dialog (Modal)",
    category: "Nakładki i okna",
    priority: "P1",
    description:
      "Okno modalne z płynnym wejściem ze skali, rozmyciem tła (backdrop blur), zamykaniem klawiszem Escape i koncentrycznymi rogami (24px → 8px).",
    filePath: "src/components/ui/overlays/dialog.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/overlays/dialog.tsx
// 0 zależności — koncentryczne rogi (24px zewnętrzne, 16px padding -> 8px przyciski i karty)

<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Opublikować nową wersję?"
  description="Zmiany zostaną natychmiast udostępnione."
  footer={<button className="ui-concentric-inner px-4 py-2">Opublikuj</button>}
>
  <div className="ui-concentric-inner p-3">Szczegóły zmian</div>
</Dialog>`,
    render: () => <DialogDemo />,
  },
  {
    id: "dropdown-menu",
    name: "Dropdown Menu",
    category: "Nakładki i okna",
    priority: "P1",
    description:
      "Menu rozwijane otwierane z punktu kliknięcia (transform-origin), z koncentrycznymi rogami (16px − 6px = 10px) i obsługą Escape / kliknięcia poza.",
    filePath: "src/components/ui/overlays/dropdown-menu.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "variant",
        label: "Styl menu",
        defaultValue: "merged",
        options: [
          { label: "Scalone (Merged)", value: "merged" },
          { label: "Osobne (Detached)", value: "detached" },
        ],
      },
      {
        type: "select",
        key: "align",
        label: "Wyrównanie",
        defaultValue: "left",
        options: [
          { label: "Do lewej", value: "left" },
          { label: "Do prawej", value: "right" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/overlays/dropdown-menu.tsx
// Obsługuje dwa tryby: variant="merged" (zlane z przyciskiem) oraz variant="detached" (pływające osobno)

<DropdownMenu
  variant="merged" // lub "detached"
  align="left"
  label="Opcje komponentu"
  items={[
    { id: "copy", label: "Kopiuj kod TSX", shortcut: "⌘C" },
    { id: "delete", label: "Usuń", shortcut: "⌫", destructive: true },
  ]}
/>`,
    render: ({ values }) => (
      <DropdownDemo
        align={values.align as "left" | "right"}
        variant={values.variant as "merged" | "detached"}
      />
    ),
  },
  {
    id: "tooltip-group",
    name: "Tooltip (Grupowe opóźnienie)",
    category: "Nakładki i okna",
    priority: "P1",
    description:
      "Inteligentny tooltip: pierwszy czeka (np. 380ms), a przy przejściu na kolejne elementy w grupie otwiera się natychmiast (0ms).",
    filePath: "src/components/ui/overlays/tooltip.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "side",
        label: "Pozycja",
        defaultValue: "top",
        options: [
          { label: "Góra", value: "top" },
          { label: "Dół", value: "bottom" },
        ],
      },
      {
        type: "range",
        key: "delayMs",
        label: "Opóźnienie pierwszego",
        min: 100,
        max: 600,
        step: 40,
        unit: "ms",
        defaultValue: 380,
      },
    ],
    code: `// Pełny kod w src/components/ui/overlays/tooltip.tsx
// 0 zależności — wspólny znacznik czasu pozwala otwierać kolejne tooltipy natychmiast (0ms)

<Tooltip content="Kopiuj tokeny (⌘C)" side="top" delayMs={380}>
  <button aria-label="Kopiuj">...</button>
</Tooltip>`,
    render: ({ values }) => (
      <TooltipDemo
        side={values.side as "top" | "bottom"}
        delayMs={Number(values.delayMs)}
      />
    ),
  },
  {
    id: "toast-stack",
    name: "Toast Stack (1:1 Swipe)",
    category: "Feedback i stany",
    priority: "P1",
    description:
      "Stos powiadomień (styl Sonner) rozwijany po najechaniu, z gestem 1:1 zamykania przesunięciem w prawo lub w dół (velocity + dystans, zero @keyframes).",
    filePath: "src/components/ui/feedback/toast-stack.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/feedback/toast-stack.tsx
// 0 zależności — stos kart na hover + 1:1 Pointer Events swipe-to-dismiss wg /gestures

<ToastStack toasts={toasts} onDismiss={dismiss} />`,
    render: () => <ToastStackDemo />,
  },
  {
    id: "skeleton-loader",
    name: "Skeleton Loaders",
    category: "Feedback i stany",
    priority: "P1",
    description:
      "Spokojne szkielety ładowania z subtelnym połyskiem (prefers-reduced-motion safe) i koncentryczną geometrią (20px → 8px).",
    filePath: "src/components/ui/feedback/skeleton.tsx",
    dependencies: [],
    controls: [
      {
        type: "boolean",
        key: "loading",
        label: "Stan ładowania (Skeleton)",
        defaultValue: true,
      },
    ],
    code: `// Pełny kod w src/components/ui/feedback/skeleton.tsx
// 0 zależności — spokojny shimmer CSS z poszanowaniem prefers-reduced-motion

<SkeletonCard />`,
    render: ({ values }) => (
      <SkeletonDemo loading={Boolean(values.loading)} />
    ),
  },
  {
    id: "empty-state",
    name: "Empty States",
    category: "Feedback i stany",
    priority: "P2",
    description:
      "Minimalistyczny pusty stan z koncentryczną ikoną, jasnym komunikatem i jednym wyraźnym przyciskiem akcji.",
    filePath: "src/components/ui/feedback/empty-state.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/feedback/empty-state.tsx
// 0 zależności — korzysta z naszego PrimaryButton

<EmptyState
  title="Brak aktywnych projektów"
  description="Stwórz pierwszy projekt, aby zapisywać komponenty."
  actionLabel="Utwórz projekt"
  onAction={handleCreate}
/>`,
    render: () => <EmptyStateDemo />,
  },
  {
    id: "status-badge",
    name: "Status Badges (Live Pulse)",
    category: "Feedback i stany",
    priority: "P1",
    description:
      "Etykiety statusu z wariantami kolorystycznymi oraz opcją pulsującej kropki (np. „Dostępny”, „Live”).",
    filePath: "src/components/ui/feedback/status-badge.tsx",
    dependencies: [],
    controls: [
      {
        type: "boolean",
        key: "pulse",
        label: "Pulsująca kropka (Live)",
        defaultValue: true,
      },
    ],
    code: `// Pełny kod w src/components/ui/feedback/status-badge.tsx
// 0 zależności — motion-safe:animate-ping dla prefers-reduced-motion

<StatusBadge tone="success" pulse>Dostępny do współpracy</StatusBadge>`,
    render: ({ values }) => (
      <StatusBadgeDemo pulse={Boolean(values.pulse)} />
    ),
  },
  {
    id: "progress-indicators",
    name: "Progress Bar & Ring",
    category: "Feedback i stany",
    priority: "P2",
    description:
      "Liniowy pasek (GPU scaleX) i okrągły pierścień postępu (SVG stroke-dashoffset) z płynną interpolacją i liczbami tabular-nums.",
    filePath: "src/components/ui/feedback/progress.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "mode",
        label: "Tryb pracy",
        defaultValue: "manual",
        options: [
          { label: "Ręczny (0–100%)", value: "manual" },
          { label: "Pętla (Smooth Loop)", value: "loop" },
        ],
      },
      {
        type: "range",
        key: "value",
        label: "Wartość postępu",
        min: 0,
        max: 100,
        step: 5,
        unit: "%",
        defaultValue: 75,
      },
    ],
    code: `// Pełny kod w src/components/ui/feedback/progress.tsx
// 0 zależności — tryb ręczny (value 0-100) lub płynna pętla (indeterminate)

<ProgressRing value={75} label="Ukończenie" />
<ProgressBar value={75} label="Postęp" />

{/* Smooth loop mode */}
<ProgressRing indeterminate label="Synchronizacja..." />
<ProgressBar indeterminate label="Przetwarzanie..." />`,
    render: ({ values }) => (
      <ProgressDemo
        value={Number(values.value)}
        mode={values.mode as "manual" | "loop"}
      />
    ),
  },
  {
    id: "spotlight-card",
    name: "Spotlight / Glow Card",
    category: "Karty i powierzchnie",
    priority: "P1",
    description:
      "Karta z poświatą na tle oraz na 1 px ramce (mask-composite) podążającą 1:1 za kursorem bez re-renderów Reacta.",
    filePath: "src/components/ui/cards/spotlight-card.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "tone",
        label: "Kolor poświaty",
        defaultValue: "mono",
        options: [
          { label: "Mono", value: "mono" },
          { label: "Sky", value: "sky" },
          { label: "Emerald", value: "emerald" },
          { label: "Amber", value: "amber" },
        ],
      },
      {
        type: "range",
        key: "radius",
        label: "Promień światła",
        min: 160,
        max: 420,
        step: 20,
        unit: "px",
        defaultValue: 280,
      },
    ],
    code: `// Pełny kod w src/components/ui/cards/spotlight-card.tsx
// 0 zależności — bezpośredni zapis radial-gradient na warstwie glow (0 re-renderów)

<SpotlightCard tone="mono" radius={280}>
  <div className="ui-concentric-inner p-4">Treść karty</div>
</SpotlightCard>`,
    render: ({ values }) => (
      <SpotlightCardDemo
        tone={values.tone as SpotlightTone}
        radius={Number(values.radius)}
      />
    ),
  },
  {
    id: "tilt-card",
    name: "3D Tilt Card (Glare)",
    category: "Karty i powierzchnie",
    priority: "P1",
    description:
      "Karta z płynnym przechyleniem 3D na requestAnimationFrame (120 fps, 0 re-renderów) oraz dynamicznym odbiciem światła (glare).",
    filePath: "src/components/ui/cards/tilt-card.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "maxTilt",
        label: "Maks. kąt przechyłu",
        min: 4,
        max: 18,
        step: 2,
        unit: "°",
        defaultValue: 10,
      },
      {
        type: "boolean",
        key: "glare",
        label: "Refleks światła (Glare)",
        defaultValue: true,
      },
    ],
    code: `// Pełny kod w src/components/ui/cards/tilt-card.tsx
// 0 zależności — płynne tłumienie na rAF + dynamiczny refleks glare

<TiltCard maxTilt={10} glare>
  <div className="ui-concentric-inner p-5">Karta 3D</div>
</TiltCard>`,
    render: ({ values }) => (
      <TiltCardDemo
        maxTilt={Number(values.maxTilt)}
        glare={Boolean(values.glare)}
      />
    ),
  },
  {
    id: "glass-card",
    name: "Glassmorphism Card",
    category: "Karty i powierzchnie",
    priority: "P1",
    description:
      "Czytelna karta szklana z backdrop-blur, podbiciem nasycenia (backdrop-saturate) i ostrym górnym refleksem 1 px na żywym tle.",
    filePath: "src/components/ui/cards/glass-card.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "intensity",
        label: "Poziom zmrożenia",
        defaultValue: "medium",
        options: [
          { label: "Light", value: "light" },
          { label: "Medium", value: "medium" },
          { label: "Strong", value: "strong" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/cards/glass-card.tsx
// 0 zależności — koncentryczne rogi (22px - 14px = 8px) + specular top border

<GlassCard intensity="medium">
  <div className="ui-concentric-inner p-3">Szklana karta</div>
</GlassCard>`,
    render: ({ values }) => (
      <GlassCardDemo
        intensity={values.intensity as "light" | "medium" | "strong"}
      />
    ),
  },
  {
    id: "expandable-card",
    name: "Expandable Card (FLIP)",
    category: "Karty i powierzchnie",
    priority: "P2",
    description:
      "Płynne przejście z małego kafelka do pełnego widoku szczegółów (Shared Layout Expand) na natywnym FLIP (getBoundingClientRect) — 0 bibliotek.",
    filePath: "src/components/ui/cards/expandable-card.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/cards/expandable-card.tsx
// 0 zależności — natywna animacja FLIP (First -> Last -> Invert -> Play) + Escape

<ExpandableCardGrid items={caseStudies} />`,
    render: () => <ExpandableCardDemo />,
  },
  {
    id: "bento-grid",
    name: "Bento Grid",
    category: "Karty i powierzchnie",
    priority: "P1",
    description:
      "Responsywna siatka kafelków o różnych proporcjach (6 kolumn), z poświatą Spotlight, koncentrycznymi rogami i mikro-animacjami w środku.",
    filePath: "src/components/ui/cards/bento-grid.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/cards/bento-grid.tsx
// 0 zależności — korzysta ze SpotlightCard i koncentrycznych rogów (20px -> 8px)

<BentoGrid>
  <BentoTile colSpan={4}>Główny kafelek</BentoTile>
  <BentoTile colSpan={2} tone="emerald">Metryka KPI</BentoTile>
</BentoGrid>`,
    render: () => <BentoGridDemo />,
  },
  {
    id: "sticky-stack-cards",
    name: "Sticky Stacking Cards",
    category: "Karty i powierzchnie",
    priority: "P2",
    description:
      "Karty nakładające się na siebie podczas scrollowania — karty pod spodem płynnie zmniejszają się i przyciemniają (GPU transform w rAF).",
    filePath: "src/components/ui/cards/sticky-stack-cards.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/cards/sticky-stack-cards.tsx
// 0 zależności — position: sticky + pasywny scroll listener w requestAnimationFrame

<StickyStackCards items={processSteps} />`,
    render: () => <StickyStackCardsDemo />,
  },
  {
    id: "word-flip",
    name: "Word Flip / Morph",
    category: "Animacje tekstu",
    priority: "P1",
    description:
      "Płynna rotacja słów w nagłówku z automatycznym dopasowywaniem szerokości i miękkim rozmyciem (pauza po najechaniu).",
    filePath: "src/components/ui/text/word-flip.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "intervalMs",
        label: "Interwał zmiany",
        min: 1200,
        max: 4000,
        step: 200,
        unit: "ms",
        defaultValue: 2200,
      },
    ],
    code: `// Pełny kod w src/components/ui/text/word-flip.tsx
// 0 zależności — automatyczny pomiar szerokości słowa + płynny pionowy flip

<h2>
  Projektujemy strony{" "}
  <WordFlip words={["szybkie.", "skuteczne.", "dopracowane."]} />
</h2>`,
    render: ({ values }) => (
      <WordFlipDemo intervalMs={Number(values.intervalMs)} />
    ),
  },
  {
    id: "text-scramble",
    name: "Text Scramble (Hover)",
    category: "Animacje tekstu",
    priority: "P2",
    description:
      "Krótki efekt deszyfrowania znaków na hover/focus piszący prosto w textContent przez requestAnimationFrame (0 re-renderów Reacta).",
    filePath: "src/components/ui/text/text-scramble.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/text/text-scramble.tsx
// 0 zależności — bezpośredni zapis w rAF, wspiera focus klawiaturą i reduced-motion

<TextScramble text="WZROST STUDIO" />`,
    render: () => <TextScrambleDemo />,
  },
  {
    id: "odometer-counter",
    name: "Odometer Counter",
    category: "Animacje tekstu",
    priority: "P1",
    description:
      "Prawdziwe bębny cyfr (0–9) przewijane na GPU translate3d z kaskadowym opóźnieniem kolumn i liczbami tabular-nums.",
    filePath: "src/components/ui/text/odometer-counter.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/text/odometer-counter.tsx
// 0 zależności — pionowe paski cyfr 0-9 na GPU + tabular-nums

<OdometerCounter value={14850} suffix="zł" className="text-5xl" />`,
    render: () => <OdometerDemo />,
  },
  {
    id: "scroll-text-highlight",
    name: "Scroll-linked Highlight",
    category: "Animacje tekstu",
    priority: "P2",
    description:
      "Redakcyjne podświetlanie tekstu słowo po słowie zsynchronizowane 1:1 ze scrollem (bezpośredni zapis opacity w rAF).",
    filePath: "src/components/ui/text/scroll-text-highlight.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/text/scroll-text-highlight.tsx
// 0 zależności — pasywny scroll + bezpośredni zapis opacity w rAF

<ScrollTextHighlight text="Dobra strona nie potrzebuje ciężkich bibliotek..." />`,
    render: () => <ScrollTextHighlightDemo />,
  },
  {
    id: "infinite-marquee",
    name: "Infinite Marquee",
    category: "Animacje tekstu",
    priority: "P1",
    description:
      "Nieskończony płynny pasek bez przeskoku na czystym CSS, z miękką maską krawędzi, pauzą na hover oraz przyciskiem Pauza (WCAG 2.2.2).",
    filePath: "src/components/ui/text/infinite-marquee.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "durationSec",
        label: "Czas pętli",
        min: 8,
        max: 40,
        step: 2,
        unit: "s",
        defaultValue: 20,
      },
      {
        type: "boolean",
        key: "reverse",
        label: "Odwróć kierunek",
        defaultValue: false,
      },
    ],
    code: `// Pełny kod w src/components/ui/text/infinite-marquee.tsx
// 0 zależności — czysty CSS translate3d(-50%) + mask-image + przycisk Pauza

<InfiniteMarquee durationSec={20} items={items} />`,
    render: ({ values }) => (
      <InfiniteMarqueeDemo
        durationSec={Number(values.durationSec)}
        reverse={Boolean(values.reverse)}
      />
    ),
  },
  {
    id: "before-after-slider",
    name: "Before / After Slider (1:1)",
    category: "Media i prezentacja",
    priority: "P2",
    description:
      "Suwak porównawczy 1:1 (Pointer Events, bezpośredni clip-path, touch-action: none, obsługa strzałek ←/→ i koncentryczna ramka 20px → 12px).",
    filePath: "src/components/ui/media/before-after-slider.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/media/before-after-slider.tsx
// 0 zależności — bezpośredni clip-path + obsługa dotyku i klawiatury

<BeforeAfterSlider before={<div>Przed</div>} after={<div>Po</div>} />`,
    render: () => <BeforeAfterDemo />,
  },
  {
    id: "physics-carousel",
    name: "Physics Carousel (1:1 Gest)",
    category: "Media i prezentacja",
    priority: "P2",
    description:
      "Karuzela z przeciąganiem 1:1 myszką i palcem, oporem rubber-band na końcach, snapem z prędkości rzutu (velocity) i przerwalnością w locie (/gestures).",
    filePath: "src/components/ui/media/physics-carousel.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/media/physics-carousel.tsx
// 0 zależności — bezpośredni transform + DOMMatrix interruption + velocity snap

<PhysicsCarousel slides={slides} />`,
    render: () => <PhysicsCarouselDemo />,
  },
  {
    id: "lightbox-gallery",
    name: "Lightbox Gallery (Zoom)",
    category: "Media i prezentacja",
    priority: "P2",
    description:
      "Galeria z płynnym pełnoekranowym podglądem, zoomem po kliknięciu (1× ↔ 1.5×), gestem przesuwania oraz nawigacją klawiaturą (← / → / Esc).",
    filePath: "src/components/ui/media/lightbox-gallery.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/media/lightbox-gallery.tsx
// 0 zależności — zoom, swipe, klawiatura ←/→/Esc, koncentryczne kafelki

<LightboxGallery items={galleryItems} />`,
    render: () => <LightboxGalleryDemo />,
  },
  {
    id: "video-showcase",
    name: "Video Player („Play” Cursor)",
    category: "Media i prezentacja",
    priority: "P2",
    description:
      "Odtwarzacz showreel z własnym pływającym kursorem „Play / Pause” w 120 fps na requestAnimationFrame (0 re-renderów) i fallbackiem na dotyk.",
    filePath: "src/components/ui/media/video-showcase.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/media/video-showcase.tsx
// 0 zależności — pływający kursor Play/Pause na rAF + koncentryczna ramka (22px -> 14px)

<VideoShowcase title="Showreel Wzrost Studio 2026" durationLabel="01:24" />`,
    render: () => <VideoShowcaseDemo />,
  },
  {
    id: "parallax-image",
    name: "Parallax Image (Scroll)",
    category: "Media i prezentacja",
    priority: "P2",
    description:
      "Płynne przesunięcie warstwy obrazu wewnątrz ramki podczas scrollowania na GPU translate3d w requestAnimationFrame (prefers-reduced-motion safe).",
    filePath: "src/components/ui/media/parallax-image.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "speed",
        label: "Amplituda paralaksy",
        min: 16,
        max: 72,
        step: 8,
        unit: "px",
        defaultValue: 42,
      },
    ],
    code: `// Pełny kod w src/components/ui/media/parallax-image.tsx
// 0 zależności — pasywny scroll + GPU translate3d(0, Y, 0) scale(1.24)

<ParallaxImage speed={42} />`,
    render: ({ values }) => <ParallaxImageDemo speed={Number(values.speed)} />,
  },
  {
    id: "hero-aurora",
    name: "Hero Aurora / Mesh",
    category: "Sekcje sprzedażowe",
    priority: "P1",
    fullBleed: true,
    description:
      "Sekcja Hero z organicznym ruchem tła Aurora na GPU, MaskReveal na nagłówku, StatusBadge (Live) i duetem przycisków Shimmer + Primary.",
    filePath: "src/components/ui/sections/hero-aurora.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "palette",
        label: "Paleta tła",
        defaultValue: "emerald",
        options: [
          { label: "Emerald", value: "emerald" },
          { label: "Sky", value: "sky" },
          { label: "Amber", value: "amber" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/sections/hero-aurora.tsx
// 0 zależności — złożona z naszych komponentów: StatusBadge, MaskReveal, ShimmerButton, PrimaryButton

<HeroAurora palette="emerald" />`,
    render: ({ values }) => (
      <HeroAurora palette={values.palette as "emerald" | "sky" | "amber"} />
    ),
  },
  {
    id: "hero-interactive-grid",
    name: "Hero Interactive Grid",
    category: "Sekcje sprzedażowe",
    priority: "P1",
    fullBleed: true,
    description:
      "Hero z interaktywną siatką kropek rozjaśniającą się pod kursorem (radial-gradient mask bez re-renderów), MagneticButton i paskiem KPI.",
    filePath: "src/components/ui/sections/hero-interactive-grid.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/hero-interactive-grid.tsx
// 0 zależności — bezpośredni mask-image pod kursorem + MagneticButton

<HeroInteractiveGrid />`,
    render: () => <HeroInteractiveGrid />,
  },
  {
    id: "hero-split-screen",
    name: "Hero Split-Screen",
    category: "Sekcje sprzedażowe",
    priority: "P1",
    fullBleed: true,
    description:
      "Układ Split-Screen: mocna typografia i CTA po lewej, a po prawej interaktywny mockup produktu z naszym 3D TiltCard i koncentrycznymi kartami.",
    filePath: "src/components/ui/sections/hero-split-screen.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/hero-split-screen.tsx
// 0 zależności — łączy Typography, StatusBadge, PrimaryButton i TiltCard

<HeroSplitScreen />`,
    render: () => <HeroSplitScreen />,
  },
  {
    id: "hero-video-scroll",
    name: "Hero Showreel (Scroll Zoom)",
    category: "Sekcje sprzedażowe",
    priority: "P2",
    fullBleed: true,
    description:
      "Sekcja Hero z oknem wideo płynnie powiększającym się podczas scrollowania (scale 0.84 → 1.0 w rAF, zero re-renderów).",
    filePath: "src/components/ui/sections/hero-video-scroll.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/hero-video-scroll.tsx
// 0 zależności — scroll-driven scale + border-radius w requestAnimationFrame

<HeroVideoScroll />`,
    render: () => <HeroVideoScroll />,
  },
  {
    id: "logo-wall-section",
    name: "Ściana logotypów",
    category: "Sekcje sprzedażowe",
    priority: "P1",
    fullBleed: true,
    description:
      "Ściana logotypów klientów w dwóch wariantach: cykliczna kaskadowa podmiana w 6 slotach co 3 sekundy albo płynny nieskończony pasek Marquee.",
    filePath: "src/components/ui/sections/logo-wall-section.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "mode",
        label: "Wariant",
        defaultValue: "slots",
        options: [
          { label: "Cykliczne sloty", value: "slots" },
          { label: "Infinite Marquee", value: "marquee" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/sections/logo-wall-section.tsx
// 0 zależności — tryb slots (kaskadowa podmiana co 3s) lub marquee

<LogoWallSection mode="slots" />`,
    render: ({ values }) => (
      <LogoWallSection mode={values.mode as "slots" | "marquee"} />
    ),
  },
  {
    id: "testimonials-wall",
    name: "Ściana opinii (Pion / Poziom)",
    category: "Sekcje sprzedażowe",
    priority: "P2",
    fullBleed: true,
    description:
      "Ściana opinii w przeciwnych kierunkach — 3 kolumny pionowo (↑ ↓ ↑) albo 2 rzędy poziomo (← →), z maską krawędzi, pauzą na hover i przyciskiem Pauza.",
    filePath: "src/components/ui/sections/testimonials-wall-section.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "orientation",
        label: "Kierunek ruchu",
        defaultValue: "vertical",
        options: [
          { label: "Pionowo (3 kolumny)", value: "vertical" },
          { label: "Poziomo (2 rzędy)", value: "horizontal" },
        ],
      },
    ],
    code: `// Pełny kod w src/components/ui/sections/testimonials-wall-section.tsx
// 0 zależności — tryb orientation="vertical" (3 kolumny) lub "horizontal" (2 rzędy)

<TestimonialsWallSection orientation="vertical" />`,
    render: ({ values }) => (
      <TestimonialsWallSection
        orientation={values.orientation as "vertical" | "horizontal"}
      />
    ),
  },
  {
    id: "pricing-section",
    name: "Cennik (Miesięcznie/Rocznie)",
    category: "Sekcje sprzedażowe",
    priority: "P1",
    fullBleed: true,
    description:
      "3-poziomowy cennik z przełącznikiem Miesięcznie / Rocznie (-20%), żywymi bębnami OdometerCounter i wyróżnionym planem w SpotlightCard + ShimmerButton.",
    filePath: "src/components/ui/sections/pricing-section.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/pricing-section.tsx
// 0 zależności — łączy OdometerCounter, SpotlightCard, ShimmerButton i PrimaryButton

<PricingSection />`,
    render: () => <PricingSection />,
  },
  {
    id: "comparison-table",
    name: "Tabela porównawcza (Sticky)",
    category: "Sekcje sprzedażowe",
    priority: "P2",
    fullBleed: true,
    description:
      "Przewijana tabela porównawcza ze sticky nagłówkiem (backdrop-blur) i klikalnym wyróżnieniem wybranej kolumny planu.",
    filePath: "src/components/ui/sections/comparison-table-section.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/comparison-table-section.tsx
// 0 zależności — sticky thead + dynamiczne wyróżnianie wybranej kolumny

<ComparisonTableSection />`,
    render: () => <ComparisonTableSection />,
  },
  {
    id: "scroll-timeline",
    name: "Oś czasu (Scroll Timeline)",
    category: "Sekcje sprzedażowe",
    priority: "P2",
    fullBleed: true,
    description:
      "Proces współpracy z pionową linią rysującą się 1:1 przy scrollu (GPU scaleY w rAF) i dynamicznym podświetlaniem kolejnych kroków.",
    filePath: "src/components/ui/sections/scroll-timeline-section.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/scroll-timeline-section.tsx
// 0 zależności — pasywny scroll + GPU scaleY + aktywacja etapów

<ScrollTimelineSection />`,
    render: () => <ScrollTimelineSection />,
  },
  {
    id: "faq-accordion",
    name: "Płynny akordeon (FAQ)",
    category: "Sekcje sprzedażowe",
    priority: "P1",
    fullBleed: true,
    description:
      "Bezskokowy akordeon FAQ na CSS Grid (grid-template-rows 0fr ↔ 1fr), obrót ikony + → × oraz wybór trybu Single / Multi.",
    filePath: "src/components/ui/sections/faq-accordion-section.tsx",
    dependencies: [],
    controls: [
      {
        type: "boolean",
        key: "allowMultiple",
        label: "Wiele otwartych naraz (Multi)",
        defaultValue: false,
      },
    ],
    code: `// Pełny kod w src/components/ui/sections/faq-accordion-section.tsx
// 0 zależności — grid-rows-[0fr] <-> grid-rows-[1fr] + aria-expanded

<FaqAccordionSection allowMultiple={false} />`,
    render: ({ values }) => (
      <FaqAccordionSection allowMultiple={Boolean(values.allowMultiple)} />
    ),
  },
  {
    id: "sticky-how-it-works",
    name: "Sticky „Jak to działa”",
    category: "Sekcje sprzedażowe",
    priority: "P2",
    fullBleed: true,
    description:
      "Dwukolumnowa sekcja: kroki przewijają się po lewej (albo można je klikać), a przyklejony ekran produktu po prawej płynnie zmienia widok.",
    filePath: "src/components/ui/sections/sticky-how-it-works-section.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/sticky-how-it-works-section.tsx
// 0 zależności — position: sticky + detekcja aktywnego kroku przy scrollu

<StickyHowItWorksSection />`,
    render: () => <StickyHowItWorksSection />,
  },
  {
    id: "big-cta-footer",
    name: "Baner CTA i duża stopka",
    category: "Sekcje sprzedażowe",
    priority: "P2",
    fullBleed: true,
    description:
      "Domykająca sekcja z animowanym tłem Aurora, ShimmerButton, linkami stopki, gigantycznym znakiem marki i płynnym powrotem na górę.",
    filePath: "src/components/ui/sections/big-cta-footer-section.tsx",
    dependencies: [],
    controls: [],
    code: `// Pełny kod w src/components/ui/sections/big-cta-footer-section.tsx
// 0 zależności — Aurora CTA + ShimmerButton + oversized wordmark + scroll-to-top

<BigCtaFooterSection />`,
    render: () => <BigCtaFooterSection />,
  },
  {
    id: "fade-in",
    name: "FadeIn / BlurIn",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Czysto CSS-owy wrapper wejścia (działa jako Server Component, 0 KB JS) z kierunkiem, krzywą ease-out-expo i opcjonalnym blur-in.",
    filePath: "src/components/ui/motion/fade-in.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "direction",
        label: "Kierunek",
        defaultValue: "up",
        options: [
          { label: "Góra", value: "up" },
          { label: "Dół", value: "down" },
          { label: "Lewo", value: "left" },
          { label: "Prawo", value: "right" },
          { label: "Brak", value: "none" },
        ],
      },
      {
        type: "range",
        key: "distance",
        label: "Dystans",
        min: 0,
        max: 48,
        step: 4,
        unit: "px",
        defaultValue: 20,
      },
      {
        type: "boolean",
        key: "blur",
        label: "Rozmycie (Blur-In)",
        defaultValue: true,
      },
    ],
    code: `import type { CSSProperties, ReactNode } from "react";

export function FadeIn({
  children,
  direction = "up",
  distance = 20,
  blur = true,
  duration = 520,
  delay = 0,
}: {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  blur?: boolean;
  duration?: number;
  delay?: number;
}) {
  const offset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <div
      style={{
        "--ui-x": \`\${offset.x}px\`,
        "--ui-y": \`\${offset.y}px\`,
        "--ui-blur": blur ? "8px" : "0px",
        "--ui-duration": \`\${duration}ms\`,
        "--ui-delay": \`\${delay}ms\`,
      } as CSSProperties}
      className="ui-fade-in will-change-transform"
    >
      {children}
    </div>
  );
}`,
    render: ({ values, speed }) => (
      <FadeIn
        direction={values.direction as FadeDirection}
        distance={Number(values.distance)}
        blur={Boolean(values.blur)}
        duration={520 * speed}
      >
        <div className="max-w-sm rounded-2xl border border-[var(--stage-border)] bg-[var(--stage-card)] p-6 shadow-sm">
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
            <Wand2 className="h-4 w-4" />
          </div>
          <h3 className="text-base font-semibold tracking-tight">
            Płynne wejście na czystym CSS
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--stage-muted)]">
            Zero JS po stronie klienta. Wciśnij klawisz R lub kliknij Replay,
            aby obejrzeć animację ponownie.
          </p>
        </div>
      </FadeIn>
    ),
  },
  {
    id: "scale-in",
    name: "ScaleIn / PopIn",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Sprężyste pojawianie się na natywnej funkcji CSS linear() spring (z osobnym ease-out dla opacity, bez migotania).",
    filePath: "src/components/ui/motion/scale-in.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "initialScale",
        label: "Skala początkowa",
        min: 0.6,
        max: 0.98,
        step: 0.02,
        defaultValue: 0.86,
      },
      {
        type: "boolean",
        key: "spring",
        label: "Natywna sprężyna CSS",
        defaultValue: true,
      },
      {
        type: "boolean",
        key: "blur",
        label: "Rozmycie",
        defaultValue: false,
      },
    ],
    code: `import type { CSSProperties, ReactNode } from "react";

export function ScaleIn({
  children,
  initialScale = 0.86,
  spring = true,
  blur = false,
  duration = 620,
  delay = 0,
}: {
  children: ReactNode;
  initialScale?: number;
  spring?: boolean;
  blur?: boolean;
  duration?: number;
  delay?: number;
}) {
  return (
    <div
      style={{
        "--ui-scale": initialScale,
        "--ui-blur": blur ? "6px" : "0px",
        "--ui-duration": \`\${duration}ms\`,
        "--ui-delay": \`\${delay}ms\`,
        "--ui-ease": spring ? "var(--ui-ease-spring)" : "var(--ui-ease-out-expo)",
      } as CSSProperties}
      className="ui-scale-in will-change-transform"
    >
      {children}
    </div>
  );
}`,
    render: ({ values, speed }) => (
      <ScaleIn
        initialScale={Number(values.initialScale)}
        spring={Boolean(values.spring)}
        blur={Boolean(values.blur)}
        duration={620 * speed}
      >
        <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--stage-border)] bg-[var(--stage-card)] px-5 py-4 shadow-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">Wdrożenie zakończone</div>
            <div className="text-xs text-[var(--stage-muted)]">
              Natywny CSS linear() spring — 0 KB JS
            </div>
          </div>
        </div>
      </ScaleIn>
    ),
  },
  {
    id: "stagger-list",
    name: "Stagger Container",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Kaskadowe pojawianie się siatek i list wyliczane przez CSS animation-delay bez runtime'u animacyjnego.",
    filePath: "src/components/ui/motion/stagger.tsx",
    dependencies: [],
    controls: [
      {
        type: "range",
        key: "staggerDelay",
        label: "Odstęp (stagger)",
        min: 30,
        max: 200,
        step: 10,
        unit: "ms",
        defaultValue: 80,
      },
      {
        type: "range",
        key: "y",
        label: "Przesunięcie Y",
        min: 4,
        max: 36,
        step: 4,
        unit: "px",
        defaultValue: 16,
      },
    ],
    code: `import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

export function StaggerContainer({
  children,
  staggerDelay = 80,
  delayChildren = 40,
  className,
}: {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<{ delay?: number }>, {
              delay: delayChildren + index * staggerDelay,
            })
          : child
      )}
    </div>
  );
}

export function StaggerItem({ children, delay = 0, y = 16 }: { children: ReactNode; delay?: number; y?: number }) {
  return (
    <div
      style={{ "--ui-x": "0px", "--ui-y": \`\${y}px\`, "--ui-blur": "4px", "--ui-delay": \`\${delay}ms\` } as CSSProperties}
      className="ui-fade-in will-change-transform"
    >
      {children}
    </div>
  );
}`,
    render: ({ values, speed }) => {
      const items = [
        { title: "Design Tokens", tag: "Kolory i typografia" },
        { title: "CSS Physics", tag: "Natywne linear() spring" },
        { title: "Zero-dep UI", tag: "Gotowe do kopiowania" },
        { title: "Accessibility", tag: "Reduced motion & focus" },
      ];
      return (
        <StaggerContainer
          staggerDelay={Number(values.staggerDelay) * speed}
          className="grid w-full max-w-md grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {items.map((item) => (
            <StaggerItem
              key={item.title}
              y={Number(values.y)}
              duration={460 * speed}
            >
              <div className="rounded-xl border border-[var(--stage-border)] bg-[var(--stage-card)] p-4">
                <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-500/15">
                  <Layers className="h-3.5 w-3.5" />
                </div>
                <div className="text-sm font-medium">{item.title}</div>
                <div className="text-xs text-[var(--stage-muted)]">
                  {item.tag}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      );
    },
  },
  {
    id: "mask-reveal",
    name: "Mask Reveal",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Editorialowe odsłanianie nagłówków i kart z niewidocznej maski — czysty CSS transform na GPU.",
    filePath: "src/components/ui/motion/scroll-reveal.tsx",
    dependencies: [],
    controls: [
      {
        type: "select",
        key: "direction",
        label: "Kierunek maski",
        defaultValue: "up",
        options: [
          { label: "Z dołu", value: "up" },
          { label: "Z góry", value: "down" },
          { label: "Z prawej", value: "left" },
          { label: "Z lewej", value: "right" },
        ],
      },
      {
        type: "range",
        key: "duration",
        label: "Czas trwania",
        min: 300,
        max: 1200,
        step: 50,
        unit: "ms",
        defaultValue: 650,
      },
    ],
    code: `import type { CSSProperties, ReactNode } from "react";

export function MaskReveal({
  children,
  direction = "up",
  duration = 650,
  delay = 0,
}: {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  delay?: number;
}) {
  const offset = {
    up: { x: "0%", y: "105%" },
    down: { x: "0%", y: "-105%" },
    left: { x: "105%", y: "0%" },
    right: { x: "-105%", y: "0%" },
  }[direction];

  return (
    <div className="overflow-hidden">
      <div
        style={{
          "--ui-mask-x": offset.x,
          "--ui-mask-y": offset.y,
          "--ui-duration": \`\${duration}ms\`,
          "--ui-delay": \`\${delay}ms\`,
        } as CSSProperties}
        className="ui-mask-reveal will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}`,
    render: ({ values, speed }) => (
      <div className="flex flex-col items-center text-center">
        <MaskReveal
          direction={values.direction as "up" | "down" | "left" | "right"}
          duration={Number(values.duration) * speed}
        >
          <span className="block text-3xl font-semibold tracking-tight sm:text-4xl">
            Dopracowane detale.
          </span>
        </MaskReveal>
        <MaskReveal
          direction={values.direction as "up" | "down" | "left" | "right"}
          duration={Number(values.duration) * speed}
          delay={120 * speed}
        >
          <span className="block text-3xl font-semibold tracking-tight text-[var(--stage-muted)] sm:text-4xl">
            Zero zbędnych bibliotek.
          </span>
        </MaskReveal>
      </div>
    ),
  },
  // =========================================================================
  // FAZA 4 — DANE I APLIKACJE WEBOWE
  // =========================================================================
  {
    id: "kpi-cards",
    name: "Kafle KPI",
    category: "Dane i wykresy",
    priority: "P1",
    description:
      "Kafle metryk z animowanym licznikiem Odometer, wektorowym mini-wykresem sparkline i wskaźnikiem trendu.",
    filePath: "src/components/ui/data/kpi-card.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { KpiCard } from "@/components/ui/data/kpi-card";

<KpiCard
  label="Przychód"
  value={84200}
  suffix="zł"
  delta="+28,4%"
  positive
  sparkline={[40, 48, 52, 60, 58, 74, 84]}
/>`,
    render: () => <KpiCardsDemo />,
  },
  {
    id: "data-table",
    name: "Interaktywna tabela danych",
    category: "Dane i wykresy",
    priority: "P1",
    description:
      "Filtrowanie na żywo, sortowanie kolumn, zaznaczanie wierszy, tabular-nums i etykiety statusu.",
    filePath: "src/components/ui/data/data-table.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { DataTable } from "@/components/ui/data/data-table";

<DataTable rows={projects} />`,
    render: () => <DataTableDemo />,
  },
  {
    id: "animated-charts",
    name: "Wykresy z animacją wejścia",
    category: "Dane i wykresy",
    priority: "P1",
    description:
      "Wykres słupkowy, liniowy z gradientem oraz pierścieniowy (donut) w czystym SVG z tooltipem na hover.",
    filePath: "src/components/ui/data/animated-charts.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "select",
        key: "type",
        label: "Typ wykresu",
        defaultValue: "bar",
        options: [
          { label: "Słupkowy (Bar)", value: "bar" },
          { label: "Liniowy (Line)", value: "line" },
          { label: "Pierścieniowy (Donut)", value: "donut" },
        ],
      },
    ],
    code: `import { AnimatedCharts } from "@/components/ui/data/animated-charts";

<AnimatedCharts
  type="bar" // "bar" | "line" | "donut"
  unit=" tys."
  data={series}
/>`,
    render: ({ values }) => (
      <AnimatedChartsDemo type={values.type as "bar" | "line" | "donut"} />
    ),
  },
  // =========================================================================
  // FAZA 4 — ZAAWANSOWANE INTERAKCJE I GESTY
  // =========================================================================
  {
    id: "custom-cursor",
    name: "Własny kursor (Custom Cursor)",
    category: "Zaawansowane i gesty",
    priority: "P2",
    description:
      "Płynnie tłumiony kursor 120 fps (rAF), który zmienia kształt i etykietę (Zobacz / Play / Przeciągnij) nad strefami.",
    filePath: "src/components/ui/wow/custom-cursor.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { CustomCursorArea } from "@/components/ui/wow/custom-cursor";

<CustomCursorArea />`,
    render: () => <CustomCursorDemo />,
  },
  {
    id: "horizontal-scroll",
    name: "Poziomy scroll napędzany pionowym",
    category: "Zaawansowane i gesty",
    priority: "P2",
    description:
      "Pionowe przewijanie płynnie napędza poziomą galerię case studies z paralaksą i paskiem postępu.",
    filePath: "src/components/ui/wow/horizontal-scroll-section.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    fullBleed: true,
    controls: [],
    code: `import { HorizontalScrollSection } from "@/components/ui/wow/horizontal-scroll-section";

<HorizontalScrollSection />`,
    render: () => <HorizontalScrollDemo />,
  },
  {
    id: "drag-to-reorder",
    name: "Lista przeciągana (Drag-to-Reorder)",
    category: "Zaawansowane i gesty",
    priority: "P1",
    description:
      "Przeciąganie 1:1 (Pointer Events) z natychmiastowym rozsuwaniem sąsiadów, touch-action oraz obsługą klawiatury.",
    filePath: "src/components/ui/wow/drag-to-reorder-list.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { DragToReorderList } from "@/components/ui/wow/drag-to-reorder-list";

<DragToReorderList initialItems={items} />`,
    render: () => <DragToReorderDemo />,
  },
  {
    id: "view-transitions",
    name: "View Transitions (Lista → Wpis)",
    category: "Zaawansowane i gesty",
    priority: "P2",
    description:
      "Natywne przejście widoku przez document.startViewTransition z płynnym morfingiem karty do artykułu i fallbackiem.",
    filePath: "src/components/ui/wow/view-transition-showcase.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ViewTransitionShowcase } from "@/components/ui/wow/view-transition-showcase";

<ViewTransitionShowcase />`,
    render: () => <ViewTransitionDemo />,
  },
  // =========================================================================
  // FAZA 4 — POZOSTAŁE KLOCKI RUCHU (MOTION PRIMITIVES)
  // =========================================================================
  {
    id: "scroll-reveal",
    name: "ScrollReveal (IntersectionObserver)",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Uniwersalny wrapper wyzwalający animację kierunkową z rozmyciem po wejściu elementu w obszar widzenia.",
    filePath: "src/components/ui/motion/in-view-reveal.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "select",
        key: "direction",
        label: "Kierunek wejścia",
        defaultValue: "up",
        options: [
          { label: "Z dołu (up)", value: "up" },
          { label: "Z góry (down)", value: "down" },
          { label: "Z prawej (left)", value: "left" },
          { label: "Z lewej (right)", value: "right" },
          { label: "Skala (scale)", value: "scale" },
        ],
      },
      {
        type: "boolean",
        key: "once",
        label: "Wyzwól tylko raz (once)",
        defaultValue: true,
      },
    ],
    code: `import { ScrollReveal } from "@/components/ui/motion/in-view-reveal";

<ScrollReveal direction="up" once delayMs={80}>
  <Card />
</ScrollReveal>`,
    render: ({ values }) => (
      <ScrollRevealDemo
        direction={
          values.direction as "up" | "down" | "left" | "right" | "scale"
        }
        once={Boolean(values.once)}
      />
    ),
  },
  {
    id: "parallax-layer",
    name: "ParallaxLayer",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Wielowarstwowa głębia scrolla (speed ujemny i dodatni) liczona w requestAnimationFrame bez layout shiftu.",
    filePath: "src/components/ui/motion/parallax-layer.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ParallaxLayer } from "@/components/ui/motion/parallax-layer";

<ParallaxLayer speed={-50}>
  <Badge>Tło</Badge>
</ParallaxLayer>`,
    render: () => <ParallaxLayerDemo />,
  },
  {
    id: "magnetic-wrapper",
    name: "MagneticWrapper",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Nadaje płynny efekt magnetycznego przyciągania do kursora dowolnemu dziecku (ikonie, karcie, przyciskowi).",
    filePath: "src/components/ui/motion/magnetic-wrapper.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "range",
        key: "strength",
        label: "Siła przyciągania",
        min: 0.1,
        max: 0.6,
        step: 0.05,
        defaultValue: 0.35,
      },
    ],
    code: `import { MagneticWrapper } from "@/components/ui/motion/magnetic-wrapper";

<MagneticWrapper strength={0.35}>
  <Button>Przyciągnij</Button>
</MagneticWrapper>`,
    render: ({ values }) => (
      <MagneticWrapperDemo strength={Number(values.strength)} />
    ),
  },
  {
    id: "smooth-scroll",
    name: "SmoothScroll",
    category: "Motion Primitives",
    priority: "P1",
    description:
      "Lekki kontener z fizyką tłumionego przewijania (damping w rAF) oraz automatycznym wyłączeniem przy reduced-motion.",
    filePath: "src/components/ui/motion/smooth-scroll.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "boolean",
        key: "enabled",
        label: "Smooth Scroll aktywny",
        defaultValue: true,
      },
      {
        type: "range",
        key: "damping",
        label: "Tłumienie (damping)",
        min: 0.05,
        max: 0.25,
        step: 0.01,
        defaultValue: 0.12,
      },
    ],
    code: `import { SmoothScroll } from "@/components/ui/motion/smooth-scroll";

<SmoothScroll damping={0.12} className="h-[320px]">
  {children}
</SmoothScroll>`,
    render: ({ values }) => (
      <SmoothScrollDemo
        enabled={Boolean(values.enabled)}
        damping={Number(values.damping)}
      />
    ),
  },
  // =========================================================================
  // STANDARD WZROST STUDIO — LABORATORIA JAKOŚCI (8/8 REGUŁ)
  // =========================================================================
  {
    id: "standard-states-a11y",
    name: "Matryca Stanów, A11y i Motywów",
    category: "Standard Wzrost Studio",
    priority: "P1",
    description:
      "Weryfikacja 7 stanów interakcji, minimalnych celów dotyku ≥ 44×44px, klawiatury (Tab/Enter/Esc), prefers-reduced-motion i parytetu Light/Dark.",
    filePath: "src/components/playground/quality-standard-lab.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "boolean",
        key: "reducedMotion",
        label: "Symuluj prefers-reduced-motion",
        defaultValue: false,
      },
    ],
    code: `/* Standard Wzrost Studio — A11y & States */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
    render: ({ values }) => (
      <QualityStatesA11yLab reducedMotion={Boolean(values.reducedMotion)} />
    ),
  },
  {
    id: "standard-concentric-geometry",
    name: "Koncentryczne zaokrąglenia (R_wew = R_zew − P)",
    category: "Standard Wzrost Studio",
    priority: "P1",
    description:
      "Interaktywne porównanie poprawnej geometrii koncentrycznej (R_in = max(4px, R_out − padding)) z błędnym powielaniem tego samego promienia.",
    filePath: "src/components/playground/quality-standard-lab.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "range",
        key: "outerRadius",
        label: "Promień zewnętrzny (R_zew)",
        min: 12,
        max: 36,
        step: 2,
        unit: "px",
        defaultValue: 24,
      },
      {
        type: "range",
        key: "padding",
        label: "Odstęp (padding)",
        min: 4,
        max: 24,
        step: 2,
        unit: "px",
        defaultValue: 12,
      },
    ],
    code: `/* Koncentryczne zaokrąglenia Wzrost Studio */
.card-outer {
  --ui-radius: 24px;
  --ui-pad: 12px;
  border-radius: var(--ui-radius);
  padding: var(--ui-pad);
}
.card-inner {
  border-radius: max(4px, calc(var(--ui-radius) - var(--ui-pad)));
}`,
    render: ({ values }) => (
      <QualityConcentricLab
        outerRadius={Number(values.outerRadius)}
        padding={Number(values.padding)}
      />
    ),
  },
  {
    id: "standard-motion-gestures",
    name: "60 FPS, Przerwalność i Gesty 1:1",
    category: "Standard Wzrost Studio",
    priority: "P1",
    description:
      "Licznik FPS na żywo, test bezpośredniej manipulacji 1:1 z oporem rubber-band (zero setState w trakcie ruchu) oraz test przerwalności animacji w locie.",
    filePath: "src/components/playground/quality-standard-lab.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `/* /gestures — TRACK (1:1) → RELEASE (velocity) */
// 1. TRACK: bezpośredni transform na elemencie, zero setState
el.style.transform = \`translate3d(\${rubberBand(dx, limit)}px, 0, 0)\`;

// 2. RELEASE: przerwalna krzywa iOS sheet (zero @keyframes!)
el.style.transition = "transform 420ms cubic-bezier(0.32, 0.72, 0, 1)";
el.style.transform = "translate3d(0, 0, 0)";`,
    render: () => <QualityMotionGesturesLab />,
  },
  // =========================================================================
  // FAZA 5 (SPRINT 5.1) — SAAS SHELL I KONTO
  // =========================================================================
  {
    id: "saas-collapsible-sidebar",
    name: "Zwijalny Sidebar + Workspace Switcher",
    category: "SaaS — Shell i Konto",
    priority: "P1",
    description:
      "Boczny pasek nawigacji aplikacji SaaS z przełącznikiem organizacji, licznikami badge i płynnym zwijaniem do trybu ikonowego.",
    filePath: "src/components/ui/saas/collapsible-sidebar.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { CollapsibleSidebar } from "@/components/ui/saas/collapsible-sidebar";

<CollapsibleSidebar />`,
    render: () => <CollapsibleSidebar />,
  },
  {
    id: "saas-notification-center",
    name: "Centrum Powiadomień (Inbox)",
    category: "SaaS — Shell i Konto",
    priority: "P1",
    description:
      "Zakładki Wszystkie / Nieprzeczytane / Wzmianki z przesuwanym wskaźnikiem oraz gestem swipe-to-archive 1:1.",
    filePath: "src/components/ui/saas/notification-center.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { NotificationCenter } from "@/components/ui/saas/notification-center";

<NotificationCenter />`,
    render: () => <NotificationCenter />,
  },
  {
    id: "saas-filter-bar",
    name: "Pasek Filtrów i Zapisanych Widoków",
    category: "SaaS — Shell i Konto",
    priority: "P1",
    description:
      "Zapisane widoki CRM + dynamiczne dodawanie i usuwanie aktywnych chipów filtrów z operatorami.",
    filePath: "src/components/ui/saas/filter-bar.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { FilterBar } from "@/components/ui/saas/filter-bar";

<FilterBar onChange={(filters) => console.log(filters)} />`,
    render: () => <FilterBar />,
  },
  {
    id: "saas-onboarding-checklist",
    name: "Widget Wdrożenia Konta (Onboarding)",
    category: "SaaS — Shell i Konto",
    priority: "P2",
    description:
      "Kołowy pasek postępu SVG, płynnie rozwijane kroki (grid-rows 0fr/1fr) i zwijanie do pływającej pigułki.",
    filePath: "src/components/ui/saas/onboarding-checklist.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { OnboardingChecklist } from "@/components/ui/saas/onboarding-checklist";

<OnboardingChecklist />`,
    render: () => <OnboardingChecklist />,
  },
  {
    id: "saas-auth-card",
    name: "Karta Logowania (Hasło / Magic Link / OTP)",
    category: "SaaS — Shell i Konto",
    priority: "P1",
    description:
      "Gotowy moduł logowania SaaS z płynnym przełączaniem metod, integracją FloatingInput oraz OtpInput (PIN: 123 123).",
    filePath: "src/components/ui/saas/auth-card.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { AuthCard } from "@/components/ui/saas/auth-card";

<AuthCard />`,
    render: () => <AuthCard />,
  },
  {
    id: "saas-team-roles",
    name: "Zarządzanie Zespołem i Rolami",
    category: "SaaS — Shell i Konto",
    priority: "P1",
    description:
      "Zapraszanie po e-mailu, zmiana roli w locie (Owner / Admin / Member / Viewer), status zaproszeń i usuwanie z potwierdzeniem.",
    filePath: "src/components/ui/saas/team-roles-manager.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { TeamRolesManager } from "@/components/ui/saas/team-roles-manager";

<TeamRolesManager />`,
    render: () => <TeamRolesManager />,
  },
  {
    id: "saas-api-keys",
    name: "Menedżer Kluczy API i Webhooków",
    category: "SaaS — Shell i Konto",
    priority: "P2",
    description:
      "Generowanie kluczy z maskowaniem, podgląd sekretu, kopiowanie jednym kliknięciem (CopyButton) i unieważnianie.",
    filePath: "src/components/ui/saas/api-keys-manager.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ApiKeysManager } from "@/components/ui/saas/api-keys-manager";

<ApiKeysManager />`,
    render: () => <ApiKeysManager />,
  },
  {
    id: "saas-hold-to-confirm",
    name: "Danger Zone & Hold-to-Confirm",
    category: "SaaS — Shell i Konto",
    priority: "P1",
    description:
      "Przycisk przytrzymania zgodny z /gestures (linear fill podczas trzymania + szybki ease-out po puszczeniu) oraz potwierdzenie nazwą projektu.",
    filePath: "src/components/ui/saas/hold-to-confirm.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [
      {
        type: "range",
        key: "durationMs",
        label: "Czas przytrzymania",
        min: 800,
        max: 2500,
        step: 100,
        unit: "ms",
        defaultValue: 1500,
      },
    ],
    code: `import { HoldToConfirm } from "@/components/ui/saas/hold-to-confirm";

<HoldToConfirm durationMs={1500} projectName="wzrost-crm-prod" />`,
    render: ({ values }) => (
      <HoldToConfirm durationMs={Number(values.durationMs)} />
    ),
  },
  // =========================================================================
  // FAZA 5 (SPRINT 5.2) — CRM PIPELINE I PRACA
  // =========================================================================
  {
    id: "crm-kanban-board",
    name: "Tablica Kanban (Deal Pipeline)",
    category: "CRM — Pipeline i Praca",
    priority: "P1",
    description:
      "Przeciąganie szans sprzedażowych 1:1 między kolumnami z mikro-tiltem, podświetleniem kolumny docelowej i żywym sumowaniem w OdometerCounter.",
    filePath: "src/components/ui/crm/kanban-board.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { KanbanBoard } from "@/components/ui/crm/kanban-board";

<KanbanBoard onSelectDeal={(deal) => console.log(deal)} />`,
    render: () => <KanbanBoard />,
  },
  {
    id: "crm-record-inspector",
    name: "Inspektor Rekordu (Slide-over Deal)",
    category: "CRM — Pipeline i Praca",
    priority: "P1",
    description:
      "Interaktywny pasek etapów lejka, szybkie akcje (Zadzwoń / E-mail / Zadanie), przesuwane zakładki Przegląd / Aktywność / Pliki oraz notatki.",
    filePath: "src/components/ui/crm/record-inspector.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { RecordInspector } from "@/components/ui/crm/record-inspector";

<RecordInspector title="System UI" company="NordicPay" valuePln={48000} />`,
    render: () => <RecordInspector />,
  },
  {
    id: "crm-activity-feed",
    name: "Oś Aktywności (CRM Timeline)",
    category: "CRM — Pipeline i Praca",
    priority: "P1",
    description:
      "Chronologiczna historia działań (rozmowy, maile, zmiany etapu) z filtrami i szybkim dodawaniem notatek.",
    filePath: "src/components/ui/crm/activity-feed.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ActivityFeed } from "@/components/ui/crm/activity-feed";

<ActivityFeed />`,
    render: () => <ActivityFeed />,
  },
  {
    id: "crm-inline-edit",
    name: "Edycja Inline (Click-to-Edit)",
    category: "CRM — Pipeline i Praca",
    priority: "P1",
    description:
      "Kliknij dowolną wartość (tekst lub kwotę), edytuj bez otwierania modala — Enter zapisuje ze stanem Zapisano, Esc cofa.",
    filePath: "src/components/ui/crm/inline-editable-field.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { InlineEditableField } from "@/components/ui/crm/inline-editable-field";

<InlineEditableField label="Wartość" initialValue="42000" type="currency" />`,
    render: () => <InlineEditableDemo />,
  },
  {
    id: "crm-avatar-picker",
    name: "Stos Awatarów + Assignee Picker",
    category: "CRM — Pipeline i Praca",
    priority: "P2",
    description:
      "Nakładający się stos awatarów z kropką online rozsuwany na hover + wyszukiwalny popover zmiany składu zespołu.",
    filePath: "src/components/ui/crm/avatar-stack-picker.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { AvatarStackPicker } from "@/components/ui/crm/avatar-stack-picker";

<AvatarStackPicker />`,
    render: () => <AvatarStackPicker />,
  },
  {
    id: "crm-split-inbox",
    name: "Skrzynka CRM (Split-Pane Inbox)",
    category: "CRM — Pipeline i Praca",
    priority: "P1",
    description:
      "Dwukolumnowy widok wątków i konwersacji z nieprzeczytanymi, priorytetami, szybką odpowiedzią oraz mobilnym przejściem lista ↔ wątek.",
    filePath: "src/components/ui/crm/split-inbox.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { SplitInbox } from "@/components/ui/crm/split-inbox";

<SplitInbox />`,
    render: () => <SplitInbox />,
  },
  // =========================================================================
  // FAZA 5 (SPRINT 5.3) — BILLING, USTAWIENIA I POWER-USER DATA
  // =========================================================================
  {
    id: "saas-usage-quota",
    name: "Liczniki Zużycia i Limitów (Quota)",
    category: "SaaS — Billing i Ustawienia",
    priority: "P1",
    description:
      "Paski zużycia API, miejsc w zespole i przestrzeni z OdometerCounter, dynamiczną zmianą koloru na progach 80%/95% i banerem upgrade.",
    filePath: "src/components/ui/saas/usage-quota-card.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { UsageQuotaCard } from "@/components/ui/saas/usage-quota-card";

<UsageQuotaCard />`,
    render: () => <UsageQuotaCard />,
  },
  {
    id: "saas-billing-invoices",
    name: "Panel Subskrypcji i Faktur",
    category: "SaaS — Billing i Ustawienia",
    priority: "P1",
    description:
      "Podsumowanie aktywnego planu, metaliczna karta płatnicza z połyskiem oraz historia faktur ze statusami i pobieraniem PDF.",
    filePath: "src/components/ui/saas/billing-invoices-panel.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { BillingInvoicesPanel } from "@/components/ui/saas/billing-invoices-panel";

<BillingInvoicesPanel />`,
    render: () => <BillingInvoicesPanel />,
  },
  {
    id: "saas-settings-matrix",
    name: "Matryca Ustawień + Unsaved Changes Bar",
    category: "SaaS — Billing i Ustawienia",
    priority: "P1",
    description:
      "Sekcje z naszym SpringToggle oraz wysuwany z dołu pływający pasek niezapisanych zmian (Cofnij / Zapisz).",
    filePath: "src/components/ui/saas/settings-matrix.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { SettingsMatrix } from "@/components/ui/saas/settings-matrix";

<SettingsMatrix />`,
    render: () => <SettingsMatrix />,
  },
  {
    id: "crm-schedule-grid",
    name: "Kalendarz Tygodniowy (Schedule Grid)",
    category: "CRM — Pipeline i Praca",
    priority: "P2",
    description:
      "Siatka Pn–Pt z kolorowymi blokami spotkań, czerwoną linią bieżącej godziny, podglądem szczegółów i szybkim dodawaniem slotów.",
    filePath: "src/components/ui/crm/schedule-week-grid.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ScheduleWeekGrid } from "@/components/ui/crm/schedule-week-grid";

<ScheduleWeekGrid />`,
    render: () => <ScheduleWeekGrid />,
  },
  {
    id: "crm-activity-heatmap",
    name: "Heatmapa Aktywności (12 tygodni)",
    category: "CRM — Pipeline i Praca",
    priority: "P2",
    description:
      "Siatka 12×7 z przesuwanym przełącznikiem metryk (Deale / Rozmowy / Zadania) i podglądem każdego dnia na hover.",
    filePath: "src/components/ui/crm/activity-heatmap.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ActivityHeatmap } from "@/components/ui/crm/activity-heatmap";

<ActivityHeatmap />`,
    render: () => <ActivityHeatmap />,
  },
  {
    id: "crm-conversion-funnel",
    name: "Lejek Konwersji (Sales Funnel)",
    category: "CRM — Pipeline i Praca",
    priority: "P1",
    description:
      "Animowane paski etapów sprzedaży z OdometerCounter, procentem konwersji między krokami i przygaszaniem na hover.",
    filePath: "src/components/ui/crm/conversion-funnel.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { ConversionFunnel } from "@/components/ui/crm/conversion-funnel";

<ConversionFunnel />`,
    render: () => <ConversionFunnel />,
  },
  {
    id: "crm-tree-view",
    name: "Drzewo Projektów / Folderów (Tree Explorer)",
    category: "CRM — Pipeline i Praca",
    priority: "P2",
    description:
      "Zagnieżdżona struktura folderów i plików z płynnym rozwijaniem grid-rows 0fr/1fr, obrotowymi strzałkami i zaznaczaniem.",
    filePath: "src/components/ui/crm/tree-view.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { TreeView } from "@/components/ui/crm/tree-view";

<TreeView />`,
    render: () => <TreeView />,
  },
  // =========================================================================
  // FAZA 5 (SPRINT 5.4) — GOTOWE WIDOKI ZŁOŻONE (TEMPLATES)
  // =========================================================================
  {
    id: "tpl-crm-dashboard",
    name: "CRM Overview Dashboard (Composite)",
    category: "Gotowe widoki (Templates)",
    priority: "P1",
    fullBleed: true,
    description:
      "Kompletny ekran główny CRM złożony z CollapsibleSidebar, KpiCard, ConversionFunnel, ActivityFeed, DataTable, KanbanBoard i SplitInbox.",
    filePath: "src/components/ui/templates/crm-dashboard-template.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { CrmDashboardTemplate } from "@/components/ui/templates/crm-dashboard-template";

<CrmDashboardTemplate />`,
    render: () => <CrmDashboardTemplate />,
  },
  {
    id: "tpl-crm-pipeline",
    name: "CRM Deal Workspace (Filter + Kanban)",
    category: "Gotowe widoki (Templates)",
    priority: "P1",
    fullBleed: true,
    description:
      "Pełny ekran pracy handlowca: FilterBar filtruje na żywo tablicę Kanban 1:1, a kliknięcie karty otwiera edytor z AvatarStackPicker.",
    filePath: "src/components/ui/templates/crm-pipeline-workspace.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { CrmPipelineWorkspace } from "@/components/ui/templates/crm-pipeline-workspace";

<CrmPipelineWorkspace />`,
    render: () => <CrmPipelineWorkspace />,
  },
  {
    id: "tpl-saas-settings",
    name: "SaaS Organization Settings Hub",
    category: "Gotowe widoki (Templates)",
    priority: "P1",
    fullBleed: true,
    description:
      "Kompletny panel ustawień organizacji z przesuwaną nawigacją: Ogólne, Zespół, Billing i limity, Klucze API oraz Strefa zagrożenia.",
    filePath: "src/components/ui/templates/saas-settings-hub.tsx",
    dependencies: ["Zero zewnętrznych bibliotek"],
    controls: [],
    code: `import { SaasSettingsHub } from "@/components/ui/templates/saas-settings-hub";

<SaasSettingsHub />`,
    render: () => <SaasSettingsHub />,
  },
];
