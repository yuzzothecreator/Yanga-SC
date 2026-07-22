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
          className="absolute inset-0 rounded-full bg-yanga-gold/40 blur-md"
        />
      )}
      <svg
        viewBox="0 0 80 80"
        className="relative h-full w-full drop-shadow-[0_0_10px_rgba(255,209,0,0.45)]"
        aria-hidden
      >
        <circle cx="40" cy="40" r="38" fill="#0B4F26" stroke="#FFD100" strokeWidth="3" />
        <circle cx="40" cy="40" r="28" fill="#006B3C" stroke="#FFD100" strokeWidth="1.5" />
        <path
          d="M40 18 L46 34 H62 L50 44 L55 60 L40 50 L25 60 L30 44 L18 34 H34 Z"
          fill="#FFD100"
        />
        <text
          x="40"
          y="72"
          textAnchor="middle"
          fill="#FFD100"
          fontSize="7"
          fontFamily="Bebas Neue, sans-serif"
          letterSpacing="1"
        >
          YSC
        </text>
      </svg>
    </div>
  );
}
