"use client";

import { featuredMatch } from "@/data/matches";
import { useLanguage } from "@/context/LanguageContext";

export function MatchTicker() {
  const { t } = useLanguage();
  const label = t.ticker.champions;
  const item = `${label}: ${featuredMatch.home} ${featuredMatch.score} ${featuredMatch.away} (${t.ticker.derby}) | ${featuredMatch.stadium} · ${featuredMatch.date}`;

  const content = Array.from({ length: 4 }, (_, i) => (
    <span
      key={i}
      className="mx-5 inline-flex items-center gap-2 whitespace-nowrap sm:mx-8 sm:gap-3"
    >
      <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[9px] font-bold tracking-widest text-white sm:text-[10px]">
        FT
      </span>
      <span className="rounded bg-yanga-gold px-2 py-0.5 text-[9px] font-bold tracking-widest text-yanga-black sm:text-[10px]">
        {label}
      </span>
      <span className="text-[11px] sm:text-sm">
        <strong className="text-yanga-gold">{featuredMatch.home}</strong>{" "}
        <span className="font-display text-base text-white sm:text-lg">
          {featuredMatch.score}
        </span>{" "}
        <strong className="text-white">{featuredMatch.away}</strong>
        <span className="text-white/70">
          {" "}
          ({t.ticker.derby}) · {t.ticker.result} | {featuredMatch.stadium}
        </span>
      </span>
      <span className="text-[11px] text-yanga-gold/80 sm:text-sm">
        {featuredMatch.date} · {featuredMatch.time} {t.common.eat}
      </span>
    </span>
  ));

  return (
    <div className="relative z-50 overflow-hidden border-b border-yanga-gold/20 bg-yanga-black text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-yanga-black to-transparent sm:w-12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-yanga-black to-transparent sm:w-12" />
      <div className="flex w-max animate-ticker py-2 sm:py-2.5" aria-label={item}>
        {content}
        {content}
      </div>
    </div>
  );
}
