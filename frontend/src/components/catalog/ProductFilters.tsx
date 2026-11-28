"use client";

import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { CategoryDropdown } from "./CategoryDropdown";

export type CategoryOption = { slug: string; name: string; depth: number };

const SORTS = ["newest", "price", "price_desc", "name"] as const;

/**
 * Catalog filter toolbar — search, category and sort. Every control writes to
 * the URL `searchParams` (via the locale-aware router) so listings are
 * shareable, SSR-able and back/forward friendly. Changing any filter resets
 * pagination to page 1.
 */
export function ProductFilters({
  categories,
}: {
  categories: CategoryOption[];
}) {
  const t = useTranslations("catalog");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "newest";
  const q = searchParams.get("q") ?? "";

  const hasFilters = Boolean(category || q || (sort && sort !== "newest"));

  /** Apply param updates (null/"" clears a key), always resetting to page 1. */
  function update(changes: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "") params.delete(key);
      else params.set(key, value);
    }
    params.delete("page");
    const next = params.toString();
    router.push(next ? `${pathname}?${next}` : pathname);
  }

  function onSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q");
    update({ q: typeof value === "string" ? value.trim() : "" });
  }

  return (
    <div className="relative z-30 rounded-card border border-border bg-surface shadow-[var(--shadow-soft)] backdrop-blur">
      <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-end">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-foreground">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" aria-hidden />
            {t("filters.title")}
          </span>
          <form onSubmit={onSearch} className="relative" role="search">
            <Search
              className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              // Remount when the URL query changes (e.g. cleared) to stay in sync.
              key={q}
              type="search"
              name="q"
              defaultValue={q}
              placeholder={t("search.placeholder")}
              aria-label={t("search.placeholder")}
              className="h-12 w-full rounded-xl border border-border-strong bg-background ps-11 pe-4 text-sm text-foreground  placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
            />
          </form>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:w-[31rem]">
          <CategoryDropdown
            options={categories}
            value={category}
            onChange={(slug) => update({ category: slug || null })}
            allLabel={t("filters.allCategories")}
            label={t("filters.category")}
          />

          <label className="flex flex-col gap-2 text-xs font-bold uppercase text-foreground">
            {t("sort.label")}
            <select
              id="sort"
              value={sort}
              onChange={(event) =>
                update({ sort: event.target.value === "newest" ? null : event.target.value })
              }
              className="h-12 rounded-xl border border-border-strong bg-background px-4 text-sm font-medium normal-case text-foreground focus:border-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
            >
              {SORTS.map((option) => (
                <option key={option} value={option}>
                  {t(`sort.${option}`)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {hasFilters && (
        <div className="flex justify-end border-t border-border px-4 py-3">
          <button
            type="button"
            onClick={() => update({ category: null, q: null, sort: null })}
            className="inline-flex items-center gap-1.5 rounded-pill border border-border-strong bg-background px-3 py-1.5 text-sm font-bold text-muted-foreground transition-colors hover:border-foreground hover:bg-card"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
            {t("filters.clear")}
          </button>
        </div>
      )}
    </div>
  );
}
