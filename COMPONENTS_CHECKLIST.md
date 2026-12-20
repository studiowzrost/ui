# Master lista komponentów UI i animacji (Wzrost Studio)

Kompletna checklista do projektowania własnej biblioteki komponentów z podziałem na etapy. Wszystkie komponenty budowane w standardzie **ultra-clean / 0 zależności animacyjnych** (natywny CSS + lekki JS).

---

## Faza 0: Fundamenty systemu (zaprojektuj raz, używaj wszędzie)

- [x] **Paleta i motywy (Light / Dark)** – powierzchnie (tło, karta, element zagnieżdżony), obramowania, akcenty i stany (sukces, ostrzeżenie, błąd)
- [x] **Skala typografii** – nagłówki display, H1–H4, tekst główny, etykiety, liczby tabelaryczne (`tabular-nums`)
- [x] **System cieni i obramowań** – miękkie cienie warstwowe, subtelne ramki 1px z gradientem (border highlight)
- [x] **System ruchu (Motion Tokens)** – 3 bazowe czasy trwania (szybki 150ms, standardowy 250ms, ekspresyjny 450ms) i 3 krzywe (smooth out, snappy spring, gentle spring)
- [x] **Obsługa `prefers-reduced-motion`** – wyłączanie ruchu na rzecz prostego przenikania dla osób wrażliwych na animacje

---

## Faza 1: Baza używana w każdym projekcie

### Przyciski i wyzwalacze (Buttons & Triggers)
- [x] **Przycisk główny (Primary)** – płynne przejście koloru, delikatne uniesienie i wciśnięcie (`active: scale`)
- [x] **Przycisk z efektem połysku (Shimmer / Sheen)** – subtelny błysk przechodzący po powierzchni
- [x] **Przycisk magnetyczny** – lekko podąża za kursorem w swoim obrębie i wraca ze sprężyną
- [x] **Przycisk z płynnym wypełnieniem (Slide / Liquid fill)** – tło wjeżdża z dołu lub boku na hover
- [x] **Przycisk wielostanowy** – płynna animacja między stanami: domyślny -> ładowanie (spinner) -> sukces (ptaszek) / błąd
- [x] **Przycisk dotykowy 3D (Tactile)** – efekt fizycznego wciśnięcia klawisza z dolnym cieniem
- [x] **Przycisk kopiowania** – podmiana ikony z mikro-animacją i krótkim dymkiem „Skopiowano”
- [x] **Przycisk ikony (Icon Button)** – z podpowiedzią (tooltip) i okrągłym podświetleniem
- [x] **Przełącznik (Toggle / Switch)** – ruch kulki z fizyką sprężyny i subtelnym rozciągnięciem (squash & stretch)

### Formularze i pola (Inputs & Forms)
- [x] **Pole tekstowe (Input) z pływającą etykietą** – płynne podniesienie etykiety przy fokusie
- [x] **Pole wyszukiwania** – rozwijane pole z przyciskiem czyszczenia i listą podpowiedzi
- [x] **Textarea z automatycznym dopasowaniem wysokości** – płynnie rośnie podczas pisania
- [x] **Własny Select / Combobox** – lista z filtrowaniem, nawigacją strzałkami i animacją otwierania
- [x] **Checkbox i Radio** – rysowany znacznik (SVG path draw) zamiast skokowej podmiany
- [x] **Suwak wartości (Slider / Range)** – płynny kciuk z pływającą etykietą aktualnej wartości
- [x] **Wybór daty i zakresu (Date / Range Picker)** – płynne przełączanie miesięcy
- [x] **Strefa wrzucania plików (Drag & Drop)** – reakcja ramki na przeciągany plik, podgląd miniaturek i pasek postępu
- [x] **Pola na kod weryfikacyjny (OTP Input)** – automatyczne przeskakiwanie i podświetlenie aktywnej kratki
- [x] **Formularz wieloetapowy (Multi-step Wizard)** – pasek postępu + płynne przesuwanie kroków w lewo/prawo
- [x] **Stany walidacji** – delikatne drgnięcie (shake) przy błędzie i płynne wysunięcie komunikatu pod polem

