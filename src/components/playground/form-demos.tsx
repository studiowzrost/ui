"use client";

import { useState } from "react";
import type { FormAccent } from "@/components/ui/forms/accent";
import { FloatingInput } from "@/components/ui/forms/floating-input";
import { AutoResizeTextarea } from "@/components/ui/forms/auto-resize-textarea";
import {
  AnimatedCheckbox,
  AnimatedRadioGroup,
} from "@/components/ui/forms/choice-controls";
import { OtpInput, type OtpStatus } from "@/components/ui/forms/otp-input";
import { RangeSlider } from "@/components/ui/forms/range-slider";
import { Combobox } from "@/components/ui/forms/combobox";
import { SearchInput } from "@/components/ui/forms/search-input";
import { FileDropzone } from "@/components/ui/forms/file-dropzone";
import {
  DateRangePicker,
  type DateRange,
} from "@/components/ui/forms/date-range-picker";
import { MultiStepWizard } from "@/components/ui/forms/multi-step-wizard";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";

export function FloatingInputDemo({
  state,
  accent,
}: {
  state: "interactive" | "error" | "success";
  accent: FormAccent;
}) {
  const [email, setEmail] = useState("kontakt@wzroststudio.pl");
  const [shakeKey, setShakeKey] = useState(0);
  const [submittedError, setSubmittedError] = useState<string | undefined>(
    undefined
  );

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const error =
    state === "error"
      ? "Podaj poprawny adres e-mail (np. jan@firma.pl)"
      : submittedError;

  const success =
    state === "success" || (state === "interactive" && !error && isValid);

  const handleValidate = () => {
    if (!isValid) {
      setSubmittedError("Podaj poprawny adres e-mail (np. jan@firma.pl)");
      setShakeKey((k) => k + 1);
    } else {
      setSubmittedError(undefined);
    }
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FloatingInput
        label="Adres e-mail"
        type="email"
        accent={accent}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (submittedError) setSubmittedError(undefined);
        }}
        error={error}
        success={success}
        shakeKey={shakeKey}
        helperText="Wyślemy wycenę w ciągu 24 godzin."
      />

      {state === "interactive" && (
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setEmail("zly-mail");
              setSubmittedError("Podaj poprawny adres e-mail (np. jan@firma.pl)");
              setShakeKey((k) => k + 1);
            }}
            className="text-xs text-[var(--stage-muted)] underline underline-offset-4 hover:text-current cursor-pointer"
          >
            Wywołaj błąd (shake)
          </button>
          <PrimaryButton size="sm" onClick={handleValidate}>
            Sprawdź
          </PrimaryButton>
        </div>
      )}
    </div>
  );
}

export function AutoResizeTextareaDemo({ accent }: { accent: FormAccent }) {
  const [text, setText] = useState(
    "Potrzebujemy nowej strony dla naszego SaaS-a — zależy nam na szybkości 99/100 i dopracowanych mikro-animacjach."
  );

  return (
    <AutoResizeTextarea
      label="Opisz krótko projekt (wciśnij Enter, aby poczuć płynne rozsuwanie)"
      accent={accent}
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Wpisz kilka linii — pole płynnie dopasuje wysokość..."
      maxLength={280}
    />
  );
}

export function ChoiceControlsDemo({ accent }: { accent: FormAccent }) {
  const [newsletter, setNewsletter] = useState(true);
  const [terms, setTerms] = useState(false);
  const [plan, setPlan] = useState("pro");

  return (
    <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
      <div className="space-y-2">
        <span className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--stage-muted)]">
          Checkbox (SVG Path Draw)
        </span>
        <AnimatedCheckbox
          checked={newsletter}
          onChange={setNewsletter}
          accent={accent}
          label="Powiadomienia o nowych komponentach"
          description="Raz w tygodniu, bez spamu."
        />
        <AnimatedCheckbox
          checked={terms}
          onChange={setTerms}
          accent={accent}
          label="Akceptuję regulamin i politykę prywatności"
        />
      </div>

      <div className="space-y-2">
        <span className="px-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--stage-muted)]">
          Radio Group (Spring Dot)
        </span>
        <AnimatedRadioGroup
          name="demo-plan"
          value={plan}
          onChange={setPlan}
          accent={accent}
          options={[
            {
              value: "starter",
              label: "Landing Page",
              description: "Realizacja w 7 dni roboczych",
            },
            {
              value: "pro",
              label: "Strona + Design System",
              description: "Kompletna biblioteka komponentów",
            },
          ]}
        />
      </div>
    </div>
  );
}

const VALID_PIN = "123123";

