"use client";

import { useState } from "react";
import { Calendar, MapPin, Ticket, ChevronDown, ChevronUp, Trophy } from "lucide-react";
import { ClubLogo } from "@/components/YangaLogo";
import { upcomingMatches, recentResults } from "@/data/matches";
import { getClubLogo } from "@/data/logos";
import { seasonMeta, standings } from "@/data/standings";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";

type Tab = "upcoming" | "results" | "standings";

export function FixturesDashboard() {
  const { t } = useLanguage();
  const { openTicket } = useModal();
  const [tab, setTab] = useState<Tab>("standings");
  const [expanded, setExpanded] = useState<string | null>(recentResults[0]?.id ?? null);

  const tabs: { id: Tab; label: string }[] = [
    { id: "standings", label: t.fixtures.standings },
    { id: "results", label: t.fixtures.results },
    { id: "upcoming", label: t.fixtures.upcoming },
  ];

  return (
    <section
      id="matches"
      className="relative scroll-mt-24 bg-yanga-surface py-14 pattern-geo sm:scroll-mt-28 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
              {t.sections.matchCentre}
            </p>
            <h2 className="font-display text-3xl text-yanga-black sm:text-5xl md:text-6xl">
              {t.fixtures.title}
            </h2>
            <p className="mt-3 text-sm text-yanga-muted sm:text-base">{t.fixtures.subtitle}</p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-md border border-yanga-gold/40 bg-yanga-black px-3 py-2 text-xs font-bold uppercase tracking-wide text-yanga-gold sm:px-4">
            <Trophy className="h-4 w-4 shrink-0" />
            {seasonMeta.champions} · {seasonMeta.season}
          </div>
        </div>

        <div
          role="tablist"
          className="mb-6 flex gap-1 overflow-x-auto rounded-lg bg-yanga-black p-1.5 scrollbar-thin sm:mb-8 sm:gap-2"
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`btn-press min-w-[7.5rem] flex-1 rounded-md px-3 py-2.5 text-[10px] font-bold uppercase tracking-wide transition sm:min-w-0 sm:px-4 sm:py-3 sm:text-sm ${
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
                className="group relative overflow-hidden border border-yanga-green/15 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-yanga-gold/40 hover:shadow-lg sm:p-5"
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
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1 text-center">
                    <div className="mx-auto mb-2 flex justify-center">
                      <ClubLogo
                        name={match.home}
                        src={getClubLogo(match.home) ?? getClubLogo(match.homeShort)}
                        size={48}
                      />
                    </div>
                    <p className="truncate text-xs font-bold sm:text-sm">{match.home}</p>
                  </div>
                  <div className="shrink-0 text-center">
                    <p className="font-display text-xl text-yanga-muted sm:text-2xl">VS</p>
                    <p className="text-[10px] text-yanga-muted sm:text-xs">
                      {match.time} {t.common.eat}
                    </p>
                  </div>
                  <div className="min-w-0 flex-1 text-center">
                    <div className="mx-auto mb-2 flex justify-center">
                      <ClubLogo
                        name={match.away}
                        src={getClubLogo(match.away) ?? getClubLogo(match.awayShort)}
                        size={48}
                      />
                    </div>
                    <p className="truncate text-xs font-bold sm:text-sm">{match.away}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-2 text-xs text-yanga-muted sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-yanga-green" />
                    {match.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-yanga-green" />
                    {match.stadium}
                  </span>
                </div>
                {match.note && (
                  <p className="mt-2 text-[11px] text-yanga-green">{match.note}</p>
                )}
                <button
                  type="button"
                  onClick={openTicket}
                  className="btn-press mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-yanga-gold py-3 text-xs font-bold uppercase tracking-wide text-yanga-black hover:bg-yanga-gold-deep sm:mt-5"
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
                    className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    onClick={() => setExpanded(isOpen ? null : result.id)}
                  >
                    <div className="flex flex-1 items-center justify-between gap-2 sm:justify-start sm:gap-4">
                      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:justify-start sm:gap-3">
                        <ClubLogo
                          name={result.home}
                          src={getClubLogo(result.home) ?? getClubLogo(result.homeShort)}
                          size={32}
                          className="hidden sm:block"
                        />
                        <p className="truncate text-sm font-bold sm:text-base">{result.home}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5 font-display text-2xl sm:gap-2 sm:text-3xl">
                        <span className="text-yanga-green">{result.homeScore}</span>
                        <span className="text-yanga-muted">–</span>
                        <span>{result.awayScore}</span>
                      </div>
                      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                        <p className="truncate text-sm font-bold sm:text-base">{result.away}</p>
                        <ClubLogo
                          name={result.away}
                          src={getClubLogo(result.away) ?? getClubLogo(result.awayShort)}
                          size={32}
                          className="hidden sm:block"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="text-[11px] text-yanga-muted sm:text-xs">
                        <p>{result.date}</p>
                        <p className="max-w-[220px] truncate">{result.competition}</p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-yanga-green" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-yanga-green" />
                      )}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="border-t border-yanga-green/10 bg-yanga-surface/80 px-4 py-4 sm:px-5">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-yanga-green">
                        {t.fixtures.goalscorers}
                      </p>
                      <p className="mb-4 text-sm text-yanga-charcoal">
                        {result.scorers.join(" · ")}
                      </p>
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-yanga-green">
                        {t.fixtures.stats}
                      </p>
                      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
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
          <div>
            <p className="mb-3 text-xs text-yanga-muted">{seasonMeta.source}</p>
            <div className="overflow-x-auto rounded-lg border border-yanga-green/15 bg-white shadow-sm scrollbar-thin">
              <table className="w-full min-w-[680px] text-left text-sm">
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
                        className="px-2 py-3 text-[10px] font-bold uppercase tracking-wider first:pl-4 last:pr-4 sm:px-3 sm:text-xs sm:first:pl-5 sm:last:pr-5"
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
                      <td className="px-2 py-2.5 first:pl-4 sm:px-3 sm:py-3 sm:first:pl-5">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                            row.rank === 1
                              ? "bg-yanga-gold text-yanga-black"
                              : row.rank <= 3
                                ? "bg-yanga-green text-yanga-gold"
                                : "bg-yanga-surface text-yanga-charcoal"
                          }`}
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="px-2 py-2.5 text-xs sm:px-3 sm:py-3 sm:text-sm">
                        <span className="inline-flex items-center gap-2.5">
                          <ClubLogo
                            name={row.club}
                            src={getClubLogo(row.club) ?? getClubLogo(row.short)}
                            size={28}
                          />
                          <span className="inline-flex items-center gap-1.5">
                            {row.club}
                            {row.isYanga && (
                              <span className="rounded bg-yanga-green px-1.5 py-0.5 text-[9px] font-bold uppercase text-yanga-gold">
                                C
                              </span>
                            )}
                          </span>
                        </span>
                      </td>
                      <td className="px-2 py-2.5 sm:px-3">{row.gp}</td>
                      <td className="px-2 py-2.5 sm:px-3">{row.w}</td>
                      <td className="px-2 py-2.5 sm:px-3">{row.d}</td>
                      <td className="px-2 py-2.5 sm:px-3">{row.l}</td>
                      <td className="px-2 py-2.5 sm:px-3">{row.gf}</td>
                      <td className="px-2 py-2.5 sm:px-3">{row.ga}</td>
                      <td className="px-2 py-2.5 sm:px-3">{row.gd}</td>
                      <td className="px-2 py-2.5 pr-4 font-display text-lg text-yanga-green sm:px-3 sm:pr-5 sm:text-xl">
                        {row.pts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
