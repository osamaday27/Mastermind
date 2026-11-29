"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { KindBadge } from "@/components/product/KindBadge";
import { StarRating } from "@/components/product/StarRating";
import { discountPercent, formatPrice } from "@/lib/format";
import { useCommerceUI } from "./CommerceUI";
import { AddToCartButton } from "./AddToCartButton";
import { WishlistToggle } from "./WishlistToggle";
import { Overlay } from "./Overlay";

export function QuickView() {
  const locale = useLocale();
  const t = useTranslations("commerce");
  const tp = useTranslations("product");
  const { quickView: product, closeQuickView } = useCommerceUI();

  const discount = product ? discountPercent(product.price, product.compareAt) : null;

  return (
    <Overlay
      open={product != null}
      onClose={closeQuickView}
      label={product?.name ?? t("quickView")}
      closeLabel={t("close")}
      placement="center"
    >
      {product && (
        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-square border-b border-border bg-card sm:border-b-0 sm:border-e">
            {product.image && (
              <Image src={product.image} alt={product.name} fill sizes="23rem" className="object-contain p-8" />
            )}
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 pe-10">
              <KindBadge kind={product.kind} />
              {product.category && <span className="text-xs text-muted-foreground">{product.category}</span>}
            </div>
            <h2 className="mt-3 text-xl leading-snug">{product.name}</h2>
            <StarRating rating={product.rating} count={product.reviewsCount} className="mt-2" />
            {product.shortDescription && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.shortDescription}</p>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="price text-2xl font-semibold">
                {formatPrice(product.price, product.currency, locale) ?? tp("priceOnRequest")}
              </span>
              {discount !== null && (
                <>
                  <span className="price text-muted-foreground line-through">
                    {formatPrice(product.compareAt, product.currency, locale)}
                  </span>
                  <span className="price rounded-pill bg-gold px-2 py-0.5 text-xs font-semibold text-gold-foreground">
                    {tp("save", { percent: discount })}
                  </span>
                </>
              )}
            </div>
            <div className="mt-6 flex gap-2">
              <AddToCartButton product={product} size="lg" className="flex-1" />
              <WishlistToggle product={product} size="lg" />
            </div>
            <Link
              href={`/products/${product.slug}`}
              onClick={closeQuickView}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
            >
              {t("viewDetails")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </Overlay>
  );
}
