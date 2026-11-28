import { useLocale, useTranslations } from "next-intl";
import { ShoppingCart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { MediaImage } from "@/components/ui/MediaImage";
import { KindBadge } from "@/components/product/KindBadge";
import { productKind } from "@/lib/catalog-meta";
import { discountPercent, formatEgpPrice, formatPrice } from "@/lib/format";
import type { ProductCard as ProductCardType } from "@/lib/types";

const cardSizes = "(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 20rem";

/**
 * Product card shared by rails and catalog grids. The title carries a
 * stretched link so the whole card is clickable, while the buy button stays
 * its own focusable control (no nested interactive elements).
 */
export function ProductCard({ product }: { product: ProductCardType }) {
  const locale = useLocale();
  const t = useTranslations("product");

  const href = `/products/${product.slug}`;
  const price = formatPrice(product.price, product.currency, locale);
  const compareAt = formatPrice(product.compare_at_price, product.currency, locale);
  const egpPrice = formatEgpPrice(product.egp_price, locale);
  const discount = discountPercent(product.price, product.compare_at_price);
  const kind = productKind(product);
  const badge = product.badges[0];

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-background p-2 transition-colors duration-300 hover:border-border-strong">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-card">
        <MediaImage
          src={product.image?.thumb ?? product.image?.original}
          alt={product.name}
          seed={product.slug}
          hint={product.primary_category?.slug}
          sizes={cardSizes}
          fit="contain"
          className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
        />

        <div className="absolute start-2.5 top-2.5 flex flex-wrap items-center gap-1.5">
          <KindBadge kind={kind} />
          {badge && (
            <span className="rounded-pill bg-background/90 px-2 py-0.5 text-[0.68rem] font-medium text-foreground ring-1 ring-border backdrop-blur">
              {t(`badge.${badge.value}`)}
            </span>
          )}
        </div>

        {discount !== null && (
          <span className="price absolute end-2.5 top-2.5 rounded-pill bg-primary px-2 py-0.5 text-[0.7rem] font-semibold text-primary-foreground">
            {t("save", { percent: discount })}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3.5">
        {product.primary_category?.name && (
          <p className="truncate text-xs text-muted-foreground">
            {product.primary_category.name}
          </p>
        )}
        <h3 className="mt-1 line-clamp-2 min-h-[2.6rem] text-[0.95rem] font-medium leading-snug tracking-normal">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            {price ? (
              <>
                <p className="price text-lg font-semibold leading-none text-foreground">{price}</p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-xs text-muted-foreground">
                  {compareAt && <span className="price line-through">{compareAt}</span>}
                  {egpPrice && product.currency !== "EGP" && (
                    <span className="price">≈ {egpPrice}</span>
                  )}
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{t("priceOnRequest")}</p>
            )}
          </div>

          <Link
            href={href}
            aria-label={t("buyNamed", { name: product.name })}
            className="relative z-10 inline-flex h-10 shrink-0 items-center gap-1.5 rounded-pill bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">{t("buy")}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
