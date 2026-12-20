"use client";

import { useState, type FormEvent } from "react";
import { FloatingInput } from "@/components/ui/forms/floating-input";
import { OtpInput, type OtpStatus } from "@/components/ui/forms/otp-input";
import { cn } from "@/lib/cn";

const MODES = [
  { id: "password", label: "Hasło" },
  { id: "magic", label: "Magic Link" },
  { id: "otp", label: "Kod OTP" },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthCard({ className }: { className?: string }) {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [emailShake, setEmailShake] = useState(0);
  const [passwordShake, setPasswordShake] = useState(0);

  const [otp, setOtp] = useState("");
  const [otpStatus, setOtpStatus] = useState<OtpStatus>("idle");
  const [otpShake, setOtpShake] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const modeIdx = MODES.findIndex((m) => m.id === mode);

  const handleOtpChange = (val: string) => {
    setOtp(val);
    if (val.length < 6) {
      setOtpStatus("idle");
      return;
    }
    if (val === "123123") {
      setOtpStatus("success");
      window.setTimeout(() => setStatus("success"), 750);
    } else {
      setOtpStatus("error");
      setOtpShake((k) => k + 1);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!EMAIL_RE.test(email.trim())) {
      setEmailError("Podaj poprawny adres e-mail (np. jan@firma.pl)");
      setEmailShake((k) => k + 1);
      valid = false;
    } else {
      setEmailError(undefined);
    }

    if (mode === "password") {
      if (password.length < 6) {
        setPasswordError("Hasło musi mieć minimum 6 znaków");
        setPasswordShake((k) => k + 1);
        valid = false;
      } else {
        setPasswordError(undefined);
      }
    }

    if (!valid) return;

    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 650);
  };

  return (
    /* Single clean container — no nested double card */
    <div
      className={cn(
        "ui-elevation-md ui-border-gradient w-full max-w-[420px] rounded-[22px] bg-[var(--stage-card,var(--surface))] p-6",
        className
      )}
    >
      {/* Header */}
      <div className="mb-5 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--stage-fg,var(--foreground))] font-mono text-xs font-bold text-[var(--stage-bg,var(--background))]">
          WS
        </div>
        <h3 className="text-base font-semibold tracking-tight">
          Zaloguj się do Wzrost CRM
        </h3>
        <p className="mt-1 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
          Wybierz preferowaną metodę uwierzytelniania
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="relative mb-5 grid grid-cols-3 rounded-[12px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/75 p-1">
        <span
          aria-hidden="true"
          style={{ transform: `translate3d(${modeIdx * 100}%, 0, 0)` }}
          className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-[8px] bg-[var(--stage-card,var(--surface))] shadow-2xs transition-transform duration-260 ease-[var(--ui-ease-out-expo)]"
        />
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setStatus("idle");
              setEmailError(undefined);
              setPasswordError(undefined);
            }}
            className={cn(
              "relative z-10 py-1.5 text-[11px] font-medium transition-colors cursor-pointer",
              mode === m.id
                ? "text-[var(--stage-fg,var(--foreground))]"
                : "text-[var(--stage-muted,var(--foreground-muted))]"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {status === "success" ? (
        <div className="flex flex-col items-center py-6 text-center">
          <div className="ui-confirm-pulse flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div className="mt-3 text-sm font-semibold">
            {mode === "magic"
              ? "Link wysłany na skrzynkę"
              : "Zalogowano pomyślnie"}
          </div>
          <p className="mt-1 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
            {mode === "magic"
              ? `Sprawdź adres ${email} — link wygasa za 10 minut.`
              : "Sesja aktywna · przekierowywanie do panelu..."}
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setOtp("");
              setOtpStatus("idle");
            }}
            className="mt-4 rounded-full border border-[var(--stage-border,var(--border))] px-3.5 py-1.5 text-xs font-medium hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
          >
            Wróć do logowania
          </button>
        </div>
      ) : mode === "otp" ? (
        <div className="flex flex-col items-center space-y-4 py-2">
          <p className="text-center text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
            Wpisz 6-cyfrowy kod wysłany na{" "}
            <strong className="text-[var(--stage-fg,var(--foreground))]">
              {email || "kacper@wzrost.studio"}
            </strong>{" "}
            <span className="font-mono text-[11px]">(PIN: 123 123)</span>
          </p>
          <div className="flex w-full justify-center">
            <OtpInput
              length={6}
              value={otp}
              onChange={handleOtpChange}
              status={otpStatus}
              shakeKey={otpShake}
            />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <FloatingInput
            label="Adres e-mail"
            type="email"
            value={email}
            error={emailError}
            shakeKey={emailShake}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(undefined);
            }}
          />
          {mode === "password" && (
            <FloatingInput
              label="Hasło"
              type="password"
              value={password}
              error={passwordError}
              shakeKey={passwordShake}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError(undefined);
              }}
            />
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--stage-fg,var(--foreground))] text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-[scale,opacity] duration-180 active:scale-[0.97] disabled:opacity-70 cursor-pointer"
          >
            {status === "loading" && (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {status === "loading"
              ? "Weryfikowanie..."
              : mode === "magic"
                ? "Wyślij Magic Link"
                : "Zaloguj się"}
          </button>
        </form>
      )}
    </div>
  );
}
