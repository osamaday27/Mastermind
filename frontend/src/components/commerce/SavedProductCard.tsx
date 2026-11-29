"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { KindBadge } from "@/components/product/KindBadge";
import { StarRating } from "@/components/product/StarRating";
import { discountPercent, formatPrice } from "@/lib/format";
import { removeFromWishlist, type ProductSnapshot } from "@/lib/store";
import { AddToCartButton } from "./AddToCartButton";

/** Product card rendered from a saved snapshot (wishlist). */
export function SavedProductCard({ product }: { product: ProductSnapshot }) {
  const locale = useLocale();
  const t = useTranslations("commerce");
  const tp = useTranslations("product");
  const discount = discountPercent(product.price, product.compareAt);

  return (
    <article className="group relative flex flex-col rounded-card border border-border bg-background hover:border-foreground">
      <div className="relative aspect-square overflow-hidden rounded-t-card border-b border-border bg-card">
        {product.image && (
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, 20rem" className="object-contain p-[8%]" />
        )}
        {discount !== null && (
          <span className="price absolute start-2.5 top-2.5 rounded-pill bg-gold px-2 py-0.5 text-[0.7rem] font-semibold text-gold-foreground">
            {tp("save", { percent: discount })}
          </span>
        )}
        <button
          type="button"
          onClick={() => removeFromWishlist(product.slug)}
          aria-label={t("removeFromWishlist")}
          className="absolute end-2.5 top-2.5 z-10 grid h-8 w-8 place-items-center rounded-pill border border-border bg-background hover:border-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs uppercase tracking-[0.08em] text-muted-foreground">{product.category}</p>
          <KindBadge kind={product.kind} />
        </div>
        <h3 className="mt-1.5 line-clamp-2 font-sans text-[0.92rem] font-medium leading-snug tracking-normal">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <StarRating rating={product.rating} count={product.reviewsCount} className="mt-1.5" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="price text-lg font-semibold leading-none">
            {formatPrice(product.price, product.currency, locale) ?? tp("priceOnRequest")}
          </p>
          <AddToCartButton product={product} iconOnly />
        </div>
      </div>
    </article>
  );
}
