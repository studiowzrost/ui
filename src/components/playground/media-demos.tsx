"use client";

import { BeforeAfterSlider } from "@/components/ui/media/before-after-slider";
import { PhysicsCarousel } from "@/components/ui/media/physics-carousel";
import { LightboxGallery } from "@/components/ui/media/lightbox-gallery";
import { VideoShowcase } from "@/components/ui/media/video-showcase";
import { ParallaxImage } from "@/components/ui/media/parallax-image";

export function BeforeAfterDemo() {
  return (
    <BeforeAfterSlider
      beforeLabel="Przed (Stary UI)"
      afterLabel="Po (Wzrost Studio)"
      before={
        <div className="flex h-full w-full flex-col justify-between bg-zinc-200 p-6 text-zinc-700">
          <div className="font-mono text-xs uppercase">Wersja 1.0</div>
          <div>
            <div className="text-xl font-bold">Standardowy szablon</div>
            <p className="mt-1 text-xs text-zinc-500">
              Brak hierarchii, ciężkie biblioteki, LCP 3.4s.
            </p>
          </div>
        </div>
      }
      after={
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950 p-6 text-white">
          <div className="font-mono text-xs uppercase text-emerald-400">
            Wersja 2.0 • 99/100
          </div>
          <div>
            <div className="text-xl font-semibold tracking-tight">
              System Wzrost Studio
            </div>
            <p className="mt-1 text-xs text-zinc-300">
              Koncentryczne detale, 0 KB bibliotek animacji, LCP 0.6s.
            </p>
          </div>
        </div>
      }
    />
  );
}

export function PhysicsCarouselDemo() {
  const slides = [
    {
      id: "c1",
      tag: "Slajd 01 • Gesty 1:1",
      title: "Przeciągaj myszką albo palcem",
      desc: "Bezpośredni zapis transform w Pointer Events + snap po przekroczeniu dystansu lub prędkości rzutu.",
      bg: "bg-gradient-to-br from-zinc-900 to-zinc-800",
    },
    {
      id: "c2",
      tag: "Slajd 02 • Rubber-band",
      title: "Miękki opór na krawędziach",
      desc: "Spróbuj pociągnąć w bok na pierwszym lub ostatnim slajdzie, aby poczuć fizyczny opór.",
      bg: "bg-gradient-to-br from-sky-900 to-zinc-950",
    },
    {
      id: "c3",
      tag: "Slajd 03 • Przerwalność",
      title: "Złap slajd w trakcie animacji",
      desc: "Możesz przerwać przejście w dowolnej milisekundzie — zero @keyframes, czysty transition + DOMMatrix.",
      bg: "bg-gradient-to-br from-emerald-900 to-zinc-950",
    },
  ];

  return (
    <PhysicsCarousel
      slides={slides.map((s) => ({
        id: s.id,
        content: (
          <div
            className={`flex h-52 flex-col justify-between rounded-[12px] p-5 text-white ${s.bg}`}
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/70">
              {s.tag}
            </span>
            <div>
              <h4 className="text-lg font-semibold tracking-tight">{s.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-white/75">
                {s.desc}
              </p>
            </div>
          </div>
        ),
      }))}
    />
  );
}

export function LightboxGalleryDemo() {
  return (
    <LightboxGallery
      items={[
        {
          id: "g1",
          title: "Design System",
          meta: "01 • Tokeny i typografia",
          gradient: "bg-gradient-to-br from-sky-700 to-zinc-950",
        },
        {
          id: "g2",
          title: "SaaS Dashboard",
          meta: "02 • Analityka w czasie rzeczywistym",
          gradient: "bg-gradient-to-br from-emerald-700 to-zinc-950",
        },
        {
          id: "g3",
          title: "Landing Page",
          meta: "03 • 99/100 Lighthouse",
          gradient: "bg-gradient-to-br from-amber-600 to-zinc-950",
        },
      ]}
    />
  );
}

export function VideoShowcaseDemo() {
  return <VideoShowcase />;
}

export function ParallaxImageDemo({ speed }: { speed: number }) {
  return <ParallaxImage speed={speed} />;
}
