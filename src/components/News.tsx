"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { highlightVideo, newsItems } from "@/data/news";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";

const badgeColors: Record<string, string> = {
  "Match Preview": "bg-yanga-green text-yanga-gold",
  "Transfer News": "bg-yanga-charcoal text-white",
  "Youth Cup": "bg-yanga-gold text-yanga-black",
  Community: "bg-yanga-green-deep text-white",
  Champions: "bg-yanga-gold text-yanga-black",
};

export function News() {
  const { t, locale } = useLanguage();
  const { showToast } = useToast();

  return (
    <section id="news" className="scroll-mt-24 bg-white py-14 sm:scroll-mt-28 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
            {t.news.eyebrow}
          </p>
          <h2 className="font-display text-3xl text-yanga-black sm:text-5xl md:text-6xl">
            {t.news.title}
          </h2>
          <p className="mt-3 text-sm text-yanga-muted sm:text-base">{t.news.subtitle}</p>
        </div>

        <div className="mb-10 grid gap-4 sm:mb-14 sm:grid-cols-2 xl:grid-cols-4">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden border border-yanga-green/10 transition hover:-translate-y-1 hover:border-yanga-gold/40 hover:shadow-lg"
            >
              <div className="relative h-40 overflow-hidden sm:h-36">
                <Image
                  src={item.image}
                  alt={locale === "sw" ? item.titleSw : item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <span
                  className={`absolute left-3 top-3 rounded px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${badgeColors[item.badge]}`}
                >
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-yanga-muted">
                  {item.date}
                  {item.source ? ` · ${item.source}` : ""}
                </p>
                <h3 className="mt-2 font-display text-xl leading-tight text-yanga-black sm:text-2xl">
                  {locale === "sw" ? item.titleSw : item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-yanga-muted">
                  {locale === "sw" ? item.excerptSw : item.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => showToast(t.news.articleToast)}
                  className="btn-press mt-4 self-start text-xs font-bold uppercase tracking-wide text-yanga-green underline-offset-4 hover:text-yanga-gold hover:underline"
                >
                  {t.news.readMore}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div
          id="highlights"
          className="scroll-mt-28 overflow-hidden border border-yanga-green/15 bg-yanga-black text-white"
        >
          <div className="grid lg:grid-cols-5">
            <div className="flex flex-col justify-center p-5 sm:p-6 lg:col-span-2 lg:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-yanga-gold">
                YouTube
              </p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl">
                {t.news.videoTitle}
              </h3>
              <p className="mt-3 text-sm text-white/65">
                {locale === "sw" ? highlightVideo.titleSw : highlightVideo.title}
              </p>
              <p className="mt-2 text-xs text-white/45">{t.news.videoCredit}</p>
              <a
                href={`https://www.youtube.com/watch?v=${highlightVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-yanga-gold px-5 py-3 text-xs font-bold uppercase tracking-wide text-yanga-black hover:bg-yanga-gold-deep"
              >
                <Play className="h-4 w-4 fill-current" />
                {t.news.watch}
              </a>
              <a
                href={highlightVideo.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-xs font-semibold text-yanga-gold/80 underline-offset-4 hover:text-yanga-gold hover:underline"
              >
                {highlightVideo.channel} →
              </a>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {highlightVideo.related.map((clip) => (
                  <li key={clip.youtubeId}>
                    <a
                      href={`https://www.youtube.com/watch?v=${clip.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/60 transition hover:text-yanga-gold"
                    >
                      {clip.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-video w-full lg:col-span-3">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${highlightVideo.youtubeId}`}
                title={highlightVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
