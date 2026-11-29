"use client";

import { ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { PageHeader } from "@/components/content/PageHeader";
import { EmptyState } from "@/components/content/EmptyState";
import { CartLines, CartSummary } from "@/components/commerce/CartLines";
import { clearCart, useHydrated, useStore } from "@/lib/store";

export function CartView() {
  const t = useTranslations("cart");
  const tc = useTranslations("commerce");
  const tn = useTranslations("nav");
  const hydrated = useHydrated();
  const cart = useStore((s) => s.cart);

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]} title={t("title")} />

      {!hydrated ? (
        <div className="mt-10 space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : cart.length === 0 ? (
        <div className="mt-10">
          <EmptyState icon={ShoppingBag} title={tc("emptyCart")} body={tc("emptyCartBody")}>
            <Link href="/products" className={buttonClasses()}>
              {tc("startShopping")}
            </Link>
          </EmptyState>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <CartLines items={cart} />
            <div className="flex justify-between border-t border-border pt-4 text-sm">
              <Link href="/products" className="font-medium hover:underline">
                ← {tc("continueShopping")}
              </Link>
              <button type="button" onClick={clearCart} className="text-muted-foreground hover:text-foreground">
                {t("clear")}
              </button>
            </div>
          </div>
          <aside className="h-fit rounded-panel border border-border bg-surface p-6 lg:sticky lg:top-40">
            <h2 className="text-lg">{t("summary")}</h2>
            <div className="mt-5">
              <CartSummary items={cart} />
            </div>
            <Link href="/checkout" className={buttonClasses({ size: "lg", className: "mt-6 w-full" })}>
              {tc("checkout")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {t("note")}
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
