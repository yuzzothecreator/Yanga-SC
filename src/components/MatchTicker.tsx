"use client";

import { featuredMatch } from "@/data/matches";
import { useLanguage } from "@/context/LanguageContext";

export function MatchTicker() {
  const { t } = useLanguage();
  const item = `${t.ticker.upcoming}: ${featuredMatch.home} ${t.ticker.vs} ${featuredMatch.away} (${t.ticker.derby}) | ${featuredMatch.stadium} · ${featuredMatch.date} ${featuredMatch.time} ${t.common.eat}`;

  const content = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="mx-8 inline-flex items-center gap-3 whitespace-nowrap">
      <span className="glow-live inline-flex h-2 w-2 rounded-full bg-yanga-gold" />
      <span className="rounded bg-yanga-gold px-2 py-0.5 text-[10px] font-bold tracking-widest text-yanga-black">
        {t.ticker.upcoming}
      </span>
      <span>
        <strong className="text-yanga-gold">{featuredMatch.home}</strong>{" "}
        {t.ticker.vs}{" "}
        <strong className="text-white">{featuredMatch.away}</strong>
        <span className="text-white/70">
          {" "}
          ({t.ticker.derby}) | {featuredMatch.stadium}
        </span>
      </span>
      <span className="text-yanga-gold/80">
        {featuredMatch.date} · {featuredMatch.time} {t.common.eat}
      </span>
    </span>
  ));

  return (
    <div className="relative z-50 overflow-hidden border-b border-yanga-gold/20 bg-yanga-black text-xs text-white sm:text-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-yanga-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-yanga-black to-transparent" />
      <div className="flex w-max animate-ticker py-2.5" aria-label={item}>
        {content}
        {content}
      </div>
    </div>
  );
}
