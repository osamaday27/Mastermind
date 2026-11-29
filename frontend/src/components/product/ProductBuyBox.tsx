"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Minus, Plus, ShieldCheck, Truck, Zap } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { WishlistToggle } from "@/components/commerce/WishlistToggle";
import { cn } from "@/lib/utils";
import { addToCart, type ProductSnapshot } from "@/lib/store";
import { discountPercent, formatEgpPrice, formatPrice } from "@/lib/format";
import type { ProductVariant } from "@/lib/types";

/**
 * The "buy box": price (reactive to the selected variant), variant selector,
 * quantity, add-to-cart, buy-now (straight to checkout) and wishlist.
 */
export function ProductBuyBox({
  product,
  compareAtEgp,
  variants,
}: {
  product: ProductSnapshot;
  compareAtEgp: number | null;
  variants: ProductVariant[];
}) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("product");
  const tc = useTranslations("commerce");

  const defaultIndex = variants.findIndex((variant) => variant.is_default);
  const [selected, setSelected] = useState(variants.length ? Math.max(defaultIndex, 0) : -1);
  const [qty, setQty] = useState(1);

  const variant = selected >= 0 ? variants[selected] : null;
  const price = variant?.price ?? product.price;
  const egp = variant?.egp_price ?? product.egpPrice;
  const priceLabel = formatPrice(price, product.currency, locale);
  const compareLabel = formatPrice(product.compareAt, product.currency, locale);
  const egpPriceLabel = formatEgpPrice(egp, locale);
  const egpCompareLabel = formatEgpPrice(compareAtEgp, locale);
  const discount = discountPercent(price, product.compareAt);
  const variantInfo = variant
    ? { id: variant.id, name: variant.name, price: variant.price ?? product.price, egpPrice: egp }
    : undefined;

  function buyNow() {
    addToCart(
      { ...product, price, egpPrice: egp, variantId: variant?.id, variantName: variant?.name },
      qty,
    );
    router.push("/checkout");
  }

  return (
    <div className="rounded-panel border border-border bg-surface p-5 sm:p-6">
      {priceLabel ? (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="price text-3xl font-semibold text-foreground">{priceLabel}</span>
            {compareLabel && discount !== null && (
              <>
                <span className="price text-lg text-muted-foreground line-through">{compareLabel}</span>
                <span className="price rounded-pill bg-gold px-2.5 py-0.5 text-xs font-semibold text-gold-foreground">
                  {t("save", { percent: discount })}
                </span>
              </>
            )}
          </div>
          {egpPriceLabel && product.currency !== "EGP" && (
            <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
              <span className="price text-base font-medium">≈ {egpPriceLabel}</span>
              {egpCompareLabel && discount !== null && (
                <span className="price text-sm line-through">{egpCompareLabel}</span>
              )}
            </div>
          )}
        </div>
      ) : (
        <p className="text-lg font-medium text-foreground">{t("priceOnRequest")}</p>
      )}

      {variants.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-medium text-foreground">{t("variant.label")}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {variants.map((option, index) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={cn(
                  "rounded-pill border px-4 py-2.5 text-sm font-medium transition-colors",
                  index === selected
                    ? "border-gold bg-background text-foreground outline outline-1 outline-gold"
                    : "border-border bg-background text-foreground hover:border-foreground",
                )}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center gap-3">
        <span className="text-sm font-medium">{tc("quantity")}</span>
        <div className="inline-flex items-center rounded-pill border border-border bg-background">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={tc("decrease")} className="grid h-10 w-10 place-items-center hover:bg-card">
            <Minus className="h-4 w-4" />
          </button>
          <span className="price w-10 text-center" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label={tc("increase")} className="grid h-10 w-10 place-items-center hover:bg-card">
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-2.5">
        <AddToCartButton product={product} variant={variantInfo} qty={qty} size="lg" className="flex-1" />
        <WishlistToggle product={product} size="lg" />
      </div>
      <button
        type="button"
        onClick={buyNow}
        disabled={price == null}
        className={buttonClasses({ variant: "secondary", size: "lg", className: "mt-2.5 w-full" })}
      >
        <Zap className="h-4 w-4" aria-hidden />
        {tc("buyNow")}
      </button>

      <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <li className="flex items-center gap-2.5">
          <Truck className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
          {product.kind === "digital" ? t("assurance.digitalDelivery") : t("assurance.delivery")}
        </li>
        <li className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
          {product.kind === "digital" ? t("assurance.digitalGuarantee") : t("assurance.warranty")}
        </li>
      </ul>
    </div>
  );
}
