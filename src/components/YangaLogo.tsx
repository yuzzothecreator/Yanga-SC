"use client";

import Image from "next/image";

export function YangaLogo({
  className = "h-10 w-10",
  glow = false,
}: {
  className?: string;
  glow?: boolean;
}) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      {glow && (
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-yanga-gold/35 blur-md"
        />
      )}
      <Image
        src="/images/logos/clubs/yanga.png"
        alt="Young Africans SC emblem"
        fill
        sizes="(max-width: 640px) 64px, 96px"
        className="relative object-contain drop-shadow-[0_0_10px_rgba(255,209,0,0.35)]"
        priority
      />
    </div>
  );
}

export function ClubLogo({
  name,
  src,
  size = 40,
  className = "",
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-yanga-green font-display text-yanga-gold ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.32 }}
        title={name}
      >
        {name.slice(0, 3).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-white ${className}`}
      style={{ width: size, height: size }}
      title={name}
    >
      <Image
        src={src}
        alt={`${name} logo`}
        fill
        sizes={`${size}px`}
        className="object-contain p-1"
      />
    </div>
  );
}
