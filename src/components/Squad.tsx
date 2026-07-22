"use client";

import { useMemo, useState } from "react";
import { players, type Position } from "@/data/players";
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
    <section id="squad" className="scroll-mt-28 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
            First Team
          </p>
          <h2 className="font-display text-4xl text-yanga-black sm:text-5xl md:text-6xl">
            {t.squad.title}
          </h2>
          <p className="mt-3 text-yanga-muted">{t.squad.subtitle}</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`btn-press rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wide transition ${
                filter === item.id
                  ? "bg-yanga-green text-yanga-gold"
                  : "bg-yanga-surface text-yanga-charcoal hover:bg-yanga-green/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((player) => (
            <article
              key={player.id}
              className="group relative overflow-hidden border border-yanga-green/10 bg-yanga-surface transition hover:-translate-y-1 hover:border-yanga-gold/50 hover:shadow-xl"
            >
              <div
                className="relative flex h-48 items-end justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(160deg, ${player.accent} 0%, #121212 85%)`,
                }}
              >
                <div className="pattern-speed absolute inset-0 opacity-40" />
                <span className="absolute left-3 top-3 font-display text-5xl text-white/20">
                  {String(player.number).padStart(2, "0")}
                </span>
                <span className="absolute right-3 top-3 rounded bg-black/40 px-2 py-1 text-xs font-bold text-white backdrop-blur">
                  {player.position}
                </span>
                <div className="relative mb-[-8px] flex h-36 w-36 items-end justify-center rounded-t-full bg-gradient-to-t from-black/40 to-transparent">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-yanga-gold/60 bg-yanga-charcoal font-display text-4xl text-yanga-gold">
                    {player.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-yanga-black/80 opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="rounded-md border border-yanga-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-yanga-gold">
                    {t.squad.viewProfile}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <h3 className="font-display text-2xl leading-none text-yanga-black">
                    {player.name}
                  </h3>
                  <span className="text-lg" title={player.nationality}>
                    {player.flag}
                  </span>
                </div>
                <p className="text-xs text-yanga-muted">{player.nationality}</p>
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
