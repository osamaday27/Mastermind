import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { categoryIcon } from "@/lib/catalog-meta";
import type { Category } from "@/lib/types";

/** Shown when the API has no categories yet (or is unreachable). */
const FALLBACK = [
  "laptops",
  "phones",
  "audio",
  "wearables",
  "gaming",
  "smart-home",
  "software",
  "gift-cards",
] as const;

type Tile = { key: string; href: string; label: string; iconKey: string };

/** "Browse categories" — a row of line-icon tiles, horizontally scrollable on mobile. */
export function CategoryTeasers({ categories }: { categories: Category[] }) {
  const t = useTranslations("home.categories");

  const tiles: Tile[] =
    categories.length > 0
      ? categories.slice(0, 8).map((category) => ({
          key: String(category.id),
          href: `/categories/${category.slug}`,
          label: category.name,
          iconKey: category.slug,
        }))
      : FALLBACK.map((key) => ({
          key,
          href: `/products?q=${encodeURIComponent(t(`fallback.${key}.query`))}`,
          label: t(`fallback.${key}.label`),
          iconKey: key,
        }));

  return (
    <ul className="scrollbar-none -mx-5 mt-8 flex snap-x gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8">
      {tiles.map((tile) => {
        const Icon = categoryIcon(tile.iconKey);
        return (
          <li key={tile.key} className="w-28 shrink-0 snap-start sm:w-auto">
            <Link
              href={tile.href}
              className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-transparent bg-card px-3 py-5 text-center transition-colors hover:border-border-strong hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-background text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
              </span>
              <span className="text-[0.8rem] font-medium leading-tight text-foreground">
                {tile.label}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
