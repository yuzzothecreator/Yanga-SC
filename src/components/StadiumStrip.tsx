import Image from "next/image";

export function StadiumStrip() {
  return (
    <section
      aria-label="Benjamin Mkapa Stadium"
      className="relative h-36 overflow-hidden sm:h-48 md:h-56"
    >
      <Image
        src="/images/hero/mkapa-stadium.jpg"
        alt="Stadium atmosphere — home of Young Africans SC in Dar es Salaam"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-yanga-black/80 via-yanga-green/40 to-yanga-black/70" />
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-2xl text-yanga-gold sm:text-3xl md:text-4xl">
            Benjamin Mkapa Stadium
          </p>
          <p className="mt-1 max-w-xl text-xs text-white/80 sm:text-sm">
            60,000 capacity · Dar es Salaam · Home of Yanga SC & the Kariakoo Derby
          </p>
        </div>
      </div>
    </section>
  );
}
