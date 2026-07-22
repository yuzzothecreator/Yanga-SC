"use client";

import { MapPin, Gift, Users, Award } from "lucide-react";
import { bracketRounds, venues, youthSchedule } from "@/data/youthCup";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";

function MatchCard({
  teamA,
  teamB,
  scoreA,
  scoreB,
  winner,
  highlight,
}: {
  teamA: string;
  teamB: string;
  scoreA?: number;
  scoreB?: number;
  winner?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`bracket-line relative w-full min-w-[200px] border p-3 ${
        highlight
          ? "border-yanga-gold bg-yanga-gold/10 glow-gold"
          : "border-white/15 bg-white/5"
      }`}
    >
      {[
        { name: teamA, score: scoreA },
        { name: teamB, score: scoreB },
      ].map((team) => {
        const won = winner === team.name;
        return (
          <div
            key={team.name}
            className={`flex items-center justify-between gap-3 border-b border-white/10 py-2 last:border-0 ${
              won ? "text-yanga-gold" : "text-white/85"
            }`}
          >
            <span className="truncate text-sm font-semibold">{team.name}</span>
            <span className="font-display text-lg">
              {team.score !== undefined ? team.score : "–"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function YouthCup() {
  const { t } = useLanguage();
  const { openRegister } = useModal();

  const roundLabel = {
    qf: t.youthCup.qf,
    sf: t.youthCup.sf,
    final: t.youthCup.final,
  };

  return (
    <section
      id="youth-cup"
      className="relative scroll-mt-28 overflow-hidden bg-yanga-black py-20 text-white pattern-speed"
    >
      <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-yanga-green/20 blur-3xl" />
      <div className="absolute bottom-10 left-10 h-48 w-48 rounded-full bg-yanga-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-gold">
              Tournament Hub
            </p>
            <h2 className="font-display text-4xl text-yanga-gold sm:text-5xl md:text-6xl">
              {t.youthCup.title}
            </h2>
            <p className="mt-3 text-white/70">{t.youthCup.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={openRegister}
            className="btn-press inline-flex items-center justify-center gap-2 self-start rounded-md bg-yanga-green px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-yanga-green-light"
          >
            <Users className="h-4 w-4" />
            {t.youthCup.register}
          </button>
        </div>

        <div className="mb-12 grid gap-4 md:grid-cols-3">
          <div className="border border-yanga-gold/30 bg-yanga-charcoal p-6">
            <Gift className="mb-3 h-6 w-6 text-yanga-gold" />
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">
              {t.youthCup.prizePool}
            </p>
            <p className="mt-2 font-display text-3xl text-yanga-gold">
              {t.youthCup.prizeAmount}
            </p>
            <p className="mt-2 text-sm text-white/60">{t.youthCup.prizeNote}</p>
          </div>
          <div className="border border-white/10 bg-yanga-charcoal p-6">
            <MapPin className="mb-3 h-6 w-6 text-yanga-gold" />
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">
              {t.youthCup.venues}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {venues.map((v) => (
                <li key={v} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yanga-green" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-white/10 bg-gradient-to-br from-yanga-green-deep to-yanga-charcoal p-6">
            <Award className="mb-3 h-6 w-6 text-yanga-gold" />
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">
              {t.youthCup.partners}
            </p>
            <p className="mt-2 font-display text-2xl text-white">{t.youthCup.sevilla}</p>
            <p className="mt-2 text-sm text-white/70">{t.youthCup.sevillaDesc}</p>
          </div>
        </div>

        <div className="mb-14">
          <h3 className="mb-5 font-display text-3xl text-white">
            {t.youthCup.schedule}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {youthSchedule.map((item, index) => (
              <div
                key={item.id}
                className="relative border border-white/10 bg-white/5 p-4 transition hover:border-yanga-gold/40"
              >
                <span className="font-display text-4xl text-yanga-gold/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-yanga-gold">
                  {item.date}
                </p>
                <p className="mt-1 font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-white/55">{item.venue}</p>
                <p className="mt-2 text-xs text-white/40">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 font-display text-3xl text-white">{t.youthCup.bracket}</h3>
          <div className="overflow-x-auto pb-4 scrollbar-thin">
            <div className="flex min-w-[920px] items-stretch justify-between gap-8">
              {bracketRounds.map((round) => (
                <div
                  key={round.id}
                  className={`flex flex-1 flex-col justify-around gap-4 ${
                    round.key === "final" ? "max-w-xs" : ""
                  }`}
                >
                  <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.25em] text-yanga-gold">
                    {roundLabel[round.key]}
                  </p>
                  <div
                    className={`flex flex-1 flex-col ${
                      round.key === "qf"
                        ? "justify-between gap-4"
                        : round.key === "sf"
                          ? "justify-around gap-8"
                          : "justify-center"
                    }`}
                  >
                    {round.matches.map((match) => (
                      <MatchCard
                        key={match.id}
                        {...match}
                        highlight={round.key === "final"}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
