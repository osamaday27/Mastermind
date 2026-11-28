import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** The Mastermind monogram: an "M" with a signal node above its apex. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("h-9 w-9", className)}>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <path
        d="M17 45V20.5L32 35l15-14.5V45"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="17" r="4" className="fill-subtle-foreground" />
    </svg>
  );
}

/** Monogram + wordmark. The wordmark is always Latin, so it stays LTR. */
export function Logo({ className }: { className?: string }) {
  const t = useTranslations("common");
  return (
    <Link
      href="/"
      aria-label={t("brand")}
      dir="ltr"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4",
        className,
      )}
    >
      <LogoMark />
      <span className="font-sans text-[1.15rem] font-semibold tracking-[-0.04em] text-foreground">
        Mastermind
      </span>
    </Link>
  );
}
