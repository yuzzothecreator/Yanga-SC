"use client";

import Image from "next/image";
import { Play, Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-yanga-black text-white"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/crowd-celebration.jpg"
          alt="Football celebration atmosphere"
          fill
          priority
          sizes="100vw"
          className="animate-stadium object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yanga-black via-yanga-black/80 to-yanga-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-yanga-black via-transparent to-yanga-black/50" />
        <div className="pattern-speed absolute inset-0 opacity-50" />
        <div className="absolute -left-16 top-1/4 h-56 w-56 rounded-full bg-yanga-green/30 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-yanga-gold/15 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-16 pt-24 xs:pb-20 sm:justify-center sm:px-6 sm:pb-24 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex max-w-full border-l-4 border-yanga-gold pl-3 text-[10px] font-semibold uppercase leading-snug tracking-[0.18em] text-yanga-gold sm:mb-5 sm:text-xs sm:tracking-[0.25em] md:text-sm">
            {t.hero.badge}
          </p>

          <h1 className="font-display text-[2.6rem] leading-[0.95] text-white xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block text-yanga-gold">Yanga SC</span>
            <span className="mt-2 block text-[0.68em] text-white/95 sm:text-[0.72em]">
              {t.hero.headline}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-base md:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 xs:max-w-md sm:mt-8 sm:max-w-none sm:flex-row sm:items-center">
            <a
              href="#youth-cup"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md bg-yanga-gold px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-yanga-black shadow-[0_0_28px_rgba(255,209,0,0.3)] hover:bg-yanga-gold-deep sm:px-6 sm:text-sm"
            >
              <Trophy className="h-4 w-4 shrink-0" />
              {t.hero.ctaCup}
            </a>
            <a
              href="#highlights"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm hover:border-yanga-gold hover:text-yanga-gold sm:px-6 sm:text-sm"
            >
              <Play className="h-4 w-4 shrink-0 fill-current" />
              {t.hero.ctaHighlights}
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yanga-gold/60 to-transparent" />
    </section>
  );
}
