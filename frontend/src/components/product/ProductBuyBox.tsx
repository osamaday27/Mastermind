"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { MessageCircle, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { WHATSAPP_NUMBER, digitsOnlyPhone } from "@/lib/contact";
import { discountPercent, formatEgpPrice, formatPrice } from "@/lib/format";
import type { ProductKind } from "@/lib/catalog-meta";
import type { ProductVariant } from "@/lib/types";

/**
 * The "buy box": price (reactive to the selected variant), a variant selector
 * and the order actions. Until online checkout ships, "Buy now" opens a
 * pre-filled WhatsApp order with the product, option and price.
 */
export function ProductBuyBox({
  productName,
  kind,
  basePrice,
  baseEgpPrice,
  compareAt,
  compareAtEgp,
  currency,
  variants,
}: {
  productName: string;
  kind: ProductKind;
  basePrice: number | null;
  baseEgpPrice: number | null;
  compareAt: number | null;
  compareAtEgp: number | null;
  currency: string;
  variants: ProductVariant[];
}) {
  const locale = useLocale();
  const t = useTranslations("product");

  const defaultIndex = variants.findIndex((variant) => variant.is_default);
  const [selected, setSelected] = useState(variants.length ? Math.max(defaultIndex, 0) : -1);

  const variant = selected >= 0 ? variants[selected] : null;
  const price = variant?.price ?? basePrice;
  const priceLabel = formatPrice(price, currency, locale);
  const compareLabel = formatPrice(compareAt, currency, locale);
  const egpPriceLabel = formatEgpPrice(variant?.egp_price ?? baseEgpPrice, locale);
  const egpCompareLabel = formatEgpPrice(compareAtEgp, locale);
  const discount = discountPercent(price, compareAt);

  const orderMessage = t("orderMessage", {
    name: variant ? `${productName} (${variant.name})` : productName,
    price: priceLabel ?? "—",
  });
  const orderHref = `https://wa.me/${digitsOnlyPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <div className="rounded-panel border border-border bg-surface p-5 sm:p-6">
      {priceLabel ? (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="price text-3xl font-semibold text-foreground">{priceLabel}</span>
            {compareLabel && discount !== null && (
              <>
                <span className="price text-lg text-muted-foreground line-through">{compareLabel}</span>
                <span className="price rounded-pill bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                  {t("save", { percent: discount })}
                </span>
              </>
            )}
          </div>
          {egpPriceLabel && currency !== "EGP" && (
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
                  "rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors",
                  index === selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border-strong bg-background text-foreground hover:border-foreground",
                )}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <a
          href={orderHref}
          target="_blank"
          rel="noreferrer noopener"
          className={buttonClasses({ size: "lg", className: "flex-1" })}
        >
          <ShoppingCart className="h-5 w-5" aria-hidden />
          {t("cta.buyNow")}
        </a>
        <Link
          href="/contact"
          className={buttonClasses({ variant: "secondary", size: "lg", className: "flex-1" })}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {t("cta.ask")}
        </Link>
      </div>

      <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <li className="flex items-center gap-2.5">
          <Truck className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
          {kind === "digital" ? t("assurance.digitalDelivery") : t("assurance.delivery")}
        </li>
        <li className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
          {kind === "digital" ? t("assurance.digitalGuarantee") : t("assurance.warranty")}
        </li>
      </ul>
    </div>
  );
}
