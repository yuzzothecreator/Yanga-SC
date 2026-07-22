"use client";

import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { YangaLogo } from "@/components/YangaLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";

const sectionIds = [
  "home",
  "matches",
  "youth-cup",
  "squad",
  "fan-zone",
  "news",
  "contact",
] as const;

export function Navbar() {
  const { t, locale, toggleLocale } = useLanguage();
  const { openTicket, openRegister } = useModal();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { id: "home", label: t.nav.home },
    { id: "matches", label: t.nav.matches },
    { id: "youth-cup", label: t.nav.youthCup },
    { id: "squad", label: t.nav.team },
    { id: "fan-zone", label: t.nav.fanZone },
    { id: "news", label: t.nav.news },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-yanga-black/95 shadow-lg shadow-black/30 backdrop-blur-md"
          : "bg-yanga-black/80 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <YangaLogo className="h-10 w-10 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11" glow />
          <div className="min-w-0 leading-tight">
            <p className="font-display text-lg text-yanga-gold sm:text-2xl">Yanga SC</p>
            <p className="hidden truncate text-[10px] uppercase tracking-[0.2em] text-white/60 sm:block">
              Young Africans · Champions 25/26
            </p>
          </div>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="rounded px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wide text-white/80 transition hover:bg-white/5 hover:text-yanga-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="btn-press hidden items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-2 text-xs font-semibold text-white/90 hover:border-yanga-gold/50 hover:text-yanga-gold sm:inline-flex"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === "en" ? "SW" : "EN"}
          </button>
          <button
            type="button"
            onClick={openTicket}
            className="btn-press hidden rounded-md bg-yanga-gold px-3 py-2 text-xs font-bold uppercase tracking-wide text-yanga-black shadow-[0_0_20px_rgba(255,209,0,0.25)] hover:bg-yanga-gold-deep md:inline-flex"
          >
            {t.nav.buyTickets}
          </button>
          <button
            type="button"
            onClick={openRegister}
            className="btn-press hidden rounded-md bg-yanga-green px-3 py-2 text-xs font-bold uppercase tracking-wide text-white hover:bg-yanga-green-light lg:inline-flex"
          >
            {t.nav.registerTeam}
          </button>
          <button
            type="button"
            className="inline-flex rounded-md border border-white/15 p-2 text-white xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`border-t border-white/10 bg-yanga-charcoal xl:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
          {sectionIds.map((id) => {
            const link = links.find((l) => l.id === id)!;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide text-white/90 hover:bg-white/5 hover:text-yanga-gold"
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          <li className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                toggleLocale();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-white"
            >
              <Globe className="h-4 w-4" />
              {locale === "en" ? "Kiswahili" : "English"}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openTicket();
              }}
              className="rounded-md bg-yanga-gold px-4 py-3 text-sm font-bold uppercase text-yanga-black"
            >
              {t.nav.buyTickets}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openRegister();
              }}
              className="rounded-md bg-yanga-green px-4 py-3 text-sm font-bold uppercase text-white"
            >
              {t.nav.registerTeam}
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