export function OtpInputDemo({ accent }: { accent: FormAccent }) {
  const [code, setCode] = useState("");
  const [shakeKey, setShakeKey] = useState(0);

  const status: OtpStatus =
    code.length === 6 ? (code === VALID_PIN ? "success" : "error") : "idle";

  const handleChange = (next: string) => {
    setCode(next);
    if (next.length === 6 && next !== VALID_PIN) {
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <OtpInput
        value={code}
        onChange={handleChange}
        status={status}
        shakeKey={shakeKey}
        accent={accent}
      />

      {/* Smooth status hint */}
      <div className="min-h-6 flex items-center justify-center">
        {status === "error" && (
          <div className="ui-state-enter inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-500">
            Nieprawidłowy kod — wpisz{" "}
            <span className="font-mono font-semibold">123 123</span>
          </div>
        )}

        {status === "idle" && (
          <p className="text-xs text-[var(--stage-muted)]">
            Wpisz lub wklej{" "}
            <span className="font-mono font-medium text-[var(--stage-fg)]">
              123 123
            </span>{" "}
            (albo inny kod, żeby zobaczyć błąd)
          </p>
        )}
      </div>
    </div>
  );
}

export function RangeSliderDemo({ accent }: { accent: FormAccent }) {
  const [budget, setBudget] = useState(14000);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4 pt-6">
      <RangeSlider
        label="Budżet projektu"
        accent={accent}
        value={budget}
        onChange={setBudget}
        min={4000}
        max={30000}
        step={500}
        unit=" zł"
      />
      <p className="text-center text-xs text-[var(--stage-muted)]">
        Przeciągnij szybko w lewo i prawo — dymek przechyla się zgodnie z
        prędkością ruchu.
      </p>
    </div>
  );
}

export function ComboboxDemo({ accent }: { accent: FormAccent }) {
  const [framework, setFramework] = useState("nextjs");

  return (
    <div className="flex flex-col items-center gap-3 pb-48 pt-4">
      <Combobox
        accent={accent}
        value={framework}
        onChange={setFramework}
        placeholder="Wybierz technologię..."
        searchPlaceholder="Filtruj stack..."
        options={[
          { value: "nextjs", label: "Next.js (App Router)", meta: "React" },
          { value: "astro", label: "Astro", meta: "Static / Islands" },
          { value: "vite", label: "Vite + React", meta: "SPA" },
          { value: "remix", label: "React Router v7", meta: "Fullstack" },
          { value: "svelte", label: "SvelteKit", meta: "Compiler" },
        ]}
      />
      <span className="font-mono text-[11px] text-[var(--stage-muted)]">
        Wybrano: {framework}
      </span>
    </div>
  );
}

export function SearchInputDemo({
  accent,
  expandable,
}: {
  accent: FormAccent;
  expandable: boolean;
}) {
  const [query, setQuery] = useState("");

  return (
    <div className="flex w-full flex-col items-center gap-3 pb-44 pt-4">
      <SearchInput
        value={query}
        onChange={setQuery}
        accent={accent}
        expandable={expandable}
        suggestions={[
          { id: "1", label: "Bottom Sheet (1:1 Gest)", category: "Nakładki" },
          { id: "2", label: "Magnetic Button", category: "Przyciski" },
          { id: "3", label: "OTP Code Input", category: "Formularze" },
          { id: "4", label: "Skala typografii", category: "Fundamenty" },
          { id: "5", label: "Spotlight Glow Card", category: "Karty" },
          { id: "6", label: "Bento Grid", category: "Karty" },
        ]}
      />
      <p className="text-xs text-[var(--stage-muted)]">
        Kliknij pole, wpisz frazę i wybierz strzałkami + Enter.
      </p>
    </div>
  );
}

export function FileDropzoneDemo({ accent }: { accent: FormAccent }) {
  return <FileDropzone accent={accent} />;
}

export function DateRangePickerDemo({
  accent,
  mode,
}: {
  accent: FormAccent;
  mode: "range" | "single";
}) {
  const [range, setRange] = useState<DateRange>(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 10);
    const end = new Date(now.getFullYear(), now.getMonth(), 16);
    return { start, end };
  });

  return (
    <DateRangePicker
      mode={mode}
      value={range}
      onChange={setRange}
      accent={accent}
    />
  );
}

export function MultiStepWizardDemo({ accent }: { accent: FormAccent }) {
  const [projectType, setProjectType] = useState("landing");
  const [company, setCompany] = useState("Wzrost Studio");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [shakeKey, setShakeKey] = useState(0);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const validateEmailStep = () => {
    if (!isEmailValid) {
      setEmailError("Podaj poprawny adres e-mail (np. jan@firma.pl)");
      setShakeKey((k) => k + 1);
      return false;
    }
    setEmailError(undefined);
    return true;
  };

  return (
    <MultiStepWizard
      accent={accent}
      steps={[
        {
          id: "scope",
          title: "Zakres",
          description: "Jaki typ projektu planujesz?",
          content: (
            <AnimatedRadioGroup
              name="wizard-scope"
              value={projectType}
              onChange={setProjectType}
              accent={accent}
              options={[
                {
                  value: "landing",
                  label: "Landing Page",
                  description: "Szybka strona sprzedażowa",
                },
                {
                  value: "system",
                  label: "Strona + Design System",
                  description: "Rozbudowana biblioteka UI",
                },
              ]}
            />
          ),
        },
        {
          id: "brand",
          title: "Marka",
          description: "Jak nazywa się Twój projekt?",
          content: (
            <FloatingInput
              label="Nazwa firmy lub produktu"
              accent={accent}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          ),
        },
        {
          id: "contact",
          title: "Kontakt",
          description: "Gdzie mamy wysłać wycenę?",
          validate: validateEmailStep,
          content: (
            <FloatingInput
              label="Adres e-mail"
              type="email"
              accent={accent}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(undefined);
              }}
              error={emailError}
              success={!emailError && isEmailValid}
              shakeKey={shakeKey}
              helperText="Wpisz poprawny e-mail, aby odblokować wysyłkę (albo kliknij Wyślij na pusto, żeby zobaczyć błąd)."
            />
          ),
        },
      ]}
    />
  );
}
