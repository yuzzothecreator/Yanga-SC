"use client";

import { Play, Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-yanga-black text-white"
    >
      {/* Full-bleed visual plane */}
      <div className="absolute inset-0 -z-10">
        <div
          className="animate-stadium absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(11,79,38,0.55), rgba(18,18,18,0.35)), url('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yanga-black via-yanga-black/75 to-yanga-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-yanga-black via-transparent to-yanga-black/40" />
        <div className="pattern-speed absolute inset-0 opacity-60" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-yanga-green/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-yanga-gold/15 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-28 sm:justify-center sm:pb-24 lg:px-6">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-5 inline-flex items-center gap-2 border-l-4 border-yanga-gold pl-3 text-xs font-semibold uppercase tracking-[0.25em] text-yanga-gold sm:text-sm">
            {t.hero.badge}
          </p>

          <h1 className="font-display text-5xl leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block text-yanga-gold">Yanga SC</span>
            <span className="mt-2 block text-[0.72em] text-white/95">
              {t.hero.headline}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#youth-cup"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md bg-yanga-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-yanga-black shadow-[0_0_28px_rgba(255,209,0,0.3)] hover:bg-yanga-gold-deep"
            >
              <Trophy className="h-4 w-4" />
              {t.hero.ctaCup}
            </a>
            <a
              href="#news"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm hover:border-yanga-gold hover:text-yanga-gold"
            >
              <Play className="h-4 w-4 fill-current" />
              {t.hero.ctaHighlights}
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yanga-gold/60 to-transparent" />
    </section>
  );
}
