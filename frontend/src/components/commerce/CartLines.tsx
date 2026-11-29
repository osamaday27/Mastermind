"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { KindBadge } from "@/components/product/KindBadge";
import { formatPrice } from "@/lib/format";
import { removeFromCart, setQty, type CartItem } from "@/lib/store";
import { cn } from "@/lib/utils";

/** Editable cart lines, shared by the drawer and the cart page. */
export function CartLines({
  items,
  onNavigate,
  compact,
}: {
  items: CartItem[];
  onNavigate?: () => void;
  compact?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("commerce");

  return (
    <ul className="divide-y divide-border">
      {items.map((line) => (
        <li key={line.key} className={cn("flex gap-4", compact ? "py-4" : "py-5")}>
          <Link
            href={`/products/${line.slug}`}
            onClick={onNavigate}
            className="relative block aspect-square w-20 shrink-0 overflow-hidden rounded-card border border-border bg-card sm:w-24"
          >
            {line.image ? (
              <Image src={line.image} alt={line.name} fill sizes="96px" className="object-contain p-2" />
            ) : null}
          </Link>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  href={`/products/${line.slug}`}
                  onClick={onNavigate}
                  className="line-clamp-2 text-sm font-medium text-foreground hover:underline"
                >
                  {line.name}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <KindBadge kind={line.kind} />
                  {line.variantName && <span>{line.variantName}</span>}
                </div>
              </div>
              <p className="price shrink-0 text-sm font-semibold">
                {formatPrice((line.price ?? 0) * line.qty, line.currency, locale)}
              </p>
            </div>
            <div className="mt-auto flex items-center justify-between pt-3">
              <div className="inline-flex items-center rounded-pill border border-border">
                <button
                  type="button"
                  onClick={() => setQty(line.key, line.qty - 1)}
                  aria-label={t("decrease")}
                  className="grid h-8 w-8 place-items-center hover:bg-card"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="price w-8 text-center text-sm" aria-live="polite">
                  {line.qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(line.key, line.qty + 1)}
                  aria-label={t("increase")}
                  className="grid h-8 w-8 place-items-center hover:bg-card"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(line.key)}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                {t("remove")}
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Subtotal block with the EGP estimate. */
export function CartSummary({ items }: { items: CartItem[] }) {
  const locale = useLocale();
  const t = useTranslations("commerce");
  const subtotal = items.reduce((sum, line) => sum + (line.price ?? 0) * line.qty, 0);
  const egp = items.every((line) => line.egpPrice != null)
    ? items.reduce((sum, line) => sum + (line.egpPrice ?? 0) * line.qty, 0)
    : null;
  const currency = items[0]?.currency ?? "USD";

  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted-foreground">{t("subtotal")}</dt>
        <dd className="price font-semibold">{formatPrice(subtotal, currency, locale)}</dd>
      </div>
      {egp != null && currency !== "EGP" && (
        <div className="flex justify-between text-muted-foreground">
          <dt>{t("egpEstimate")}</dt>
          <dd className="price">{formatPrice(egp, "EGP", locale)}</dd>
        </div>
      )}
      <div className="flex justify-between text-muted-foreground">
        <dt>{t("shipping")}</dt>
        <dd>{t("shippingAtCheckout")}</dd>
      </div>
    </dl>
  );
}
