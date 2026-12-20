"use client";

import {
  Surface,
  SurfaceInner,
  type SurfaceBorder,
  type SurfaceElevation,
} from "@/components/ui/foundations/surface";
import { Typography } from "@/components/ui/foundations/typography";

interface ElevationSpecimenProps {
  mode: "shadows" | "borders" | "concentric";
  radius: number;
  padding: number;
}

const ELEVATION_LEVELS: {
  level: SurfaceElevation;
  name: string;
  useCase: string;
}[] = [
  {
    level: "xs",
    name: "Elevation XS",
    useCase: "Pola formularzy, małe tagi, przyciski pomocnicze",
  },
  {
    level: "sm",
    name: "Elevation SM",
    useCase: "Karty w siatce, kafelki Bento, panele KPI",
  },
  {
    level: "md",
    name: "Elevation MD",
    useCase: "Dropdowny, popovery, pływająca nawigacja",
  },
  {
    level: "lg",
    name: "Elevation LG",
    useCase: "Okna modalne (Dialog), Command Palette, toasty",
  },
];

const BORDER_STYLES: {
  border: SurfaceBorder;
  name: string;
  token: string;
  desc: string;
}[] = [
  {
    border: "hairline",
    name: "Hairline 1px",
    token: "ring-1",
    desc: "Czysta, jednolita linia 1px dla podstawowych kontenerów i separatorów.",
  },
  {
    border: "gradient",
    name: "1px Gradient Highlight",
    token: ".ui-border-gradient",
    desc: "Kierunkowy gradient 1px (mask-composite) — światło łapie górną krawędź i miękko zanika ku dołowi.",
  },
  {
    border: "specular",
    name: "Gradient + Top Specular",
    token: "border='specular'",
    desc: "Ramka gradientowa z subtelnym górnym refleksem — idealna dla wyróżnionych kart SaaS i modali.",
  },
];

export function ElevationSpecimen({
  mode,
  radius,
  padding,
}: ElevationSpecimenProps) {
  const innerRadius = Math.max(4, radius - padding);

  if (mode === "shadows") {
    return (
      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        {ELEVATION_LEVELS.map((item) => (
          <Surface
            key={item.level}
            elevation={item.level}
            border="none"
            radius={radius}
            padding={padding}
            className="hover:-translate-y-0.5"
          >
            <SurfaceInner className="p-4">
              <div className="flex items-center justify-between">
                <Typography variant="label">{item.name}</Typography>
                <span className="font-mono text-[11px] text-[var(--stage-muted)]">
                  --ui-shadow-{item.level}
                </span>
              </div>
              <Typography variant="body-sm" muted className="mt-1.5">
                {item.useCase}
              </Typography>
            </SurfaceInner>
          </Surface>
        ))}
      </div>
    );
  }

  if (mode === "borders") {
    return (
      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {BORDER_STYLES.map((item) => (
          <Surface
            key={item.border}
            elevation="sm"
            border={item.border}
            radius={radius}
            padding={padding}
            className="flex flex-col justify-between"
          >
            <div className="p-2">
              <span className="inline-block rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--stage-muted)] ring-1 ring-[var(--stage-border)]">
                {item.token}
              </span>
              <Typography variant="h4" className="mt-3">
                {item.name}
              </Typography>
              <Typography variant="body-sm" muted className="mt-1.5">
                {item.desc}
              </Typography>
            </div>
            <SurfaceInner className="mt-4 px-3 py-2 text-center font-mono text-[11px] text-[var(--stage-muted)]">
              R_wew: {innerRadius}px
            </SurfaceInner>
          </Surface>
        ))}
      </div>
    );
  }

  return (
    <div className="grid w-full max-w-3xl gap-5 sm:grid-cols-2">
      {/* Good: Concentric */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <Typography variant="eyebrow" className="text-emerald-500">
            Poprawnie (Koncentryczne)
          </Typography>
          <span className="font-mono text-[11px] text-[var(--stage-muted)]">
            {radius} − {padding} = {innerRadius}px
          </span>
        </div>

        <Surface
          elevation="md"
          border="specular"
          radius={radius}
          padding={padding}
        >
          <SurfaceInner className="flex h-36 flex-col justify-between bg-gradient-to-br from-indigo-500/20 via-indigo-500/5 to-transparent p-4 ring-1 ring-[var(--stage-border)]">
            <span className="font-mono text-[11px] text-[var(--stage-muted)]">
              Media / Obrazek ({innerRadius}px)
            </span>
            <Typography variant="h4">Rogi pasują optycznie</Typography>
          </SurfaceInner>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="px-1 text-xs text-[var(--stage-muted)]">
              Zew: {radius}px • Pad: {padding}px
            </span>
            <button
              type="button"
              style={{ borderRadius: `${innerRadius}px` }}
              className="bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-transform active:scale-[0.97] dark:bg-white dark:text-zinc-950 cursor-pointer"
            >
              Akcja ({innerRadius}px)
            </button>
          </div>
        </Surface>
      </div>

      {/* Bad: Same radius everywhere */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <Typography variant="eyebrow" className="text-rose-400">
            Błąd (Ten sam promień)
          </Typography>
          <span className="font-mono text-[11px] text-[var(--stage-muted)]">
            {radius}px wewnątrz {radius}px
          </span>
        </div>

        <div
          style={{ borderRadius: `${radius}px`, padding: `${padding}px` }}
          className="ui-elevation-md ui-border-gradient relative bg-[var(--stage-card)]"
        >
          <div
            style={{ borderRadius: `${radius}px` }}
            className="flex h-36 flex-col justify-between bg-gradient-to-br from-rose-500/15 via-rose-500/5 to-transparent p-4 ring-1 ring-[var(--stage-border)]"
          >
            <span className="font-mono text-[11px] text-[var(--stage-muted)]">
              Media / Obrazek ({radius}px)
            </span>
            <Typography variant="h4">Nierówna szczelina w rogach</Typography>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="px-1 text-xs text-[var(--stage-muted)]">
              Zew: {radius}px • Wew: {radius}px
            </span>
            <button
              type="button"
              style={{ borderRadius: `${radius}px` }}
              className="bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-transform active:scale-[0.97] dark:bg-white dark:text-zinc-950 cursor-pointer"
            >
              Akcja ({radius}px)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
