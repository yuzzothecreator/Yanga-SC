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

  /** Short labels for desktop bar — full labels stay in the mobile drawer */
  const links = [
    { id: "home", short: t.nav.home, full: t.nav.home },
    {
      id: "matches",
      short: locale === "sw" ? "Mechi" : "Matches",
      full: t.nav.matches,
    },
    {
      id: "youth-cup",
      short: locale === "sw" ? "Kombe" : "Youth Cup",
      full: t.nav.youthCup,
    },
    {
      id: "squad",
      short: locale === "sw" ? "Timu" : "Squad",
      full: t.nav.team,
    },
    {
      id: "fan-zone",
      short: locale === "sw" ? "Fans" : "Fan Zone",
      full: t.nav.fanZone,
    },
    { id: "news", short: t.nav.news, full: t.nav.news },
    {
      id: "contact",
      short: locale === "sw" ? "Mawasiliano" : "Contact",
      full: t.nav.contact,
    },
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
      <nav className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-5 lg:px-6">
        <a href="#home" className="group flex shrink-0 items-center gap-2">
          <YangaLogo
            className="h-8 w-8 transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9"
            glow
          />
          <div className="leading-none">
            <p className="font-display text-lg text-yanga-gold sm:text-xl">Yanga SC</p>
            <p className="hidden text-[9px] uppercase tracking-[0.16em] text-white/55 lg:block">
              Champions 25/26
            </p>
          </div>
        </a>

        <ul className="mx-auto hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex xl:gap-1">
          {links.map((link) => (
            <li key={link.id} className="min-w-0">
              <a
                href={`#${link.id}`}
                title={link.full}
                className="block whitespace-nowrap rounded px-1.5 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white/80 transition hover:bg-white/5 hover:text-yanga-gold xl:px-2 xl:text-[11px]"
              >
                {link.short}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="btn-press hidden items-center gap-1 rounded border border-white/15 px-2 py-1.5 text-[11px] font-semibold text-white/90 hover:border-yanga-gold/50 hover:text-yanga-gold sm:inline-flex"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === "en" ? "SW" : "EN"}
          </button>
          <button
            type="button"
            onClick={openTicket}
            className="btn-press hidden rounded bg-yanga-gold px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-yanga-black hover:bg-yanga-gold-deep lg:inline-flex xl:px-3 xl:text-[11px]"
          >
            {locale === "sw" ? "Tiketi" : "Tickets"}
          </button>
          <button
            type="button"
            onClick={openRegister}
            className="btn-press hidden rounded bg-yanga-green px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white hover:bg-yanga-green-light xl:inline-flex"
          >
            {locale === "sw" ? "Sajili" : "Register"}
          </button>
          <button
            type="button"
            className="inline-flex rounded border border-white/15 p-1.5 text-white lg:hidden"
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
        className={`border-t border-white/10 bg-yanga-charcoal lg:hidden ${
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
                  {link.full}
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
