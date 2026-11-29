"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Check, CircleCheck, PackageSearch, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/content/PageHeader";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import { Field, inputClass } from "./CheckoutView";
import { WHATSAPP_NUMBER, digitsOnlyPhone } from "@/lib/contact";
import { formatPrice } from "@/lib/format";
import { findOrder, useHydrated, useStore, type Order, type OrderStatus } from "@/lib/store";
import { cn } from "@/lib/utils";

const STEPS: OrderStatus[] = ["received", "confirmed", "shipped", "delivered"];

/**
 * Order tracking. Orders placed on this device are looked up locally; the
 * live status is confirmed by the team on WhatsApp (no order API yet).
 */
export function TrackOrderView() {
  const locale = useLocale();
  const t = useTranslations("track");
  const tn = useTranslations("nav");
  const params = useSearchParams();
  const hydrated = useHydrated();
  const orders = useStore((s) => s.orders);

  const initialId = params.get("order") ?? "";
  const placed = params.get("placed") === "1";
  const [query, setQuery] = useState<{ id: string; phone: string } | null>(
    initialId ? { id: initialId, phone: "" } : null,
  );

  const order: Order | null =
    hydrated && query ? (orders.length ? findOrder(query.id, query.phone) : null) : null;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setQuery({ id: String(data.get("order") ?? "").trim(), phone: String(data.get("phone") ?? "").trim() });
  }

  const askHref = (id: string) =>
    `https://wa.me/${digitsOnlyPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(t("askMessage", { id: id || "—" }))}`;

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]} title={t("title")} lead={t("lead")} />

      {placed && order && (
        <div className="mt-8 flex items-start gap-3 rounded-panel border border-gold bg-surface p-5" role="status">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">{t("placedTitle", { id: order.id })}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("placedBody")}</p>
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <Field id="order" label={t("orderNumber")} required>
          <input id="order" name="order" required defaultValue={initialId} placeholder="MM-XXXXXX" dir="ltr" className={cn(inputClass, "price uppercase rtl:text-right")} />
        </Field>
        <Field id="phone" label={t("phone")}>
          <input id="phone" name="phone" type="tel" dir="ltr" className={cn(inputClass, "rtl:text-right")} />
        </Field>
        <button type="submit" className={buttonClasses({ className: "h-11" })}>
          <Search className="h-4 w-4" aria-hidden />
          {t("submit")}
        </button>
      </form>

      {query && hydrated && (
        <div className="mt-10 max-w-3xl">
          {order ? (
            <div className="rounded-panel border border-border">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
                <div>
                  <p className="price text-lg font-semibold">{order.id}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString(locale)} · {formatPrice(order.subtotal, order.currency, locale)}
                  </p>
                </div>
                <a href={askHref(order.id)} target="_blank" rel="noreferrer noopener" className={buttonClasses({ variant: "secondary", size: "sm" })}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {t("askUpdate")}
                </a>
              </div>

              <ol className="grid gap-px bg-border sm:grid-cols-4">
                {STEPS.map((step, index) => {
                  const reached = index <= STEPS.indexOf(order.status);
                  const current = step === order.status;
                  return (
                    <li key={step} className={cn("bg-background p-5", current && "outline outline-1 -outline-offset-1 outline-gold")}>
                      <span
                        className={cn(
                          "grid h-7 w-7 place-items-center rounded-pill border text-xs",
                          reached ? "border-foreground bg-primary text-primary-foreground" : "border-border text-muted-foreground",
                        )}
                      >
                        {reached ? <Check className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      <p className={cn("mt-3 text-sm font-medium", !reached && "text-muted-foreground")}>{t(`status.${step}`)}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{t(`statusBody.${step}`)}</p>
                    </li>
                  );
                })}
              </ol>

              <ul className="divide-y divide-border border-t border-border">
                {order.items.map((line) => (
                  <li key={line.key} className="flex justify-between gap-4 px-5 py-3 text-sm">
                    <span>
                      {line.name}
                      {line.variantName && <span className="text-muted-foreground"> · {line.variantName}</span>}
                      <span className="price text-muted-foreground"> × {line.qty}</span>
                    </span>
                    <span className="price">{formatPrice((line.price ?? 0) * line.qty, line.currency, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="rounded-panel border border-dashed border-border p-8 text-center">
              <PackageSearch className="mx-auto h-10 w-10 text-muted-foreground" strokeWidth={1.2} aria-hidden />
              <h2 className="mt-4 text-xl">{t("notFoundTitle")}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{t("notFoundBody")}</p>
              <a href={askHref(query.id)} target="_blank" rel="noreferrer noopener" className={buttonClasses({ className: "mt-6" })}>
                <WhatsAppIcon className="h-4 w-4" glyphClassName="fill-primary" />
                {t("askUpdate")}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
