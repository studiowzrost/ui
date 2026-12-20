# @wzrost/ui — Zero-Dependency UI/UX Component Library

Autorska biblioteka **108 komponentów UI/UX, sekcji marketingowych, modułów SaaS & CRM oraz gotowych widoków złożonych** z animacjami 60/120 fps — zbudowana bez zewnętrznych bibliotek animacji (`motion` / GSAP).

Zaprojektowana pod **Next.js 16 + React 19 + Tailwind CSS v4** zgodnie ze standardem **Wzrost Studio**:
- Zero ciężkich runtime'ów animacji (tylko czysty CSS `linear()`, `cubic-bezier(0.32, 0.72, 0, 1)`, `requestAnimationFrame`, Pointer Events, `IntersectionObserver`, `View Transitions API`)
- Koncentryczne zaokrąglenia (`R_wew = max(4px, R_zew − padding)`)
- Gesty 1:1 (`/gestures`) z oporem rubber-band i fizyką `velocity`
- 20 reguł Motion & UX Craft (wyjścia 20% krótsze, `scale 0.97` przy wcisku, `crossfade icons + blur`, `pulse to confirm`, `30ms` stagger, pełne `prefers-reduced-motion`)
- Pełny parytet **Light / Dark Mode**

---

## Jak używać w innym projekcie

### Opcja 1: Instalacja jako paczka prosto z GitHuba (`@wzrost/ui`)

```bash
pnpm add github:<TWOJ-LOGIN>/wzrost-ui
```

1. Zaimportuj style biblioteki w swoim `globals.css`:
```css
@import "tailwindcss";
@import "@wzrost/ui/styles.css";
```

2. Importuj gotowe komponenty bezpośrednio w React/Next.js:
```tsx
import {
  KanbanBoard,
  NotificationCenter,
  CopyButton,
  KpiCard,
  CrmDashboardTemplate,
} from "@wzrost/ui";
```

---

### Opcja 2: Kopiowanie pojedynczych komponentów 1 komendą (styl shadcn)

Jeśli chcesz mieć pełny kod źródłowy komponentów bezpośrednio w swoim repo (`src/components/ui/...`):

```bash
# 1. Skopiuj helper cn.ts i wzrost-ui.css
npx github:<TWOJ-LOGIN>/wzrost-ui init

# 2. Wyświetl listę wszystkich 108 komponentów
npx github:<TWOJ-LOGIN>/wzrost-ui list

# 3. Dodaj wybrane komponenty (CLI samo dociąga zależności wewnętrzne!)
npx github:<TWOJ-LOGIN>/wzrost-ui add kanban-board notification-center copy-button
```

---

### Opcja 3: Lokalny Component Playground (podgląd na żywo)

```bash
pnpm install
pnpm dev
```

Otwórz [http://localhost:3000](http://localhost:3000) — masz podgląd `Desktop / Tablet / Mobile`, przełącznik `Dark / Light`, spowolnienie animacji (`1x / 0.5x / 0.25x`), `Replay`, podgląd kodu + kopiowanie oraz interaktywną Roadmapę.

---

## Zawartość pakietu (108 komponentów)
- **Fundamenty (`foundations`)**: Typography Scale, Layered Elevation Surfaces, Concentric Radius, Motion Tokens
- **Przyciski (`buttons`)**: Primary, Shimmer, Magnetic, SlideFill, Stateful, Tactile 3D, CopyButton, IconButton, SpringToggle
- **Formularze (`forms`)**: FloatingInput + walidacja, SearchInput, AutoResizeTextarea, Combobox, ChoiceControls, RangeSlider, DateRangePicker, FileDropzone, OtpInput, MultiStepWizard
- **Nawigacja (`navigation`)**: FloatingNavbar, MegaMenu (merged/detached), MobileMenu, AnimatedTabs, CommandPalette (`⌘K`), ScrollProgress, Breadcrumbs, MacDock
- **Nakładki (`overlays`)**: Dialog, Drawer (gesty 1:1), BottomSheet (snap points + rubber-band), DropdownMenu (merged/detached), Tooltip (group delay)
- **Feedback (`feedback`)**: ToastStack (swipe 1:1), Skeleton, EmptyState, StatusBadge, Progress
- **Karty, Tekst, Media (`cards`, `text`, `media`)**: Spotlight, 3D Tilt, Glass, Expandable, Bento, StickyStack, WordFlip, TextScramble, Odometer, ScrollHighlight, Marquee, Lightbox FLIP, Before/After, PhysicsCarousel, VideoShowcase, ParallaxImage
- **Sekcje sprzedażowe (`sections`)**: 4× Hero, LogoWall, TestimonialsWall (pion/poziom), Pricing, ComparisonTable, ScrollTimeline, FAQ, StickyHowItWorks, BigCtaFooter
- **Dane i WOW (`data`, `wow`, `motion`)**: KpiCard, DataTable (FLIP), AnimatedCharts (Bar/Line/Donut), CustomCursor, HorizontalScroll, DragToReorder, ViewTransitions, ScrollReveal, ParallaxLayer, MagneticWrapper, SmoothScroll
- **Pakiet SaaS & CRM (`saas`, `crm`, `templates`)**: CollapsibleSidebar, iOS NotificationCenter, FilterBar, OnboardingChecklist, AuthCard, TeamRolesManager, ApiKeysManager, HoldToConfirm, KanbanBoard 1:1, RecordInspector, ActivityFeed, InlineEditableField, AvatarStackPicker, SplitInbox, UsageQuota, BillingInvoices, SettingsMatrix, ScheduleWeekGrid, ActivityHeatmap, ConversionFunnel, TreeView + 3 gotowe widoki złożone (`fullBleed`).

## Licencja

MIT © Wzrost Studio
