"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { Info, Lock, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { PageHeader } from "@/components/content/PageHeader";
import { EmptyState } from "@/components/content/EmptyState";
import { CartSummary } from "@/components/commerce/CartLines";
import { WHATSAPP_NUMBER, digitsOnlyPhone } from "@/lib/contact";
import { formatPrice } from "@/lib/format";
import { cartTotals, placeOrder, saveProfile, useHydrated, useStore, type Order } from "@/lib/store";
import { cn } from "@/lib/utils";

const PAYMENTS = ["cod", "wallet", "card"] as const;
type Payment = (typeof PAYMENTS)[number];

export const inputClass =
  "h-11 w-full rounded-pill border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none";

export function Field({
  id,
  label,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-muted-foreground"> *</span>}
      </label>
      {children}
    </div>
  );
}

export function CheckoutView() {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("checkout");
  const tc = useTranslations("commerce");
  const tn = useTranslations("nav");
  const hydrated = useHydrated();
  const cart = useStore((s) => s.cart);
  const profile = useStore((s) => s.profile);
  const { currency, subtotal, onlyDigital } = cartTotals(cart);

  const [payment, setPayment] = useState<Payment>("wallet");
  const effectivePayment: Payment = onlyDigital && payment === "cod" ? "wallet" : payment;

  function buildMessage(order: Order) {
    const lines = order.items.map(
      (line) =>
        `• ${line.name}${line.variantName ? ` (${line.variantName})` : ""} × ${line.qty} — ${formatPrice((line.price ?? 0) * line.qty, line.currency, locale)}`,
    );
    const c = order.customer;
    return [
      t("message.header", { id: order.id }),
      "",
      ...lines,
      "",
      `${tc("subtotal")}: ${formatPrice(order.subtotal, order.currency, locale)}`,
      `${t("payment.title")}: ${t(`payment.${order.payment}.label`)}`,
      "",
      `${t("fields.name")}: ${c.name}`,
      `${t("fields.phone")}: ${c.phone}`,
      c.email && `${t("fields.email")}: ${c.email}`,
      c.city && `${t("fields.city")}: ${c.city}`,
      c.address && `${t("fields.address")}: ${c.address}`,
      c.notes && `${t("fields.notes")}: ${c.notes}`,
    ]
      .filter((line): line is string => typeof line === "string")
      .join("\n")
      .replace(/\n{3,}/g, "\n\n");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const customer = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      city: get("city"),
      address: get("address"),
      notes: get("notes"),
    };

    if (data.get("remember")) {
      const { notes: _notes, ...details } = customer;
      void _notes;
      saveProfile(details);
    }

    const order = placeOrder({ items: cart, customer, payment: effectivePayment, subtotal, currency });
    const href = `https://wa.me/${digitsOnlyPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(buildMessage(order))}`;
    window.open(href, "_blank", "noopener,noreferrer");
    router.push(`/track-order?order=${order.id}&placed=1`);
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader
        crumbs={[{ href: "/", label: tn("home") }, { href: "/cart", label: tc("cart") }, { label: t("title") }]}
        title={t("title")}
      />

      {!hydrated ? (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem]">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      ) : cart.length === 0 ? (
        <div className="mt-10">
          <EmptyState icon={ShoppingBag} title={tc("emptyCart")} body={t("emptyBody")}>
            <Link href="/products" className={buttonClasses()}>
              {tc("startShopping")}
            </Link>
          </EmptyState>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem]">
          <div className="space-y-10">
            <section>
              <h2 className="text-xl">{t("contactTitle")}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field id="name" label={t("fields.name")} required>
                  <input id="name" name="name" required autoComplete="name" defaultValue={profile?.name} className={inputClass} />
                </Field>
                <Field id="phone" label={t("fields.phone")} required>
                  <input id="phone" name="phone" type="tel" required dir="ltr" autoComplete="tel" defaultValue={profile?.phone} className={cn(inputClass, "rtl:text-right")} />
                </Field>
                <Field id="email" label={t("fields.email")} required={onlyDigital} className="sm:col-span-2">
                  <input id="email" name="email" type="email" required={onlyDigital} autoComplete="email" defaultValue={profile?.email} className={inputClass} />
                </Field>
              </div>
              {onlyDigital && <p className="mt-3 text-sm text-muted-foreground">{t("digitalNote")}</p>}
            </section>

            {!onlyDigital && (
              <section>
                <h2 className="text-xl">{t("deliveryTitle")}</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field id="city" label={t("fields.city")} required>
                    <input id="city" name="city" required autoComplete="address-level2" defaultValue={profile?.city} className={inputClass} />
                  </Field>
                  <Field id="address" label={t("fields.address")} required className="sm:col-span-2">
                    <input id="address" name="address" required autoComplete="street-address" defaultValue={profile?.address} className={inputClass} />
                  </Field>
                </div>
              </section>
            )}

            <section>
              <h2 className="text-xl">{t("payment.title")}</h2>
              <div className="mt-5 grid gap-3" role="radiogroup" aria-label={t("payment.title")}>
                {PAYMENTS.filter((p) => !(onlyDigital && p === "cod")).map((option) => (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-card border bg-background p-4 transition-colors",
                      effectivePayment === option ? "border-gold outline outline-1 outline-gold" : "border-border hover:border-foreground",
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={option}
                      checked={effectivePayment === option}
                      onChange={() => setPayment(option)}
                      className="mt-1 accent-[var(--foreground)]"
                    />
                    <span>
                      <span className="block text-sm font-medium">{t(`payment.${option}.label`)}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{t(`payment.${option}.body`)}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section>
              <Field id="notes" label={t("fields.notes")}>
                <textarea id="notes" name="notes" rows={3} className="w-full rounded-card border border-border bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none" />
              </Field>
              <label className="mt-4 flex items-center gap-2.5 text-sm">
                <input type="checkbox" name="remember" defaultChecked className="h-4 w-4 accent-[var(--foreground)]" />
                {t("remember")}
              </label>
            </section>
          </div>

          <aside className="h-fit rounded-panel border border-border bg-surface p-6 lg:sticky lg:top-40">
            <h2 className="text-lg">{t("summary")}</h2>
            <ul className="mt-5 space-y-4">
              {cart.map((line) => (
                <li key={line.key} className="flex gap-3">
                  <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-card border border-border bg-card">
                    {line.image && <Image src={line.image} alt="" fill sizes="56px" className="object-contain p-1.5" />}
                    <span className="price absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-pill bg-primary px-1 text-[0.65rem] text-primary-foreground">
                      {line.qty}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm">{line.name}</span>
                    {line.variantName && <span className="text-xs text-muted-foreground">{line.variantName}</span>}
                  </span>
                  <span className="price text-sm font-medium">
                    {formatPrice((line.price ?? 0) * line.qty, line.currency, locale)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-border pt-5">
              <CartSummary items={cart} />
            </div>
            <button type="submit" className={buttonClasses({ size: "lg", className: "mt-6 w-full" })}>
              <Lock className="h-4 w-4" aria-hidden />
              {t("placeOrder")}
            </button>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {t("howItWorks")}
            </p>
          </aside>
        </form>
      )}
    </div>
  );
}
