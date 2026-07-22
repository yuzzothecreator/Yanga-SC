"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { players, squadMeta, type Position } from "@/data/players";
import { useLanguage } from "@/context/LanguageContext";

type Filter = "ALL" | Position;

export function Squad() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("ALL");

  const filters: { id: Filter; label: string }[] = [
    { id: "ALL", label: t.squad.all },
    { id: "GK", label: t.squad.gk },
    { id: "DF", label: t.squad.df },
    { id: "MF", label: t.squad.mf },
    { id: "FW", label: t.squad.fw },
  ];

  const filtered = useMemo(
    () =>
      filter === "ALL" ? players : players.filter((p) => p.position === filter),
    [filter],
  );

  return (
    <section id="squad" className="scroll-mt-24 bg-white py-14 sm:scroll-mt-28 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
            First Team · {squadMeta.season}
          </p>
          <h2 className="font-display text-3xl text-yanga-black sm:text-5xl md:text-6xl">
            {t.squad.title}
          </h2>
          <p className="mt-3 text-sm text-yanga-muted sm:text-base">
            {t.squad.subtitle} Coach: {squadMeta.coach}.
          </p>
        </div>

        <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-thin sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`btn-press shrink-0 rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wide transition ${
                filter === item.id
                  ? "bg-yanga-green text-yanga-gold"
                  : "bg-yanga-surface text-yanga-charcoal hover:bg-yanga-green/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((player) => (
            <article
              key={player.id}
              className="group relative overflow-hidden border border-yanga-green/10 bg-yanga-surface transition hover:-translate-y-1 hover:border-yanga-gold/50 hover:shadow-xl"
            >
              <div className="relative h-52 overflow-hidden sm:h-56">
                <Image
                  src={player.image}
                  alt={`${player.name} — Yanga SC`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-yanga-black via-yanga-black/20 to-transparent" />
                <span className="absolute left-3 top-3 font-display text-4xl text-yanga-gold/90 sm:text-5xl">
                  {String(player.number).padStart(2, "0")}
                </span>
                <span className="absolute right-3 top-3 rounded bg-black/55 px-2 py-1 text-xs font-bold text-white backdrop-blur">
                  {player.position}
                </span>
                <div className="absolute inset-0 flex items-center justify-center bg-yanga-black/75 opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="rounded-md border border-yanga-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-yanga-gold">
                    {t.squad.viewProfile}
                  </span>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl leading-none text-yanga-black sm:text-2xl">
                    {player.name}
                  </h3>
                  <span className="text-base sm:text-lg" title={player.nationality}>
                    {player.flag}
                  </span>
                </div>
                <p className="text-xs text-yanga-muted">
                  {player.nationality}
                  {player.age ? ` · ${player.age} yrs` : ""}
                </p>
                <div className="mt-3 flex gap-4 border-t border-yanga-green/10 pt-3 text-xs">
                  {player.position === "GK" ? (
                    <div>
                      <p className="font-bold text-yanga-green">
                        {player.cleanSheets ?? 0}
                      </p>
                      <p className="text-yanga-muted">{t.squad.cleanSheets}</p>
                    </div>
                  ) : (
                    <div>
                      <p className="font-bold text-yanga-green">{player.goals}</p>
                      <p className="text-yanga-muted">{t.squad.goals}</p>
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-yanga-gold">#{player.number}</p>
                    <p className="text-yanga-muted">Squad No.</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
