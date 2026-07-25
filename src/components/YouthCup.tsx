"use client";

import Image from "next/image";
import { MapPin, Gift, Users, Award } from "lucide-react";
import {
  bracketRounds,
  partnership,
  venues,
  youthSchedule,
} from "@/data/youthCup";
import { partnerLogos } from "@/data/logos";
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
      className={`bracket-line relative w-full min-w-[180px] border p-3 sm:min-w-[200px] ${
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
      className="relative scroll-mt-24 overflow-hidden bg-yanga-black py-14 text-white pattern-speed sm:scroll-mt-28 sm:py-20"
    >
      <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-yanga-green/20 blur-3xl" />
      <div className="absolute bottom-10 left-10 h-48 w-48 rounded-full bg-yanga-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-gold">
              {t.sections.tournamentHub}
            </p>
            <h2 className="font-display text-3xl text-yanga-gold sm:text-5xl md:text-6xl">
              {t.youthCup.title}
            </h2>
            <p className="mt-3 text-sm text-white/70 sm:text-base">{t.youthCup.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={openRegister}
            className="btn-press inline-flex items-center justify-center gap-2 self-start rounded-md bg-yanga-green px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-yanga-green-light sm:px-6 sm:text-sm"
          >
            <Users className="h-4 w-4" />
            {t.youthCup.register}
          </button>
        </div>

        <div className="mb-10 grid gap-4 overflow-hidden border border-white/10 lg:mb-12 lg:grid-cols-2">
          <div className="relative min-h-[200px] sm:min-h-[260px]">
            <Image
              src={partnership.pitchImage}
              alt="Youth academy training pitch"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-yanga-black/80 to-transparent" />
          </div>
          <div className="relative flex flex-col justify-center p-5 sm:p-6">
            <div className="absolute inset-0 opacity-30">
              <Image
                src={partnership.image}
                alt="Stadium partnership atmosphere"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white p-1.5 sm:h-16 sm:w-16">
                  <Image
                    src={partnerLogos.yanga}
                    alt="Yanga SC crest"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="font-display text-xl text-yanga-gold">×</span>
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white p-1.5 sm:h-16 sm:w-16">
                  <Image
                    src={partnerLogos.sevilla}
                    alt="Sevilla FC crest"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <Award className="mb-3 h-6 w-6 text-yanga-gold" />
              <p className="text-xs font-bold uppercase tracking-wider text-white/50">
                {t.youthCup.partners} · {partnership.signed}
              </p>
              <p className="mt-2 font-display text-2xl text-white sm:text-3xl">
                {t.youthCup.sevilla}
              </p>
              <p className="mt-2 text-sm text-white/75">{t.youthCup.sevillaDesc}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {partnership.focus.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yanga-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-white/45">
                {partnership.program} · {partnership.partner} × Yanga SC
              </p>
            </div>
          </div>
        </div>

        <div className="mb-10 grid gap-4 sm:mb-12 md:grid-cols-3">
          <div className="border border-yanga-gold/30 bg-yanga-charcoal p-5 sm:p-6">
            <Gift className="mb-3 h-6 w-6 text-yanga-gold" />
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">
              {t.youthCup.prizePool}
            </p>
            <p className="mt-2 font-display text-3xl text-yanga-gold">
              {t.youthCup.prizeAmount}
            </p>
            <p className="mt-2 text-sm text-white/60">{t.youthCup.prizeNote}</p>
          </div>
          <div className="border border-white/10 bg-yanga-charcoal p-5 sm:p-6 md:col-span-2">
            <MapPin className="mb-3 h-6 w-6 text-yanga-gold" />
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">
              {t.youthCup.venues}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {venues.map((v) => (
                <li key={v} className="flex items-start gap-2 text-sm text-white/80">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yanga-green" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-12 sm:mb-14">
          <h3 className="mb-5 font-display text-2xl text-white sm:text-3xl">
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
          <h3 className="mb-2 font-display text-2xl text-white sm:text-3xl">
            {t.youthCup.bracket}
          </h3>
          <p className="mb-6 text-sm text-white/55">{t.youthCup.bracketNote}</p>
          <div className="overflow-x-auto pb-4 scrollbar-thin">
            <div className="flex min-w-[860px] items-stretch justify-between gap-6 sm:gap-8">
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
