import { useLocale, useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** Site search — a plain GET form to /search, so it works before (and without) JS. */
export function SearchBar({
  className,
  defaultValue,
  size = "md",
  autoFocus,
}: {
  className?: string;
  defaultValue?: string;
  size?: "md" | "lg";
  autoFocus?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("nav");
  return (
    <form action={`/${locale}/search`} role="search" className={className}>
      <label className="relative block">
        <span className="sr-only">{t("search")}</span>
        <Search
          className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          type="search"
          name="q"
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          placeholder={t("searchPlaceholder")}
          className={cn(
            "w-full rounded-pill border border-border bg-surface ps-11 pe-4 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground focus:bg-background focus:outline-none",
            size === "lg" ? "h-14 text-base" : "h-11",
          )}
        />
      </label>
    </form>
  );
}
