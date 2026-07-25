"use client";

import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { YangaLogo } from "@/components/YangaLogo";
import { sponsorLogos } from "@/data/logos";
import { useLanguage } from "@/context/LanguageContext";

function SocialIcon({
  label,
  path,
  href,
}: {
  label: string;
  path: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-press flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-yanga-gold hover:text-yanga-gold"
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
        <path d={path} />
      </svg>
    </a>
  );
}

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/yangasc1935/",
    path: "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v8h4v-8h3l1-4h-4V9c0-.6.4-1 1-1z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/yangasc/",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
  },
  {
    label: "X",
    href: "https://x.com/yangasc",
    path: "M18.244 2H21l-6.54 7.47L22 22h-6.91l-4.54-5.94L5.4 22H2.64l6.99-7.99L2 2h7.09l4.1 5.45L18.244 2zm-1.21 18h1.72L7.07 3.94H5.23L17.034 20z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@azamtvtz",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z",
  },
];

export function Footer() {
  const { t, locale, toggleLocale } = useLanguage();

  return (
    <footer id="contact" className="scroll-mt-28 bg-yanga-black text-white">
      <div className="border-b border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.3em] text-white/40">
            {t.footer.sponsors}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {sponsorLogos.map((sponsor) => (
              <div
                key={sponsor.id}
                title={sponsor.name}
                className="flex h-14 w-[7.5rem] items-center justify-center rounded border border-white/10 bg-white px-3 py-2 transition hover:border-yanga-gold/50 sm:h-16 sm:w-36"
              >
                <Image
                  src={sponsor.src}
                  alt={`${sponsor.name} logo`}
                  width={120}
                  height={48}
                  className="max-h-9 w-auto object-contain sm:max-h-10"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <YangaLogo className="h-12 w-12" glow />
            <div>
              <p className="font-display text-2xl text-yanga-gold">Yanga SC</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                Young Africans
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/65">{t.footer.about}</p>
          <div className="mt-5 flex gap-3">
            {socials.map((social) => (
              <SocialIcon key={social.label} {...social} />
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-xl text-yanga-gold">
            {t.footer.explore}
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              ["#matches", t.nav.matches],
              ["#youth-cup", t.nav.youthCup],
              ["#squad", t.nav.team],
              ["#fan-zone", t.nav.fanZone],
              ["#news", t.nav.news],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-yanga-gold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-xl text-yanga-gold">
            {t.footer.club}
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yanga-gold" />
              {t.footer.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-yanga-gold" />
              <a href={`tel:${t.footer.phone.replace(/\s/g, "")}`} className="hover:text-yanga-gold">
                {t.footer.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-yanga-gold" />
              <a href={`mailto:${t.footer.email}`} className="hover:text-yanga-gold">
                {t.footer.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-xl text-yanga-gold">
            {t.footer.legal}
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              <a href="/privacy" className="hover:text-yanga-gold">
                {t.footer.privacy}
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-yanga-gold">
                {t.footer.terms}
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={toggleLocale}
            className="btn-press mt-6 inline-flex items-center gap-2 rounded-md border border-yanga-gold/40 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-yanga-gold hover:bg-yanga-gold hover:text-yanga-black"
          >
            <Globe className="h-4 w-4" />
            {t.footer.language}: {locale === "en" ? "English → SW" : "Kiswahili → EN"}
          </button>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="text-center text-xs text-white/45">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
