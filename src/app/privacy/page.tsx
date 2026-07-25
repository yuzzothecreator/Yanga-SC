"use client";

import Link from "next/link";
import { YangaLogo } from "@/components/YangaLogo";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-yanga-surface">
      <div className="border-b border-yanga-green/10 bg-yanga-black px-4 py-5 text-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <YangaLogo className="h-10 w-10" glow />
          <p className="font-display text-2xl text-yanga-gold">Yanga SC</p>
        </div>
      </div>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <h1 className="font-display text-4xl text-yanga-black sm:text-5xl">
          {t.legal.privacyTitle}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-yanga-muted sm:text-lg">
          {t.legal.privacyBody}
        </p>
        <Link
          href="/"
          className="btn-press mt-10 inline-flex rounded-md bg-yanga-green px-5 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-yanga-green-light"
        >
          {t.legal.backHome}
        </Link>
      </article>
    </main>
  );
}
