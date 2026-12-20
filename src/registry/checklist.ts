export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  built?: boolean;
  componentId?: string;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export interface ChecklistPhase {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  groups: ChecklistGroup[];
}

export const MASTER_CHECKLIST: ChecklistPhase[] = [
  {
    id: "faza-0",
    badge: "Faza 0",
    title: "Fundamenty systemu",
    subtitle: "Zaprojektuj raz, używaj wszędzie",
    groups: [
      {
        id: "f0-tokens",
        title: "Design Tokens & Ruch",
        items: [
          {
            id: "f0-palette",
            title: "Paleta i motywy (Light / Dark)",
            description:
              "Powierzchnie (tło, karta, element zagnieżdżony), obramowania, akcenty i stany (sukces, ostrzeżenie, błąd)",
            built: true,
          },
          {
            id: "f0-typography",
            title: "Skala typografii",
            description:
              "Nagłówki display, H1–H4, tekst główny, etykiety, liczby tabelaryczne (tabular-nums)",
            built: true,
            componentId: "typography-scale",
          },
          {
            id: "f0-shadows",
            title: "System cieni i obramowań",
            description:
              "Miękkie cienie warstwowe, subtelne ramki 1px z gradientem (border highlight)",
            built: true,
            componentId: "elevation-borders",
          },
          {
            id: "f0-motion-tokens",
            title: "System ruchu (Motion Tokens)",
            description:
              "3 bazowe czasy trwania (150ms, 250ms, 450ms) i 3 krzywe (smooth out, snappy spring, gentle spring)",
            built: true,
            componentId: "scale-in",
          },
          {
            id: "f0-reduced-motion",
            title: "Obsługa prefers-reduced-motion",
            description:
              "Wyłączanie ruchu na rzecz prostego przenikania dla osób wrażliwych na animacje",
            built: true,
          },
        ],
      },
    ],
  },
  {
    id: "faza-1",
    badge: "Faza 1",
    title: "Baza używana w każdym projekcie",
    subtitle: "Przyciski, formularze, nawigacja, nakładki i feedback",
    groups: [
      {
        id: "f1-buttons",
        title: "Przyciski i wyzwalacze",
        items: [
          {
            id: "btn-primary",
            title: "Przycisk główny (Primary)",
            description:
              "Płynne przejście koloru, delikatne uniesienie i wciśnięcie (active: scale)",
            built: true,
            componentId: "primary-button",
          },
          {
            id: "btn-shimmer",
            title: "Przycisk z efektem połysku (Shimmer / Sheen)",
            description: "Subtelny błysk przechodzący po powierzchni",
            built: true,
            componentId: "shimmer-button",
          },
          {
            id: "btn-magnetic",
            title: "Przycisk magnetyczny",
            description:
              "Lekko podąża za kursorem w swoim obrębie i wraca ze sprężyną",
            built: true,
            componentId: "magnetic-button",
          },
          {
            id: "btn-slide-fill",
            title: "Przycisk z płynnym wypełnieniem (Slide / Liquid fill)",
            description: "Tło wjeżdża z dołu lub boku na hover",
            built: true,
            componentId: "slide-fill-button",
          },
          {
            id: "btn-stateful",
            title: "Przycisk wielostanowy",
            description:
              "Płynna animacja między stanami: domyślny → ładowanie → sukces / błąd",
            built: true,
            componentId: "stateful-button",
          },
          {
            id: "btn-3d",
            title: "Przycisk dotykowy 3D (Tactile)",
            description: "Efekt fizycznego wciśnięcia klawisza z dolnym cieniem",
            built: true,
            componentId: "tactile-button",
          },
          {
            id: "btn-copy",
            title: "Przycisk kopiowania",
            description:
              "Podmiana ikony z mikro-animacją i krótkim dymkiem „Skopiowano”",
            built: true,
            componentId: "copy-button",
          },
          {
            id: "btn-icon",
            title: "Przycisk ikony (Icon Button)",
            description: "Z podpowiedzią (tooltip) i okrągłym podświetleniem",
            built: true,
            componentId: "icon-button",
          },
          {
            id: "btn-toggle",
            title: "Przełącznik (Toggle / Switch)",
            description:
              "Ruch kulki z fizyką sprężyny i subtelnym rozciągnięciem (squash & stretch)",
            built: true,
            componentId: "spring-toggle",
          },
        ],
      },
      {
        id: "f1-forms",
        title: "Formularze i pola",
        items: [
          {
            id: "form-floating-input",
            title: "Pole tekstowe (Input) z pływającą etykietą",
            description: "Płynne podniesienie etykiety przy fokusie",
            built: true,
            componentId: "floating-input",
          },
          {
            id: "form-search",
            title: "Pole wyszukiwania",
            description:
              "Rozwijane pole z przyciskiem czyszczenia i listą podpowiedzi",
            built: true,
            componentId: "search-input",
          },
          {
            id: "form-textarea",
            title: "Textarea z automatycznym dopasowaniem wysokości",
            description: "Płynnie rośnie podczas pisania",
            built: true,
            componentId: "auto-resize-textarea",
          },
          {
            id: "form-select",
            title: "Własny Select / Combobox",
            description:
              "Lista z filtrowaniem, nawigacją strzałkami i animacją otwierania",
            built: true,
            componentId: "combobox",
          },
          {
            id: "form-checkbox",
            title: "Checkbox i Radio",
            description:
              "Rysowany znacznik (SVG path draw) zamiast skokowej podmiany",
            built: true,
            componentId: "choice-controls",
          },
          {
            id: "form-slider",
            title: "Suwak wartości (Slider / Range)",
            description:
              "Płynny kciuk z pływającą etykietą aktualnej wartości",
            built: true,
            componentId: "range-slider",
          },
          {
            id: "form-date",
            title: "Wybór daty i zakresu (Date / Range Picker)",
            description: "Płynne przełączanie miesięcy",
            built: true,
            componentId: "date-range-picker",
          },
          {
            id: "form-dropzone",
            title: "Strefa wrzucania plików (Drag & Drop)",
            description:
              "Reakcja ramki na przeciągany plik, podgląd miniaturek i pasek postępu",
            built: true,
            componentId: "file-dropzone",
          },
          {
            id: "form-otp",
            title: "Pola na kod weryfikacyjny (OTP Input)",
            description:
              "Automatyczne przeskakiwanie i podświetlenie aktywnej kratki",
            built: true,
            componentId: "otp-input",
          },
          {
            id: "form-wizard",
            title: "Formularz wieloetapowy (Multi-step Wizard)",
            description:
              "Pasek postępu + płynne przesuwanie kroków w lewo/prawo",
            built: true,
            componentId: "multi-step-wizard",
          },
          {
            id: "form-validation",
            title: "Stany walidacji",
            description:
              "Delikatne drgnięcie (shake) przy błędzie i płynne wysunięcie komunikatu pod polem",
            built: true,
            componentId: "floating-input",
          },
        ],
      },
      {
        id: "f1-nav",
        title: "Nawigacja",
        items: [
          {
            id: "nav-floating",
            title: "Pływający pasek nawigacji (Floating Pill Navbar)",
            description:
              "Zwija się przy scrollu w dół, wraca przy ruchu w górę",
            built: true,
            componentId: "floating-navbar",
          },
          {
            id: "nav-mega",
            title: "Mega Menu",
            description:
              "Płynnie zmieniający rozmiar panel z przejściem treści między zakładkami",
            built: true,
            componentId: "mega-menu",
          },
          {
            id: "nav-mobile",
            title: "Pełnoekranowe menu mobilne",
            description:
              "Kaskadowe wejście linków (stagger) i animowana ikona hamburgera w krzyżyk",
            built: true,
            componentId: "mobile-menu",
          },
          {
            id: "nav-tabs",
            title: "Zakładki z przesuwanym wskaźnikiem (Animated Tabs)",
            description: "Tło lub linia płynnie jedzie pod aktywną zakładkę",
            built: true,
            componentId: "animated-tabs",
          },
          {
            id: "nav-cmdk",
            title: "Paleta komend (Cmd+K)",
            description:
              "Szybka wyszukiwarka z podziałem na sekcje i obsługą klawiatury",
            built: true,
            componentId: "command-palette",
          },
          {
            id: "nav-progress",
            title: "Pasek postępu czytania (Scroll Progress Bar)",
            description: "Cienka linia u góry ekranu",
            built: true,
            componentId: "scroll-progress",
          },
          {
            id: "nav-breadcrumbs",
            title: "Breadcrumbs",
            description: "Z eleganckim zwijaniem długich ścieżek",
            built: true,
            componentId: "breadcrumbs",
          },
          {
            id: "nav-dock",
            title: "Dock (styl macOS)",
            description:
              "Ikony płynnie powiększające się przy zbliżeniu kursora",
            built: true,
            componentId: "mac-dock",
          },
        ],
      },
      {
        id: "f1-overlays",
        title: "Nakładki i okna",
        items: [
          {
            id: "ov-dialog",
            title: "Okno modalne (Dialog)",
            description:
              "Lekkie przybliżenie ze skalą + rozmycie tła (backdrop blur)",
            built: true,
            componentId: "dialog",
          },
          {
            id: "ov-drawer",
            title: "Szuflada boczna (Drawer / Sheet)",
            description: "Wysuwana z boku z możliwością zamknięcia gestem",
            built: true,
            componentId: "drawer",
          },
          {
            id: "ov-sheet",
            title: "Dolny arkusz (Bottom Sheet)",
            description:
              "Z punktami przyciągania (snap points) i przeciąganiem w dół na mobile",
            built: true,
            componentId: "bottom-sheet",
          },
          {
            id: "ov-dropdown",
            title: "Menu kontekstowe i Dropdown",
            description: "Otwierane z punktu kliknięcia (transform-origin)",
            built: true,
            componentId: "dropdown-menu",
          },
          {
            id: "ov-tooltip",
            title: "Popover i Tooltip",
            description:
              "Z inteligentnym grupowym opóźnieniem (pierwszy czeka, kolejne od razu)",
            built: true,
            componentId: "tooltip-group",
          },
        ],
      },
      {
        id: "f1-feedback",
        title: "Feedback i stany",
        items: [
          {
            id: "fb-toast",
            title: "Powiadomienia Toast",
            description:
              "Stos kart rozwijany po najechaniu, zamykany przesunięciem (swipe to dismiss)",
            built: true,
            componentId: "toast-stack",
          },
          {
            id: "fb-skeleton",
            title: "Szkielety ładowania (Skeleton Loaders)",
            description: "Z subtelnym, spokojnym połyskiem",
            built: true,
            componentId: "skeleton-loader",
          },
          {
            id: "fb-empty",
            title: "Puste stany (Empty States)",
            description:
              "Minimalistyczna ikona/ilustracja, jasny komunikat i jeden przycisk akcji",
            built: true,
            componentId: "empty-state",
          },
          {
            id: "fb-badges",
            title: "Etykiety i statusy (Badges)",
            description:
              "W tym wariant z pulsującą kropką (np. „Dostępny”, „Live”)",
            built: true,
            componentId: "status-badge",
          },
          {
            id: "fb-progress",
            title: "Paski postępu i kręgi ładowania",
            description: "Płynna interpolacja wartości",
            built: true,
            componentId: "progress-indicators",
          },
        ],
      },
    ],
  },
  {
    id: "faza-2",
    badge: "Faza 2",
    title: "Karty, typografia i media",
    subtitle: "Powierzchnie interaktywne, tekst w ruchu i komponenty wizualne",
    groups: [
      {
        id: "f2-cards",
        title: "Karty i powierzchnie",
        items: [
          {
            id: "card-spotlight",
            title: "Karta Spotlight / Glow",
            description:
              "Delikatna poświata na tle i ramce podążająca za kursorem",
            built: true,
            componentId: "spotlight-card",
          },
          {
            id: "card-tilt",
            title: "Karta 3D Tilt",
            description:
              "Subtelne przechylenie w stronę kursora z odbiciem światła (glare)",
            built: true,
            componentId: "tilt-card",
          },
          {
            id: "card-glass",
            title: "Karta szklana (Glassmorphism)",
            description:
              "Dobrze czytelna na kolorowym tle, bez mętnego efektu",
            built: true,
            componentId: "glass-card",
          },
          {
            id: "card-expand",
            title: "Karta rozwijana (Shared Layout Expand)",
            description:
              "Płynne przejście z małego kafelka do pełnego widoku szczegółów",
            built: true,
            componentId: "expandable-card",
          },
          {
            id: "card-bento",
            title: "Siatka Bento (Bento Grid)",
            description:
              "Responsywny układ kafelków o różnych proporcjach z mikro-animacjami w środku",
            built: true,
            componentId: "bento-grid",
          },
          {
            id: "card-stack",
            title: "Karty nakładające się przy scrollu (Sticky Stacking)",
            description:
              "Każda kolejna karta przykrywa poprzednią z lekkim zmniejszeniem tła",
            built: true,
            componentId: "sticky-stack-cards",
          },
        ],
      },
      {
        id: "f2-typo",
        title: "Animacje tekstu",
        items: [
          {
            id: "txt-mask",
            title: "Masked Text Reveal",
            description:
              "Wyłanianie tekstu z niewidocznej maski linia po linii lub słowo po słowie",
            built: true,
            componentId: "mask-reveal",
          },
          {
            id: "txt-blur",
            title: "Blur-in Reveal",
            description: "Przejście od lekkiego rozmycia do pełnej ostrości",
            built: true,
            componentId: "fade-in",
          },
          {
            id: "txt-flip",
            title: "Rotacja słów w nagłówku (Word Flip / Morph)",
            description: "Płynna podmiana kluczowego słowa w haśle",
            built: true,
            componentId: "word-flip",
          },
          {
            id: "txt-scramble",
            title: "Efekt tasowania znaków (Text Scramble)",
            description:
              "Krótki efekt „deszyfrowania” na hover (świetny do linków i etykiet)",
            built: true,
            componentId: "text-scramble",
          },
          {
            id: "txt-odometer",
            title: "Animowany licznik (Odometer / Counter)",
            description: "Płynne przewijanie cyfr przy wejściu w widok",
            built: true,
            componentId: "odometer-counter",
          },
          {
            id: "txt-highlight",
            title: "Podświetlanie przy scrollu (Scroll-linked Highlight)",
            description:
              "Zdania stopniowo nabierają koloru podczas czytania",
            built: true,
            componentId: "scroll-text-highlight",
          },
          {
            id: "txt-marquee",
            title: "Nieskończony pasek (Infinite Marquee)",
            description:
              "Płynny ruch bez przeskoku, zwalniający lub zatrzymujący się po najechaniu",
            built: true,
            componentId: "infinite-marquee",
          },
        ],
      },
      {
        id: "f2-media",
        title: "Media i prezentacja wizualna",
        items: [
          {
            id: "med-lightbox",
            title: "Galeria z Lightboxem",
            description:
              "Płynny zoom ze zdjęcia w siatce do pełnego ekranu + gesty przesuwania",
            built: true,
            componentId: "lightbox-gallery",
          },
          {
            id: "med-before-after",
            title: "Suwak Przed / Po (Before / After)",
            description: "Porównanie projektów z płynnym uchwytem",
            built: true,
            componentId: "before-after-slider",
          },
          {
            id: "med-carousel",
            title: "Karuzela / Slider z fizyką",
            description:
              "Przeciąganie myszką i palcem, bezwładność i snap do slajdów",
            built: true,
            componentId: "physics-carousel",
          },
          {
            id: "med-video",
            title: "Wideo w tle z własnym odtwarzaczem",
            description:
              "Lekki overlay, kursor „Play” i płynne otwarcie pełnego wideo",
            built: true,
            componentId: "video-showcase",
          },
          {
            id: "med-parallax",
            title: "Obraz z efektem paralaksy",
            description:
              "Delikatne przesunięcie zdjęcia wewnątrz ramki podczas scrollowania",
            built: true,
            componentId: "parallax-image",
          },
        ],
      },
    ],
  },
  {
    id: "faza-3",
    badge: "Faza 3",
    title: "Gotowe sekcje sprzedażowe",
    subtitle: "Landing / Agencja / SaaS — gotowe klocki całych sekcji",
    groups: [
      {
        id: "f3-hero",
        title: "Sekcje Hero",
        items: [
          {
            id: "hero-aurora",
            title: "Hero z animowanym tłem Aurora / Mesh Gradient",
            description: "Powolny, organiczny ruch kolorów",
            built: true,
            componentId: "hero-aurora",
          },
          {
            id: "hero-grid",
            title: "Hero z interaktywną siatką (Grid / Dots)",
            description: "Punkty lub linie delikatnie reagujące na kursor",
            built: true,
            componentId: "hero-interactive-grid",
          },
          {
            id: "hero-split",
            title: "Hero Split-Screen",
            description:
              "Mocna typografia po lewej, animowany mockup/produkt po prawej",
            built: true,
            componentId: "hero-split-screen",
          },
          {
            id: "hero-video",
            title: "Hero wideo / showreel",
            description:
              "Z płynnym powiększeniem okna wideo podczas scrollowania",
            built: true,
            componentId: "hero-video-scroll",
          },
        ],
      },
      {
        id: "f3-proof",
        title: "Dowód społeczny i sprzedaż",
        items: [
          {
            id: "sec-logos",
            title: "Ściana logotypów klientów",
            description:
              "Marquee lub siatka z płynną podmianą logotypów co kilka sekund",
            built: true,
            componentId: "logo-wall-section",
          },
          {
            id: "sec-testimonials",
            title: "Ściana opinii (Testimonials Wall)",
            description:
              "2–3 kolumny kart poruszające się w przeciwnych kierunkach",
            built: true,
            componentId: "testimonials-wall",
          },
          {
            id: "sec-pricing",
            title: "Cennik (Pricing Table)",
            description:
              "Przełącznik miesięcznie/rocznie z animacją przeliczania cen i wyróżnieniem polecanego planu",
            built: true,
            componentId: "pricing-section",
          },
          {
            id: "sec-comparison",
            title: "Tabela porównawcza",
            description:
              "Przyklejony nagłówek przy scrollu i wyraźne wyróżnienie wybranej kolumny",
            built: true,
            componentId: "comparison-table",
          },
        ],
      },
      {
        id: "f3-content",
        title: "Treść, proces i domykanie",
        items: [
          {
            id: "sec-timeline",
            title: "Oś czasu / Proces współpracy (Timeline)",
            description:
              "Pionowa linia rysująca się wraz ze scrollem i aktywująca kolejne kroki",
            built: true,
            componentId: "scroll-timeline",
          },
          {
            id: "sec-faq",
            title: "Płynny akordeon (FAQ)",
            description:
              "Gładkie rozwijanie wysokości bez skoków układu + obrót ikony",
            built: true,
            componentId: "faq-accordion",
          },
          {
            id: "sec-sticky-how",
            title: "Sekcja „Jak to działa” ze sticky podglądem",
            description:
              "Opis przewija się po lewej, ekran produktu zmienia się płynnie po prawej",
            built: true,
            componentId: "sticky-how-it-works",
          },
          {
            id: "sec-footer",
            title: "Baner CTA i duża stopka",
            description:
              "Z animowanym tłem, dużym znakiem marki i płynnym powrotem na górę",
            built: true,
            componentId: "big-cta-footer",
          },
        ],
      },
    ],
  },
  {
    id: "faza-4",
    badge: "Faza 4",
    title: "Efekt WOW, dane i klocki ruchu",
    subtitle: "Zaawansowane interakcje, dane i uniwersalne wrappery",
    groups: [
      {
        id: "f4-data",
        title: "Dane i aplikacje webowe",
        items: [
          {
            id: "data-kpi",
            title: "Kafle KPI",
            description:
              "Z animowanym licznikiem, mini-wykresem (sparkline) i trendem",
            built: true,
            componentId: "kpi-cards",
          },
          {
            id: "data-table",
            title: "Interaktywna tabela danych",
            description:
              "Sortowanie, filtrowanie, zaznaczanie wierszy i płynna zmiana kolejności",
            built: true,
            componentId: "data-table",
          },
          {
            id: "data-charts",
            title: "Wykresy z animacją wejścia",
            description:
              "Słupkowy, liniowy i kołowy z płynnym tooltipem podążającym za kursorem",
            built: true,
            componentId: "animated-charts",
          },
        ],
      },
      {
        id: "f4-wow",
        title: "Zaawansowane interakcje i gesty",
        items: [
          {
            id: "wow-cursor",
            title: "Własny kursor (Custom Cursor)",
            description:
              "Zmienia kształt i etykietę nad zdjęciami („Zobacz”), wideo („Play”) i przyciskami",
            built: true,
            componentId: "custom-cursor",
          },
          {
            id: "wow-hscroll",
            title: "Poziomy scroll napędzany pionowym",
            description: "Do portfolio i case studies",
            built: true,
            componentId: "horizontal-scroll",
          },
          {
            id: "wow-drag",
            title: "Lista przeciągana (Drag-to-Reorder)",
            description: "Płynne przestawianie elementów z fizyką",
            built: true,
            componentId: "drag-to-reorder",
          },
          {
            id: "wow-vt",
            title: "Przejścia między podstronami (View Transitions)",
            description:
              "Kurtyna lub płynne przejście obrazu z listy do wpisu",
            built: true,
            componentId: "view-transitions",
          },
        ],
      },
      {
        id: "f4-primitives",
        title: "Klocki ruchu (Motion Primitives)",
        items: [
          {
            id: "prim-fade",
            title: "FadeIn",
            description: "Z kierunkiem: góra, dół, lewo, prawo",
            built: true,
            componentId: "fade-in",
          },
          {
            id: "prim-scale",
            title: "ScaleIn",
            description: "Delikatne pojawienie ze skalą 0.86 → 1",
            built: true,
            componentId: "scale-in",
          },
          {
            id: "prim-stagger",
            title: "StaggerContainer i StaggerItem",
            description: "Kaskadowe pojawianie się list i siatek",
            built: true,
            componentId: "stagger-list",
          },
          {
            id: "prim-scroll-reveal",
            title: "ScrollReveal (IntersectionObserver)",
            description: "Wyzwalanie raz po wejściu w ekran",
            built: true,
            componentId: "scroll-reveal",
          },
          {
            id: "prim-parallax",
            title: "ParallaxLayer",
            description: "Różne prędkości warstw przy scrollu",
            built: true,
            componentId: "parallax-layer",
          },
          {
            id: "prim-magnetic",
            title: "MagneticWrapper",
            description: "Nadaje efekt magnetyczny dowolnemu dziecku",
            built: true,
            componentId: "magnetic-wrapper",
          },
          {
            id: "prim-smooth",
            title: "SmoothScroll",
            description: "Spójna konfiguracja płynnego przewijania",
            built: true,
            componentId: "smooth-scroll",
          },
        ],
      },
    ],
  },
  {
    id: "faza-5",
    badge: "Faza 5",
    title: "Pakiet SaaS & CRM (Wzrost Studio)",
    subtitle: "Kompletne klocki i złożone widoki pod aplikacje B2B, panele i CRM",
    groups: [
      {
        id: "f5-saas-shell",
        title: "SaaS — Shell, Auth i Konto",
        items: [
          {
            id: "saas-sidebar",
            title: "Zwijalny Sidebar + Workspace Switcher",
            description:
              "Przełącznik organizacji, liczniki badge i płynne zwijanie do ikon",
            built: true,
            componentId: "saas-collapsible-sidebar",
          },
          {
            id: "saas-notifications",
            title: "Centrum Powiadomień (Inbox)",
            description:
              "Zakładki Wszystkie/Nieprzeczytane/Wzmianki + swipe-to-archive 1:1",
            built: true,
            componentId: "saas-notification-center",
          },
          {
            id: "saas-filters",
            title: "Pasek Filtrów i Zapisanych Widoków",
            description:
              "Dynamiczne chipy filtrów z operatorami i gotowe presety widoków",
            built: true,
            componentId: "saas-filter-bar",
          },
          {
            id: "saas-onboarding",
            title: "Widget Wdrożenia Konta (Onboarding)",
            description:
              "Kołowy progres SVG, rozwijane kroki i zwijanie do pigułki",
            built: true,
            componentId: "saas-onboarding-checklist",
          },
          {
            id: "saas-auth",
            title: "Karta Logowania (Hasło / Magic Link / OTP)",
            description:
              "Płynne przełączanie metod + integracja z OtpInput i FloatingInput",
            built: true,
            componentId: "saas-auth-card",
          },
          {
            id: "saas-team",
            title: "Zarządzanie Zespołem i Rolami",
            description:
              "Zapraszanie po e-mailu, zmiana ról w locie i potwierdzenie usuwania",
            built: true,
            componentId: "saas-team-roles",
          },
          {
            id: "saas-apikeys",
            title: "Menedżer Kluczy API i Webhooków",
            description:
              "Generowanie kluczy, maskowanie, CopyButton i unieważnianie",
            built: true,
            componentId: "saas-api-keys",
          },
          {
            id: "saas-danger",
            title: "Danger Zone & Hold-to-Confirm",
            description:
              "Przytrzymanie z linear fill + szybki ease-out cancel (/gestures)",
            built: true,
            componentId: "saas-hold-to-confirm",
          },
        ],
      },
      {
        id: "f5-crm-core",
        title: "CRM — Pipeline, Klienci i Współpraca",
        items: [
          {
            id: "crm-kanban",
            title: "Tablica Kanban (Deal Pipeline)",
            description:
              "Przeciąganie kart 1:1 między kolumnami + suma kolumny w OdometerCounter",
            built: true,
            componentId: "crm-kanban-board",
          },
          {
            id: "crm-inspector",
            title: "Szuflada Szczegółów Rekordu (Slide-over Inspector)",
            description:
              "Pasek etapów lejka, szybkie akcje, zakładki i edycja inline",
            built: true,
            componentId: "crm-record-inspector",
          },
          {
            id: "crm-activity",
            title: "Oś Aktywności i Audit Log (CRM Timeline)",
            description:
              "Chronologia rozmów, maili, zmian etapu i szybkie dodawanie notatek",
            built: true,
            componentId: "crm-activity-feed",
          },
          {
            id: "crm-inline-edit",
            title: "Edycja Inline (Click-to-Edit)",
            description:
              "Kliknij wartość (tekst/kwota/status), edytuj bez modala, Enter/Esc",
            built: true,
            componentId: "crm-inline-edit",
          },
          {
            id: "crm-avatars",
            title: "Stos Awatarów + Assignee Picker",
            description:
              "Rozsuwane awatary ze statusem online + przypisywanie właściciela",
            built: true,
            componentId: "crm-avatar-picker",
          },
          {
            id: "crm-inbox",
            title: "Widok Inbox / Ticket Triage (Split-Pane)",
            description:
              "Lista wątków + konwersacja i szybka odpowiedź, responsywny slide",
            built: true,
            componentId: "crm-split-inbox",
          },
        ],
      },
      {
        id: "f5-billing-data",
        title: "Billing, Ustawienia i Power-User Data",
        items: [
          {
            id: "saas-quota",
            title: "Liczniki Zużycia i Limitów (Quota Meters)",
            description: "Paski limitów API/miejsc/storage z progami 80%/100%",
            built: true,
            componentId: "saas-usage-quota",
          },
          {
            id: "saas-billing",
            title: "Panel Subskrypcji i Faktur",
            description: "Aktywny plan, wizualna karta płatnicza i historia faktur",
            built: true,
            componentId: "saas-billing-invoices",
          },
          {
            id: "saas-settings",
            title: "Matryca Ustawień + Unsaved Changes Bar",
            description: "Sekcje z SpringToggle i wysuwany pasek Zapisz / Cofnij",
            built: true,
            componentId: "saas-settings-matrix",
          },
          {
            id: "crm-schedule",
            title: "Kalendarz Tygodniowy (Schedule Grid)",
            description: "Bloki spotkań, linia bieżącej godziny i popover szczegółów",
            built: true,
            componentId: "crm-schedule-grid",
          },
          {
            id: "crm-heatmap",
            title: "Heatmapa Aktywności (12 tygodni)",
            description: "Siatka intensywności z płynnym tooltipem i przełącznikiem metryk",
            built: true,
            componentId: "crm-activity-heatmap",
          },
          {
            id: "crm-funnel",
            title: "Lejek Konwersji (Sales Funnel)",
            description: "Animowane etapy sprzedaży z procentem przejścia",
            built: true,
            componentId: "crm-conversion-funnel",
          },
          {
            id: "crm-tree",
            title: "Drzewo Projektów / Folderów (Tree Explorer)",
            description: "Zagnieżdżona hierarchia z płynnym rozwijaniem grid-rows",
            built: true,
            componentId: "crm-tree-view",
          },
        ],
      },
      {
        id: "f5-templates",
        title: "Gotowe Widoki Złożone (Templates)",
        items: [
          {
            id: "tpl-crm-dashboard",
            title: "CRM Overview Dashboard (Composite)",
            description: "Sidebar + KPI + Lejek + Activity Feed + Tabela szans",
            built: true,
            componentId: "tpl-crm-dashboard",
          },
          {
            id: "tpl-crm-pipeline",
            title: "CRM Deal Workspace (Filter + Kanban + Inspector)",
            description: "Pełny widok handlowca z filtrowaniem i podglądem deala",
            built: true,
            componentId: "tpl-crm-pipeline",
          },
          {
            id: "tpl-saas-settings",
            title: "SaaS Organization Settings Hub",
            description: "Kompletny ekran ustawień: Ogólne / Zespół / Billing / API / Danger",
            built: true,
            componentId: "tpl-saas-settings",
          },
        ],
      },
    ],
  },
  {
    id: "quality",
    badge: "Jakość",
    title: "Checklista jakości komponentu",
    subtitle: "Sprawdź przed uznaniem komponentu za gotowy",
    groups: [
      {
        id: "q-rules",
        title: "Standard Wzrost Studio",
        items: [
          {
            id: "q-states",
            title: "Wszystkie stany",
            description:
              "default, hover, focus-visible (klawiatura!), active, disabled, loading, error",
            built: true,
            componentId: "standard-states-a11y",
          },
          {
            id: "q-fps",
            title: "Wydajność 60 fps",
            description:
              "Animowane tylko transform, opacity i clip-path (bez animowania width, height, top, left)",
            built: true,
            componentId: "standard-motion-gestures",
          },
          {
            id: "q-interrupt",
            title: "Przerwalność",
            description:
              "Szybkie najechanie i zjechanie kursorem nie psuje ani nie „zamraża” animacji",
            built: true,
            componentId: "standard-motion-gestures",
          },
          {
            id: "q-rwd",
            title: "Responsywność",
            description:
              "Działa równie dobrze na 375px (mobile) jak na 1440px (desktop), bez efektów zależnych wyłącznie od hovera",
            built: true,
            componentId: "standard-states-a11y",
          },
          {
            id: "q-themes",
            title: "Motywy Light / Dark",
            description:
              "Kontrast i cienie wyglądają dobrze zarówno w Light Mode, jak i Dark Mode",
            built: true,
            componentId: "standard-states-a11y",
          },
          {
            id: "q-a11y",
            title: "Dostępność (A11y)",
            description:
              "Obsługa Tab / Enter / Escape i prefers-reduced-motion",
            built: true,
            componentId: "standard-states-a11y",
          },
          {
            id: "q-concentric-radius",
            title: "Koncentryczne zaokrąglenia (R_wew = R_zew − padding)",
            description:
              "Wewnętrzne obrazki, przyciski i kafelki mają promień wyliczony z zewnętrznego minus odstęp, dzięki czemu rogi pasują optycznie",
            built: true,
            componentId: "standard-concentric-geometry",
          },
          {
            id: "q-gestures",
            title: "Gesty 1:1 i ergonomia dotyku (/gestures)",
            description:
              "Tracking 1:1 (bezpośredni transform, bez React state per move), release z velocity, brak keyframes na gestach, touch-action, hit target ≥ 44×44px i hover za (hover: hover)",
            built: true,
            componentId: "standard-motion-gestures",
          },
        ],
      },
    ],
  },
];

export function getAllChecklistItems(): ChecklistItem[] {
  return MASTER_CHECKLIST.flatMap((phase) =>
    phase.groups.flatMap((group) => group.items)
  );
}