### Nawigacja (Navigation)
- [x] **Pływający pasek nawigacji (Floating Pill Navbar)** – zwija się przy scrollu w dół, wraca przy ruchu w górę
- [x] **Mega Menu** – płynnie zmieniający rozmiar panel z przejściem treści między zakładkami
- [x] **Pełnoekranowe menu mobilne** – kaskadowe wejście linków (stagger) i animowana ikona hamburgera w krzyżyk
- [x] **Zakładki z przesuwanym wskaźnikiem (Animated Tabs / Segmented Control)** – tło lub linia płynnie jedzie pod aktywną zakładkę
- [x] **Paleta komend (`Cmd+K`)** – szybka wyszukiwarka z podziałem na sekcje i obsługą klawiatury
- [x] **Pasek postępu czytania (Scroll Progress Bar)** – cienka linia u góry ekranu
- [x] **Breadcrumbs** – z eleganckim zwijaniem długich ścieżek
- [x] **Dock (styl macOS)** – ikony płynnie powiększające się przy zbliżeniu kursora

### Nakładki i okna (Overlays)
- [x] **Okno modalne (Dialog)** – lekkie przybliżenie ze skalą + rozmycie tła (backdrop blur)
- [x] **Szuflada boczna (Drawer / Sheet)** – wysuwana z boku z możliwością zamknięcia gestem
- [x] **Dolny arkusz (Bottom Sheet)** – z punktami przyciągania (snap points) i przeciąganiem w dół na mobile
- [x] **Menu kontekstowe i Dropdown** – otwierane z punktu kliknięcia (transform-origin)
- [x] **Popover i Tooltip** – z inteligentnym grupowym opóźnieniem (pierwszy czeka chwilę, kolejne pojawiają się od razu)

### Feedback i stany (Feedback & Status)
- [x] **Powiadomienia Toast** – stos kart rozwijany po najechaniu, zamykany przesunięciem (swipe to dismiss)
- [x] **Szkielety ładowania (Skeleton Loaders)** – z subtelnym, spokojnym połyskiem
- [x] **Puste stany (Empty States)** – minimalistyczna ikona/ilustracja, jasny komunikat i jeden przycisk akcji
- [x] **Etykiety i statusy (Badges)** – w tym wariant z pulsującą kropką (np. „Dostępny”, „Live”)
- [x] **Paski postępu i kręgi ładowania** – płynna interpolacja wartości

---

## Faza 2: Karty, typografia i media

### Karty i powierzchnie (Cards & Surfaces)
- [x] **Karta Spotlight / Glow** – delikatna poświata na tle i ramce podążająca za kursorem
- [x] **Karta 3D Tilt** – subtelne przechylenie w stronę kursora z odbiciem światła (glare)
- [x] **Karta szklana (Glassmorphism)** – dobrze czytelna na kolorowym tle, bez mętnego efektu
- [x] **Karta rozwijana (Shared Layout Expand)** – płynne przejście z małego kafelka do pełnego widoku szczegółów
- [x] **Siatka Bento (Bento Grid)** – responsywny układ kafelków o różnych proporcjach z mikro-animacjami w środku
- [x] **Karty nakładające się przy scrollu (Sticky Stacking Cards)** – każda kolejna karta przykrywa poprzednią z lekkim zmniejszeniem tła

### Animacje tekstu (Typography Effects)
- [x] **Masked Text Reveal** – wyłanianie tekstu z niewidocznej maski linia po linii lub słowo po słowie
- [x] **Blur-in Reveal** – przejście od lekkiego rozmycia do pełnej ostrości
- [x] **Rotacja słów w nagłówku (Word Flip / Morph)** – płynna podmiana kluczowego słowa w haśle
- [x] **Efekt tasowania znaków (Text Scramble)** – krótki efekt „deszyfrowania” na hover (świetny do linków i etykiet)
- [x] **Animowany licznik (Odometer / Counter)** – płynne przewijanie cyfr przy wejściu w widok
- [x] **Podświetlanie przy scrollu (Scroll-linked Highlight)** – zdania stopniowo nabierają koloru podczas czytania
- [x] **Nieskończony pasek (Infinite Marquee)** – płynny ruch bez przeskoku, zwalniający lub zatrzymujący się po najechaniu

