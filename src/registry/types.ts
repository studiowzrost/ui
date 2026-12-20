import type { ReactNode } from "react";

export type ComponentCategory =
  | "Fundamenty systemu"
  | "Przyciski i mikrointerakcje"
  | "Formularze i pola"
  | "Nawigacja"
  | "Nakładki i okna"
  | "Feedback i stany"
  | "Karty i powierzchnie"
  | "Animacje tekstu"
  | "Media i prezentacja"
  | "Sekcje sprzedażowe"
  | "Dane i wykresy"
  | "Zaawansowane i gesty"
  | "Motion Primitives"
  | "Standard Wzrost Studio"
  | "SaaS — Shell i Konto"
  | "CRM — Pipeline i Praca"
  | "SaaS — Billing i Ustawienia"
  | "Gotowe widoki (Templates)";

export type Priority = "P1" | "P2" | "P3";

export type ControlDef =
  | {
      type: "select";
      key: string;
      label: string;
      options: { label: string; value: string }[];
      defaultValue: string;
    }
  | {
      type: "range";
      key: string;
      label: string;
      min: number;
      max: number;
      step: number;
      unit?: string;
      defaultValue: number;
    }
  | {
      type: "boolean";
      key: string;
      label: string;
      defaultValue: boolean;
    };

export type ControlValues = Record<string, string | number | boolean>;

export interface PlaygroundItem {
  id: string;
  name: string;
  category: ComponentCategory;
  priority: Priority;
  description: string;
  filePath: string;
  dependencies: string[];
  controls: ControlDef[];
  /** Render edge-to-edge inside a taller showcase stage (ideal for full sections) */
  fullBleed?: boolean;
  code: string;
  render: (props: {
    values: ControlValues;
    speed: number;
    stageTheme: "dark" | "light";
  }) => ReactNode;
}
