import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Category } from "@/lib/types";

const defaultSizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 18rem";

/**
 * Reusable category tile (grayscale image on a light-gray field + name) linking into the
 * catalog. Shows a localised product count when one is available.
 */
export function CategoryCard({
  category,
  sizes = defaultSizes,
  count,
}: {
  category: Category;
  sizes?: string;
  count?: string;
}) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group block rounded-2xl border border-border bg-background p-2 transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-card">
        <MediaImage
          src={category.image?.preview ?? category.image?.original}
          alt={category.name}
          seed={category.slug}
          hint={category.slug}
          sizes={sizes}
          fit="contain"
          className="grayscale transition duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-2 pb-1.5 pt-3">
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{category.name}</p>
          {count && <p className="mt-0.5 text-xs text-muted-foreground">{count}</p>}
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground rtl:-scale-x-100"
          aria-hidden
        />
      </div>
    </Link>
  );
}
