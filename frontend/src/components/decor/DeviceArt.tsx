import { cn } from "@/lib/utils";

/* ==========================================================================
   Device illustrations
   Dependency-free, flat monochrome SVG renders (no gradients) of hero devices. They paint with
   the semantic theme tokens (via CSS variables) so they read correctly in
   both light and dark mode. Purely decorative → aria-hidden.
   ========================================================================== */

type ArtProps = { className?: string };

/** An open ultrabook, three-quarter-ish front view. */
export function LaptopArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 520 340" fill="none" aria-hidden className={cn(className)}>
      {/* lid */}
      <rect x="78" y="14" width="364" height="246" rx="16" fill="#1F1F1F" />
      <rect x="90" y="26" width="340" height="222" rx="8" fill="#E5E7EB" />
      {/* abstract wallpaper */}
      <path d="M90 196c60-50 120-96 196-92 64 4 104 40 144 26v118H98a8 8 0 0 1-8-8v-44z" fill="#1F1F1F" opacity="0.55" />
      <path d="M90 228c78-34 150-58 220-44 52 10 84 34 120 30v34H98a8 8 0 0 1-8-8v-12z" fill="#0B0B0B" opacity="0.6" />
      {/* menu bar + dock */}
      <rect x="90" y="26" width="340" height="10" rx="4" fill="#0B0B0B" opacity="0.25" />
      <rect x="208" y="232" width="104" height="10" rx="5" fill="#FFFFFF" opacity="0.6" />
      <circle cx="260" cy="20" r="2.2" fill="#6B7280" />
      {/* base */}
      <path d="M30 262h460l-20 26a18 18 0 0 1-14 7H64a18 18 0 0 1-14-7l-20-26z" fill="#E5E7EB" />
      <rect x="30" y="258" width="460" height="8" rx="4" fill="#E5E7EB" />
      <rect x="218" y="262" width="84" height="7" rx="3.5" fill="#6B7280" opacity="0.6" />
      <ellipse cx="260" cy="320" rx="230" ry="10" fill="#0B0B0B" opacity="0.12" />
    </svg>
  );
}

/** A flagship phone, front-facing. */
export function PhoneArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 180 360" fill="none" aria-hidden className={cn(className)}>
      <rect x="6" y="4" width="168" height="348" rx="34" fill="#1F1F1F" />
      <rect x="10" y="8" width="160" height="340" rx="30" fill="#0B0B0B" />
      <rect x="16" y="14" width="148" height="328" rx="25" fill="#1F1F1F" />
      <rect x="64" y="24" width="52" height="15" rx="7.5" fill="#0B0B0B" />
      <text x="90" y="104" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="600" fontFamily="ui-sans-serif, system-ui">
        09:41
      </text>
      <rect x="52" y="116" width="76" height="6" rx="3" fill="#FFFFFF" opacity="0.4" />
      <circle cx="56" cy="290" r="16" fill="#FFFFFF" opacity="0.16" />
      <circle cx="124" cy="290" r="16" fill="#FFFFFF" opacity="0.16" />
      <rect x="62" y="326" width="56" height="4" rx="2" fill="#FFFFFF" opacity="0.6" />
      <rect x="174" y="96" width="3" height="46" rx="1.5" fill="#333333" />
    </svg>
  );
}

/** Over-ear headphones. */
export function HeadphonesArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden className={cn(className)}>
      <path d="M50 170V140a100 100 0 0 1 200 0v30" stroke="#1F1F1F" strokeWidth="18" strokeLinecap="round" />
      <path d="M50 170V140a100 100 0 0 1 200 0v30" stroke="#333333" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      <rect x="22" y="150" width="70" height="116" rx="32" fill="#1F1F1F" />
      <rect x="208" y="150" width="70" height="116" rx="32" fill="#1F1F1F" />
      <rect x="36" y="164" width="42" height="88" rx="20" fill="#333333" />
      <rect x="222" y="164" width="42" height="88" rx="20" fill="#333333" />
      <rect x="46" y="190" width="6" height="36" rx="3" fill="#6B7280" opacity="0.6" />
    </svg>
  );
}

/** A smartwatch with a metal loop band. */
export function WatchArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 320" fill="none" aria-hidden className={cn(className)}>
      <rect x="52" y="0" width="96" height="320" rx="20" fill="#6B7280" />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x="52" y={i * 20 + 4} width="96" height="2" fill="#6B7280" opacity="0.5" />
      ))}
      <rect x="26" y="78" width="148" height="164" rx="42" fill="#333333" />
      <rect x="32" y="84" width="136" height="152" rx="37" fill="#0B0B0B" />
      <circle cx="100" cy="160" r="46" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="8" />
      <path d="M100 114a46 46 0 0 1 43 30" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <text x="100" y="168" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="600" fontFamily="ui-sans-serif, system-ui">
        10:09
      </text>
      <rect x="172" y="132" width="8" height="34" rx="4" fill="#6B7280" />
    </svg>
  );
}

/** A license-key / download card that stands for digital products. */
export function DigitalArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 320 220" fill="none" aria-hidden className={cn(className)}>
      <rect x="40" y="30" width="250" height="160" rx="20" fill="#1F1F1F" transform="rotate(-6 165 110)" />
      <rect x="22" y="40" width="250" height="160" rx="20" fill="#0B0B0B" />
      <rect x="44" y="64" width="44" height="44" rx="12" fill="#FFFFFF" />
      <path d="M58 86l6 6 12-12" stroke="#0B0B0B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="102" y="70" width="110" height="10" rx="5" fill="#FFFFFF" opacity="0.85" />
      <rect x="102" y="90" width="70" height="8" rx="4" fill="#FFFFFF" opacity="0.35" />
      <text x="44" y="160" fill="#FFFFFF" fontSize="17" fontFamily="ui-monospace, monospace" letterSpacing="2">
        MMND-7Q4X-K2P9
      </text>
      <rect x="44" y="172" width="150" height="4" rx="2" fill="#FFFFFF" opacity="0.2" />
    </svg>
  );
}
