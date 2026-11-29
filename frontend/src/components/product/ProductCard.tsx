import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MediaImage } from "@/components/ui/MediaImage";
import { KindBadge } from "@/components/product/KindBadge";
import { StarRating } from "@/components/product/StarRating";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { QuickViewButton } from "@/components/commerce/QuickViewButton";
import { WishlistToggle } from "@/components/commerce/WishlistToggle";
import { productKind } from "@/lib/catalog-meta";
import { discountPercent, formatEgpPrice, formatPrice } from "@/lib/format";
import { toSnapshot } from "@/lib/snapshot";
import type { ProductCard as ProductCardType } from "@/lib/types";

const cardSizes = "(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 20rem";

/**
 * Product card shared by rails and grids: image, category, title, gold
 * rating, price / discount, plus quick view, wishlist and add-to-cart. The
 * title carries a stretched link; the action buttons sit above it (z-10).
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
  const snapshot = toSnapshot(product);

  return (
    <article className="group relative flex h-full flex-col rounded-card border border-border bg-background transition-colors duration-300 hover:border-foreground">
      <div className="relative aspect-square overflow-hidden rounded-t-card border-b border-border bg-card">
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
          {discount !== null && (
            <span className="price rounded-pill bg-gold px-2 py-0.5 text-[0.7rem] font-semibold text-gold-foreground">
              {t("save", { percent: discount })}
            </span>
          )}
          {badge && (
            <span className="rounded-pill border border-border bg-background px-2 py-0.5 text-[0.68rem] font-medium text-foreground">
              {t(`badge.${badge.value}`)}
            </span>
          )}
        </div>

        <WishlistToggle product={snapshot} size="sm" className="absolute end-2.5 top-2.5" />

        <QuickViewButton
          product={snapshot}
          className="absolute bottom-2.5 start-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 rtl:translate-x-1/2"
        />
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs uppercase tracking-[0.08em] text-muted-foreground">
            {product.primary_category?.name}
          </p>
          <KindBadge kind={kind} />
        </div>
        <h3 className="mt-1.5 line-clamp-2 min-h-[2.6rem] font-sans text-[0.92rem] font-medium leading-snug tracking-normal">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {product.name}
          </Link>
        </h3>
        <StarRating rating={product.rating} count={product.reviews_count} className="mt-1.5" />

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            {price ? (
              <>
                <p className="price text-lg font-semibold leading-none text-foreground">{price}</p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-xs text-muted-foreground">
                  {compareAt && <span className="price line-through">{compareAt}</span>}
                  {egpPrice && product.currency !== "EGP" && <span className="price">≈ {egpPrice}</span>}
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{t("priceOnRequest")}</p>
            )}
          </div>
          <AddToCartButton product={snapshot} iconOnly />
        </div>
      </div>
    </article>
  );
}