### Media i prezentacja wizualna (Media)
- [x] **Galeria z Lightboxem** – płynny zoom ze zdjęcia w siatce do pełnego ekranu + gesty przesuwania
- [x] **Suwak Przed / Po (Before / After)** – porównanie projektów z płynnym uchwytem
- [x] **Karuzela / Slider z fizyką** – przeciąganie myszką i palcem, bezwładność i snap do slajdów
- [x] **Wideo w tle z własnym odtwarzaczem** – lekki overlay, kursor „Play” i płynne otwarcie pełnego wideo
- [x] **Obraz z efektem paralaksy** – delikatne przesunięcie zdjęcia wewnątrz ramki podczas scrollowania

---

## Faza 3: Gotowe sekcje sprzedażowe (Landing / Agencja / SaaS)

### Sekcje Hero
- [x] **Hero z animowanym tłem Aurora / Mesh Gradient** – powolny, organiczny ruch kolorów
- [x] **Hero z interaktywną siatką (Grid / Dots)** – punkty lub linie delikatnie reagujące na kursor
- [x] **Hero Split-Screen** – mocna typografia po lewej, animowany mockup/produkt po prawej
- [x] **Hero wideo / showreel** – z płynnym powiększeniem okna wideo podczas scrollowania

### Dowód społeczny i sprzedaż
- [x] **Ściana logotypów klientów** – marquee lub siatka z płynną podmianą logotypów co kilka sekund
- [x] **Ściana opinii (Testimonials Wall)** – 2–3 kolumny kart poruszające się w przeciwnych kierunkach
- [x] **Cennik (Pricing Table)** – przełącznik miesięcznie/rocznie z animacją przeliczania cen i wyróżnieniem polecanego planu
- [x] **Tabela porównawcza** – przyklejony nagłówek przy scrollu i wyraźne wyróżnienie wybranej kolumny

### Treść, proces i domykanie
- [x] **Oś czasu / Proces współpracy (Timeline)** – pionowa linia rysująca się wraz ze scrollem i aktywująca kolejne kroki
- [x] **Płynny akordeon (FAQ)** – gładkie rozwijanie wysokości bez skoków układu + obrót ikony
- [x] **Sekcja „Jak to działa” ze sticky podglądem** – opis przewija się po lewej, ekran produktu zmienia się płynnie po prawej
- [x] **Baner CTA i duża stopka** – z animowanym tłem, dużym znakiem marki i płynnym powrotem na górę

---

## Faza 4: Efekt WOW, dane i klocki ruchu

### Dane i aplikacje webowe
- [x] **Kafle KPI** – z animowanym licznikiem, mini-wykresem (sparkline) i trendem
- [x] **Interaktywna tabela danych** – sortowanie, filtrowanie, zaznaczanie wierszy i płynna zmiana kolejności
- [x] **Wykresy z animacją wejścia** – słupkowy, liniowy i kołowy z płynnym tooltipem podążającym za kursorem

### Zaawansowane interakcje i gesty
- [x] **Własny kursor (Custom Cursor)** – zmienia kształt i etykietę nad zdjęciami („Zobacz”), wideo („Play”) i przyciskami
- [x] **Poziomy scroll napędzany pionowym (Horizontal Scroll Section)** – do portfolio i case studies
- [x] **Lista przeciągana (Drag-to-Reorder)** – płynne przestawianie elementów z fizyką
- [x] **Przejścia między podstronami (Page Transitions / View Transitions)** – kurtyna lub płynne przejście obrazu z listy do wpisu

