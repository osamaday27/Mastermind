import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** The MasterMind monogram: a sharp, geometric "M" cut from a solid square. */
export const MONOGRAM_PATH = "M14 50V14h10l8 16 8-16h10v36h-8V28l-8 16h-4l-8-16v22z";

export type LogoVariant = "auto" | "black" | "white" | "gold";

const markColors: Record<LogoVariant, { box: string; m: string; word: string; mind: string }> = {
  /** Follows the theme: ink on light, white on dark. */
  auto: { box: "fill-primary", m: "fill-primary-foreground", word: "text-foreground", mind: "text-foreground" },
  black: { box: "fill-ink", m: "fill-white", word: "text-ink", mind: "text-ink" },
  white: { box: "fill-white", m: "fill-ink", word: "text-white", mind: "text-white" },
  /** Black / Gold: matte-gold letterform and "MIND" — premium placements only. */
  gold: { box: "fill-ink", m: "fill-gold-pure", word: "text-ink", mind: "text-gold-matte" },
};

export function LogoMark({
  className,
  variant = "auto",
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  const c = markColors[variant];
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("h-9 w-9 shrink-0", className)}>
      <rect width="64" height="64" className={c.box} />
      <path d={MONOGRAM_PATH} className={c.m} />
    </svg>
  );
}

/** Uppercase Manrope wordmark. Always Latin, so it stays LTR. */
export function Wordmark({
  className,
  variant = "auto",
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  const c = markColors[variant];
  return (
    <span
      className={cn(
        "font-display text-[1.05rem] font-extrabold uppercase leading-none tracking-[0.14em]",
        c.word,
        className,
      )}
    >
      Master<span className={c.mind}>Mind</span>
    </span>
  );
}

/** Monogram + wordmark, linking home. */
export function Logo({ className, variant = "auto" }: { className?: string; variant?: LogoVariant }) {
  const t = useTranslations("common");
  return (
    <Link
      href="/"
      aria-label={t("brand")}
      dir="ltr"
      className={cn(
        "inline-flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4",
        className,
      )}
    >
      <LogoMark variant={variant} />
      <Wordmark variant={variant} className="hidden min-[380px]:inline" />
    </Link>
  );
}
