import { cn } from "@/lib/utils";

/* ==========================================================================
   Device illustrations
   Dependency-free, monochrome SVG renders of hero devices. They paint with
   the semantic theme tokens (via CSS variables) so they read correctly in
   both light and dark mode. Purely decorative → aria-hidden.
   ========================================================================== */

type ArtProps = { className?: string };

/** An open ultrabook, three-quarter-ish front view. */
export function LaptopArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 520 340" fill="none" aria-hidden className={cn(className)}>
      <defs>
        <linearGradient id="mm-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f3f46" />
          <stop offset="1" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id="mm-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4e4e7" />
          <stop offset="0.55" stopColor="#a1a1aa" />
          <stop offset="1" stopColor="#52525b" />
        </linearGradient>
        <linearGradient id="mm-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d4d4d8" />
          <stop offset="1" stopColor="#a1a1aa" />
        </linearGradient>
        <radialGradient id="mm-bloom" cx="0.65" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#fafafa" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fafafa" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* lid */}
      <rect x="78" y="14" width="364" height="246" rx="16" fill="url(#mm-lid)" />
      <rect x="90" y="26" width="340" height="222" rx="8" fill="url(#mm-screen)" />
      {/* abstract wallpaper */}
      <path d="M90 196c60-50 120-96 196-92 64 4 104 40 144 26v118H98a8 8 0 0 1-8-8v-44z" fill="#27272a" opacity="0.55" />
      <path d="M90 228c78-34 150-58 220-44 52 10 84 34 120 30v34H98a8 8 0 0 1-8-8v-12z" fill="#09090b" opacity="0.6" />
      <ellipse cx="300" cy="110" rx="140" ry="90" fill="url(#mm-bloom)" />
      {/* menu bar + dock */}
      <rect x="90" y="26" width="340" height="10" rx="4" fill="#09090b" opacity="0.25" />
      <rect x="208" y="232" width="104" height="10" rx="5" fill="#fafafa" opacity="0.6" />
      <circle cx="260" cy="20" r="2.2" fill="#71717a" />
      {/* base */}
      <path d="M30 262h460l-20 26a18 18 0 0 1-14 7H64a18 18 0 0 1-14-7l-20-26z" fill="url(#mm-base)" />
      <rect x="30" y="258" width="460" height="8" rx="4" fill="#e4e4e7" />
      <rect x="218" y="262" width="84" height="7" rx="3.5" fill="#71717a" opacity="0.6" />
      <ellipse cx="260" cy="320" rx="230" ry="10" fill="#09090b" opacity="0.12" />
    </svg>
  );
}

/** A flagship phone, front-facing. */
export function PhoneArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 180 360" fill="none" aria-hidden className={cn(className)}>
      <defs>
        <linearGradient id="mm-phone-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#52525b" />
          <stop offset="0.5" stopColor="#18181b" />
          <stop offset="1" stopColor="#09090b" />
        </linearGradient>
      </defs>
      <rect x="6" y="4" width="168" height="348" rx="34" fill="#27272a" />
      <rect x="10" y="8" width="160" height="340" rx="30" fill="#09090b" />
      <rect x="16" y="14" width="148" height="328" rx="25" fill="url(#mm-phone-screen)" />
      <rect x="64" y="24" width="52" height="15" rx="7.5" fill="#09090b" />
      <text x="90" y="104" textAnchor="middle" fill="#fafafa" fontSize="38" fontWeight="600" fontFamily="ui-sans-serif, system-ui">
        09:41
      </text>
      <rect x="52" y="116" width="76" height="6" rx="3" fill="#fafafa" opacity="0.4" />
      <circle cx="56" cy="290" r="16" fill="#fafafa" opacity="0.16" />
      <circle cx="124" cy="290" r="16" fill="#fafafa" opacity="0.16" />
      <rect x="62" y="326" width="56" height="4" rx="2" fill="#fafafa" opacity="0.6" />
      <rect x="174" y="96" width="3" height="46" rx="1.5" fill="#3f3f46" />
    </svg>
  );
}

/** Over-ear headphones. */
export function HeadphonesArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden className={cn(className)}>
      <path d="M50 170V140a100 100 0 0 1 200 0v30" stroke="#27272a" strokeWidth="18" strokeLinecap="round" />
      <path d="M50 170V140a100 100 0 0 1 200 0v30" stroke="#52525b" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      <rect x="22" y="150" width="70" height="116" rx="32" fill="#18181b" />
      <rect x="208" y="150" width="70" height="116" rx="32" fill="#18181b" />
      <rect x="36" y="164" width="42" height="88" rx="20" fill="#3f3f46" />
      <rect x="222" y="164" width="42" height="88" rx="20" fill="#3f3f46" />
      <rect x="46" y="190" width="6" height="36" rx="3" fill="#a1a1aa" opacity="0.6" />
    </svg>
  );
}

/** A smartwatch with a metal loop band. */
export function WatchArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 320" fill="none" aria-hidden className={cn(className)}>
      <rect x="52" y="0" width="96" height="320" rx="20" fill="#a1a1aa" />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x="52" y={i * 20 + 4} width="96" height="2" fill="#71717a" opacity="0.5" />
      ))}
      <rect x="26" y="78" width="148" height="164" rx="42" fill="#3f3f46" />
      <rect x="32" y="84" width="136" height="152" rx="37" fill="#09090b" />
      <circle cx="100" cy="160" r="46" stroke="#fafafa" strokeOpacity="0.2" strokeWidth="8" />
      <path d="M100 114a46 46 0 0 1 43 30" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
      <text x="100" y="168" textAnchor="middle" fill="#fafafa" fontSize="22" fontWeight="600" fontFamily="ui-sans-serif, system-ui">
        10:09
      </text>
      <rect x="172" y="132" width="8" height="34" rx="4" fill="#71717a" />
    </svg>
  );
}

/** A license-key / download card that stands for digital products. */
export function DigitalArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 320 220" fill="none" aria-hidden className={cn(className)}>
      <rect x="40" y="30" width="250" height="160" rx="20" fill="#27272a" transform="rotate(-6 165 110)" />
      <rect x="22" y="40" width="250" height="160" rx="20" fill="#09090b" />
      <rect x="44" y="64" width="44" height="44" rx="12" fill="#fafafa" />
      <path d="M58 86l6 6 12-12" stroke="#09090b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="102" y="70" width="110" height="10" rx="5" fill="#fafafa" opacity="0.85" />
      <rect x="102" y="90" width="70" height="8" rx="4" fill="#fafafa" opacity="0.35" />
      <text x="44" y="160" fill="#fafafa" fontSize="17" fontFamily="ui-monospace, monospace" letterSpacing="2">
        MMND-7Q4X-K2P9
      </text>
      <rect x="44" y="172" width="150" height="4" rx="2" fill="#fafafa" opacity="0.2" />
    </svg>
  );
}