### Klocki ruchu (Motion Primitives – do wrzucania wszędzie)
- [x] `FadeIn` (z kierunkiem: góra, dół, lewo, prawo)
- [x] `ScaleIn` (delikatne pojawienie ze skalą 0.95 -> 1)
- [x] `StaggerContainer` i `StaggerItem` (kaskadowe pojawianie się list i siatek)
- [x] `ScrollReveal` (wyzwalanie raz po wejściu w ekran)
- [x] `ParallaxLayer` (różne prędkości warstw przy scrollu)
- [x] `MagneticWrapper` (nadaje efekt magnetyczny dowolnemu dziecku)
- [x] `SmoothScroll` (spójna konfiguracja płynnego przewijania)

---

## Faza 5: Pakiet SaaS & CRM (Wzrost Studio)

### SaaS — Shell, Auth i Konto
- [x] **Zwijalny Sidebar + Workspace Switcher**
- [x] **Centrum Powiadomień (iOS Core Stack + swipe 1:1)**
- [x] **Pasek Filtrów i Zapisanych Widoków**
- [x] **Widget Wdrożenia Konta (Onboarding)**
- [x] **Karta Logowania (Hasło / Magic Link / OTP + walidacja)**
- [x] **Zarządzanie Zespołem i Rolami**
- [x] **Menedżer Kluczy API i Webhooków**
- [x] **Danger Zone & Hold-to-Confirm**

### CRM — Pipeline, Klienci i Współpraca
- [x] **Tablica Kanban (Deal Pipeline 1:1 + podgląd, edycja i przypisywanie)**
- [x] **Szuflada Szczegółów Rekordu (Slide-over Inspector)**
- [x] **Oś Aktywności i Audit Log (CRM Timeline)**
- [x] **Edycja Inline (Click-to-Edit)**
- [x] **Stos Awatarów + Assignee Picker**
- [x] **Widok Inbox / Ticket Triage (Split-Pane + typing, edycja, usuwanie)**

### Billing, Ustawienia i Power-User Data
- [x] **Liczniki Zużycia i Limitów (Quota Meters)**
- [x] **Panel Subskrypcji i Faktur**
- [x] **Matryca Ustawień + Unsaved Changes Bar**
- [x] **Kalendarz Tygodniowy (Schedule Grid)**
- [x] **Heatmapa Aktywności (12 tygodni)**
- [x] **Lejek Konwersji (Sales Funnel)**
- [x] **Drzewo Projektów / Folderów (Tree Explorer)**

### Gotowe Widoki Złożone (Templates `fullBleed`)
- [x] **CRM Overview Dashboard (Composite)**
- [x] **CRM Deal Workspace (Filter + Kanban + Inspector)**
- [x] **SaaS Organization Settings Hub**

---

## Checklista jakości (sprawdź przed uznaniem komponentu za gotowy)

- [x] **Wszystkie stany:** default, hover, focus-visible (klawiatura!), active, disabled, loading, error
- [x] **Wydajność 60 fps:** animowane tylko `transform`, `opacity` i `clip-path` (bez animowania `width`, `height`, `top`, `left`)
- [x] **Przerwalność:** szybkie najechanie i zjechanie kursorem nie psuje ani nie „zamraża” animacji
- [x] **Responsywność:** działa równie dobrze na 375px (mobile) jak na 1440px (desktop), bez efektów zależnych wyłącznie od hovera
- [x] **Motywy:** kontrast i cienie wyglądają dobrze zarówno w Light Mode, jak i Dark Mode
- [x] **Dostępność:** obsługa Tab / Enter / Escape i `prefers-reduced-motion`
- [x] **Koncentryczne zaokrąglenia:** `R_wewnętrzne = R_zewnętrzne − padding` (np. karta `16px` + padding `12px` → wewnętrzny element `4px`, nigdy ten sam promień wszędzie)
- [x] **Gesty 1:1 i dotyk (`/gestures`):** bezpośredni `transform` 1:1 podczas ciągnięcia, fizyka + `velocity` po puszczeniu, brak `@keyframes` na elementach przerywalnych gestem, `touch-action`, hit target ≥ 44×44px, hover za `@media (hover: hover) and (pointer: fine)`
