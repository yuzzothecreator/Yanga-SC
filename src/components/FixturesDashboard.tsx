"use client";

import { useState } from "react";
import { Calendar, MapPin, Ticket, ChevronDown, ChevronUp } from "lucide-react";
import { upcomingMatches, recentResults } from "@/data/matches";
import { standings } from "@/data/standings";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";

type Tab = "upcoming" | "results" | "standings";

export function FixturesDashboard() {
  const { t } = useLanguage();
  const { openTicket } = useModal();
  const [tab, setTab] = useState<Tab>("upcoming");
  const [expanded, setExpanded] = useState<string | null>(recentResults[0]?.id ?? null);

  const tabs: { id: Tab; label: string }[] = [
    { id: "upcoming", label: t.fixtures.upcoming },
    { id: "results", label: t.fixtures.results },
    { id: "standings", label: t.fixtures.standings },
  ];

  return (
    <section id="matches" className="relative scroll-mt-28 bg-yanga-surface py-20 pattern-geo">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
            Match Centre
          </p>
          <h2 className="font-display text-4xl text-yanga-black sm:text-5xl md:text-6xl">
            {t.fixtures.title}
          </h2>
          <p className="mt-3 text-yanga-muted">{t.fixtures.subtitle}</p>
        </div>

        <div
          role="tablist"
          className="mb-8 flex flex-wrap gap-2 rounded-lg bg-yanga-black p-1.5"
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`btn-press flex-1 rounded-md px-4 py-3 text-xs font-bold uppercase tracking-wide transition sm:text-sm ${
                tab === item.id
                  ? "bg-yanga-gold text-yanga-black shadow-[0_0_20px_rgba(255,209,0,0.25)]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "upcoming" && (
          <div className="grid gap-4 md:grid-cols-2">
            {upcomingMatches.map((match) => (
              <article
                key={match.id}
                className="group relative overflow-hidden border border-yanga-green/15 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-yanga-gold/40 hover:shadow-lg"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-yanga-green transition group-hover:bg-yanga-gold" />
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-yanga-green/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yanga-green">
                    {match.competition}
                  </span>
                  {match.isDerby && (
                    <span className="animate-badge rounded bg-yanga-gold px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yanga-black">
                      Derby
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="text-center">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-yanga-green font-display text-lg text-yanga-gold">
                      {match.homeShort}
                    </div>
                    <p className="text-sm font-bold">{match.home}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-display text-2xl text-yanga-muted">VS</p>
                    <p className="text-xs text-yanga-muted">
                      {match.time} {t.common.eat}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-yanga-charcoal font-display text-lg text-white">
                      {match.awayShort}
                    </div>
                    <p className="text-sm font-bold">{match.away}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-yanga-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-yanga-green" />
                    {match.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-yanga-green" />
                    {match.stadium}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={openTicket}
                  className="btn-press mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-yanga-gold py-3 text-xs font-bold uppercase tracking-wide text-yanga-black hover:bg-yanga-gold-deep"
                >
                  <Ticket className="h-4 w-4" />
                  {t.fixtures.buyTicket}
                  {match.ticketPriceTsh
                    ? ` · TSh ${match.ticketPriceTsh.toLocaleString()}`
                    : ""}
                </button>
              </article>
            ))}
          </div>
        )}

        {tab === "results" && (
          <div className="space-y-3">
            {recentResults.map((result) => {
              const isOpen = expanded === result.id;
              return (
                <article
                  key={result.id}
                  className="border border-yanga-green/15 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    className="flex w-full flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between"
                    onClick={() => setExpanded(isOpen ? null : result.id)}
                  >
                    <div className="flex flex-1 items-center justify-between gap-4 sm:justify-start sm:gap-8">
                      <div className="min-w-0 flex-1 text-right sm:text-left">
                        <p className="truncate font-bold">{result.home}</p>
                      </div>
                      <div className="flex items-center gap-2 font-display text-3xl">
                        <span className="text-yanga-green">{result.homeScore}</span>
                        <span className="text-yanga-muted">–</span>
                        <span>{result.awayScore}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">{result.away}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="text-xs text-yanga-muted">
                        <p>{result.date}</p>
                        <p>{result.competition}</p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-yanga-green" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-yanga-green" />
                      )}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="border-t border-yanga-green/10 bg-yanga-surface/80 px-5 py-4">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-yanga-green">
                        {t.fixtures.goalscorers}
                      </p>
                      <p className="mb-4 text-sm text-yanga-charcoal">
                        {result.scorers.join(" · ")}
                      </p>
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-yanga-green">
                        {t.fixtures.stats}
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {(
                          [
                            ["Possession", result.stats.possession, "%"],
                            ["Shots", result.stats.shots, ""],
                            ["On Target", result.stats.shotsOnTarget, ""],
                            ["Corners", result.stats.corners, ""],
                          ] as const
                        ).map(([label, values, suffix]) => (
                          <div key={label} className="rounded-md bg-white p-3">
                            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-yanga-muted">
                              {label}
                            </p>
                            <div className="mb-1 flex justify-between text-sm font-bold">
                              <span className="text-yanga-green">
                                {values[0]}
                                {suffix}
                              </span>
                              <span>
                                {values[1]}
                                {suffix}
                              </span>
                            </div>
                            <div className="flex h-1.5 overflow-hidden rounded-full bg-yanga-charcoal/10">
                              <div
                                className="bg-yanga-green"
                                style={{
                                  width: `${
                                    (values[0] / (values[0] + values[1] || 1)) * 100
                                  }%`,
                                }}
                              />
                              <div
                                className="bg-yanga-gold"
                                style={{
                                  width: `${
                                    (values[1] / (values[0] + values[1] || 1)) * 100
                                  }%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {tab === "standings" && (
          <div className="overflow-x-auto rounded-lg border border-yanga-green/15 bg-white shadow-sm scrollbar-thin">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-yanga-black text-white">
                <tr>
                  {[
                    t.fixtures.pos,
                    t.fixtures.club,
                    t.fixtures.gp,
                    t.fixtures.w,
                    t.fixtures.d,
                    t.fixtures.l,
                    t.fixtures.gf,
                    t.fixtures.ga,
                    t.fixtures.gd,
                    t.fixtures.pts,
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-3 text-xs font-bold uppercase tracking-wider first:pl-5 last:pr-5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {standings.map((row) => (
                  <tr
                    key={row.club}
                    className={`border-t border-yanga-green/10 transition hover:bg-yanga-green/5 ${
                      row.isYanga
                        ? "bg-yanga-gold/15 font-semibold ring-1 ring-inset ring-yanga-gold/40"
                        : ""
                    }`}
                  >
                    <td className="px-3 py-3 first:pl-5">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                          row.rank <= 2
                            ? "bg-yanga-green text-yanga-gold"
                            : "bg-yanga-surface text-yanga-charcoal"
                        }`}
                      >
                        {row.rank}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      {row.club}
                      {row.isYanga && (
                        <span className="ml-2 rounded bg-yanga-green px-1.5 py-0.5 text-[9px] font-bold uppercase text-yanga-gold">
                          YSC
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3">{row.gp}</td>
                    <td className="px-3 py-3">{row.w}</td>
                    <td className="px-3 py-3">{row.d}</td>
                    <td className="px-3 py-3">{row.l}</td>
                    <td className="px-3 py-3">{row.gf}</td>
                    <td className="px-3 py-3">{row.ga}</td>
                    <td className="px-3 py-3">{row.gd}</td>
                    <td className="px-3 py-3 pr-5 font-display text-xl text-yanga-green">
                      {row.pts}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
