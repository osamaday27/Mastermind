"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeLabels, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const shortLabel: Record<Locale, string> = {
  en: "EN",
  ar: "ع",
};

/** Segmented EN / ع switch. Keeps the current path and query when switching. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === activeLocale) return;
    startTransition(() => {
      const search = typeof window !== "undefined" ? window.location.search : "";
      // pathname already excludes the locale prefix; next-intl re-prefixes it.
      router.replace(`${pathname}${search}`, { locale: next });
    });
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center rounded-pill border border-border bg-background p-0.5",
        isPending && "opacity-60",
        className,
      )}
    >
      {locales.map((loc) => {
        const active = loc === activeLocale;
        return (
          <button
            key={loc}
            type="button"
            lang={loc}
            onClick={() => switchTo(loc)}
            aria-pressed={active}
            aria-label={localeLabels[loc]}
            className={cn(
              "h-8 min-w-9 rounded-pill px-2.5 text-xs font-semibold transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {shortLabel[loc]}
          </button>
        );
      })}
    </div>
  );
}
