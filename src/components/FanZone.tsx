"use client";

import Image from "next/image";
import { Check, ShoppingBag, Star } from "lucide-react";
import { membershipTiers, shopItems } from "@/data/shop";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";

function formatTsh(value: number) {
  return `TSh ${value.toLocaleString()}`;
}

export function FanZone() {
  const { t } = useLanguage();
  const { showToast } = useToast();

  const tierLabels = {
    standard: t.fanZone.standard,
    gold: t.fanZone.gold,
    vip: t.fanZone.vip,
  };

  return (
    <section
      id="fan-zone"
      className="scroll-mt-24 bg-yanga-surface py-14 pattern-geo sm:scroll-mt-28 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-yanga-green">
            {t.sections.wananchi}
          </p>
          <h2 className="font-display text-3xl text-yanga-black sm:text-5xl md:text-6xl">
            {t.fanZone.title}
          </h2>
          <p className="mt-3 text-sm text-yanga-muted sm:text-base">{t.fanZone.subtitle}</p>
        </div>

        <h3 className="mb-5 font-display text-2xl text-yanga-black sm:mb-6 sm:text-3xl">
          {t.fanZone.membership}
        </h3>
        <div className="mb-12 grid gap-4 sm:mb-16 md:grid-cols-2 lg:grid-cols-3">
          {membershipTiers.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col border p-5 transition hover:-translate-y-1 sm:p-6 ${
                tier.featured
                  ? "border-yanga-gold bg-yanga-black text-white shadow-[0_0_30px_rgba(255,209,0,0.2)] md:col-span-2 lg:col-span-1"
                  : "border-yanga-green/15 bg-white"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded bg-yanga-gold px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yanga-black">
                  <Star className="h-3 w-3 fill-current" /> {t.fanZone.popular}
                </span>
              )}
              <p
                className={`text-xs font-bold uppercase tracking-[0.25em] ${
                  tier.featured ? "text-yanga-gold" : "text-yanga-green"
                }`}
              >
                {tierLabels[tier.key]}
              </p>
              <p className="mt-3 font-display text-3xl sm:text-4xl">
                {formatTsh(tier.priceTsh)}
              </p>
              <p
                className={`text-sm ${tier.featured ? "text-white/50" : "text-yanga-muted"}`}
              >
                ≈ ${tier.priceUsd} USD {t.fanZone.perSeason}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.featured ? "text-yanga-gold" : "text-yanga-green"
                      }`}
                    />
                    <span
                      className={
                        tier.featured ? "text-white/80" : "text-yanga-charcoal"
                      }
                    >
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => showToast(t.fanZone.joinToast)}
                className={`btn-press mt-6 w-full rounded-md py-3 text-xs font-bold uppercase tracking-wide ${
                  tier.featured
                    ? "bg-yanga-gold text-yanga-black hover:bg-yanga-gold-deep"
                    : "bg-yanga-green text-white hover:bg-yanga-green-light"
                }`}
              >
                {t.fanZone.join}
              </button>
            </article>
          ))}
        </div>

        <h3 className="mb-5 font-display text-2xl text-yanga-black sm:mb-6 sm:text-3xl">
          {t.fanZone.shop}
        </h3>
        <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3">
          {shopItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden border border-yanga-green/15 bg-white transition hover:-translate-y-1 hover:border-yanga-gold/40 hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden bg-[#f3f5f2] sm:h-56">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`transition duration-500 group-hover:scale-105 ${
                    item.category === "Official Kit" || item.category === "Accessories"
                      ? "object-contain p-3"
                      : "object-cover"
                  }`}
                />
                {item.category !== "Official Kit" && item.category !== "Accessories" && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                )}
                {item.tag && (
                  <span className="absolute left-3 top-3 rounded bg-yanga-gold px-2 py-1 text-[10px] font-bold uppercase text-yanga-black">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-yanga-muted">
                  {item.category}
                </p>
                <h4 className="mt-1 font-display text-xl leading-none sm:text-2xl">
                  {item.name}
                </h4>
                <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-bold text-yanga-green">
                      {formatTsh(item.priceTsh)}
                    </p>
                    <p className="text-xs text-yanga-muted">
                      ≈ ${item.priceUsd} USD
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`${item.name}: ${t.fanZone.cartToast}`)
                    }
                    className="btn-press inline-flex items-center gap-1.5 rounded-md bg-yanga-black px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-white hover:bg-yanga-green"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    {t.fanZone.addToCart}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
