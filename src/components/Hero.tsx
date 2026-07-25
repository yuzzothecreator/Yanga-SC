"use client";

import Image from "next/image";
import { Play, Trophy } from "lucide-react";
import { YangaLogo } from "@/components/YangaLogo";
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
          alt="Benjamin Mkapa Stadium — home of Young Africans SC, Dar es Salaam"
          fill
          priority
          sizes="100vw"
          className="animate-stadium object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yanga-black via-yanga-black/75 to-yanga-green-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-yanga-black via-yanga-black/20 to-yanga-black/55" />
        <div className="pattern-speed absolute inset-0 opacity-40" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-yanga-green/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-yanga-gold/10 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:justify-center sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
            <YangaLogo className="h-14 w-14 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]" glow />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-yanga-gold sm:text-xs sm:tracking-[0.35em]">
                {t.hero.badge}
              </p>
              <p className="mt-1 hidden text-xs text-white/55 sm:block">
                Benjamin Mkapa Stadium · Dar es Salaam
              </p>
            </div>
          </div>

          <h1 className="font-display leading-[0.88] tracking-wide">
            <span className="block text-[3.4rem] text-yanga-gold xs:text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem]">
              Yanga SC
            </span>
            <span className="mt-3 block max-w-2xl text-[1.35rem] leading-tight text-white xs:text-2xl sm:mt-4 sm:text-3xl md:text-4xl">
              {t.hero.headline}
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base md:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 xs:max-w-md sm:mt-9 sm:max-w-none sm:flex-row sm:items-center">
            <a
              href="#youth-cup"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md bg-yanga-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-yanga-black shadow-[0_0_32px_rgba(255,209,0,0.28)] hover:bg-yanga-gold-deep sm:text-sm"
            >
              <Trophy className="h-4 w-4 shrink-0" />
              {t.hero.ctaCup}
            </a>
            <a
              href="#highlights"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm hover:border-yanga-gold hover:text-yanga-gold sm:text-sm"
            >
              <Play className="h-4 w-4 shrink-0 fill-current" />
              {t.hero.ctaHighlights}
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-yanga-black to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yanga-gold/70 to-transparent" />
    </section>
  );
}
