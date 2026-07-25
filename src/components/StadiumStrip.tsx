"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function StadiumStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Benjamin Mkapa Stadium"
      className="relative h-40 overflow-hidden sm:h-52 md:h-60"
    >
      <Image
        src="/images/hero/mkapa-stadium.jpg"
        alt="Aerial view of Benjamin Mkapa Stadium, Dar es Salaam"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-yanga-black/85 via-yanga-green/45 to-yanga-black/70" />
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-2xl text-yanga-gold sm:text-3xl md:text-4xl">
            Benjamin Mkapa Stadium
          </p>
          <p className="mt-1 max-w-xl text-xs text-white/80 sm:text-sm">
            {t.footer.address} · 60,000 · Kariakoo Derby home
          </p>
        </div>
      </div>
    </section>
  );
}
