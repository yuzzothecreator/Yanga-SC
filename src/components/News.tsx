"use client";

import { Play } from "lucide-react";
import { highlightVideo, newsItems } from "@/data/news";
import { useLanguage } from "@/context/LanguageContext";

const badgeColors: Record<string, string> = {
  "Match Preview": "bg-yanga-green text-yanga-gold",
  "Transfer News": "bg-yanga-charcoal text-white",
  "Youth Cup": "bg-yanga-gold text-yanga-black",
  Community: "bg-yanga-green-deep text-white",
};

export function News() {
  const { t, locale } = useLanguage();

  return (
    <section id="news" className="scroll-mt-28 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
            Media Centre
          </p>
          <h2 className="font-display text-4xl text-yanga-black sm:text-5xl md:text-6xl">
            {t.news.title}
          </h2>
          <p className="mt-3 text-yanga-muted">{t.news.subtitle}</p>
        </div>

        <div className="mb-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden border border-yanga-green/10 transition hover:-translate-y-1 hover:border-yanga-gold/40 hover:shadow-lg"
            >
              <div
                className="relative h-36 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${item.imageTone}, #121212)`,
                }}
              >
                <div className="pattern-speed absolute inset-0 opacity-40" />
                <span
                  className={`absolute left-3 top-3 rounded px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${badgeColors[item.badge]}`}
                >
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-yanga-muted">
                  {item.date}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-yanga-black">
                  {locale === "sw" ? item.titleSw : item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-yanga-muted">
                  {locale === "sw" ? item.excerptSw : item.excerpt}
                </p>
                <button
                  type="button"
                  className="btn-press mt-4 self-start text-xs font-bold uppercase tracking-wide text-yanga-green underline-offset-4 hover:text-yanga-gold hover:underline"
                >
                  {t.news.readMore}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="overflow-hidden border border-yanga-green/15 bg-yanga-black text-white">
          <div className="grid lg:grid-cols-5">
            <div className="flex flex-col justify-center p-6 lg:col-span-2 lg:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-yanga-gold">
                YouTube
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl">
                {t.news.videoTitle}
              </h3>
              <p className="mt-3 text-sm text-white/65">{highlightVideo.title}</p>
              <a
                href={`https://www.youtube.com/watch?v=${highlightVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-yanga-gold px-5 py-3 text-xs font-bold uppercase tracking-wide text-yanga-black hover:bg-yanga-gold-deep"
              >
                <Play className="h-4 w-4 fill-current" />
                {t.news.watch}
              </a>
            </div>
            <div className="relative aspect-video lg:col-span-3">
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
