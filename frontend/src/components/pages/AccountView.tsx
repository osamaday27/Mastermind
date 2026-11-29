"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Heart, LogOut, Package } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { PageHeader } from "@/components/content/PageHeader";
import { Field, inputClass } from "./CheckoutView";
import { formatPrice } from "@/lib/format";
import { saveProfile, signOut, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AccountView() {
  const locale = useLocale();
  const t = useTranslations("account");
  const ta = useTranslations("auth");
  const tt = useTranslations("track");
  const tn = useTranslations("nav");
  const router = useRouter();
  const hydrated = useHydrated();
  const profile = useStore((s) => s.profile);
  const orders = useStore((s) => s.orders);
  const wishlistCount = useStore((s) => s.wishlist.length);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (hydrated && !profile) router.replace("/login");
  }, [hydrated, profile, router]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    saveProfile({ name: get("name"), phone: get("phone"), email: get("email"), city: get("city"), address: get("address") });
    setSaved(true);
  }

  if (!hydrated || !profile) {
    return (
      <div className="container-page space-y-4 py-14">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader
        crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]}
        eyebrow={t("title")}
        title={t("greeting", { name: profile.name.split(" ")[0] || profile.name })}
      >
        <button
          type="button"
          onClick={() => {
            signOut();
            router.push("/");
          }}
          className={buttonClasses({ variant: "secondary", size: "sm", className: "mt-6" })}
        >
          <LogOut className="h-4 w-4" aria-hidden />
          {t("signOut")}
        </button>
      </PageHeader>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <section>
          <h2 className="text-xl">{t("orders")}</h2>
          {orders.length === 0 ? (
            <p className="mt-4 text-muted-foreground">{t("noOrders")}</p>
          ) : (
            <ul className="mt-4 divide-y divide-border rounded-panel border border-border">
              {orders.map((order) => (
                <li key={order.id}>
                  <Link
                    href={`/track-order?order=${order.id}`}
                    className="flex items-center justify-between gap-4 p-4 hover:bg-surface"
                  >
                    <span className="flex items-center gap-3">
                      <Package className="h-5 w-5 text-muted-foreground" aria-hidden />
                      <span>
                        <span className="price block text-sm font-semibold">{order.id}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString(locale)} · {tt(`status.${order.status}`)}
                        </span>
                      </span>
                    </span>
                    <span className="price text-sm font-medium">{formatPrice(order.subtotal, order.currency, locale)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href="/wishlist" className="mt-6 inline-flex items-center gap-2 text-sm font-medium hover:underline">
            <Heart className="h-4 w-4" aria-hidden />
            {t("wishlist", { count: wishlistCount })}
          </Link>
        </section>

        <section>
          <h2 className="text-xl">{t("details")}</h2>
          <form onSubmit={onSubmit} onChange={() => setSaved(false)} className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field id="name" label={ta("fields.name")} required>
              <input id="name" name="name" required defaultValue={profile.name} className={inputClass} />
            </Field>
            <Field id="phone" label={ta("fields.phone")} required>
              <input id="phone" name="phone" type="tel" required dir="ltr" defaultValue={profile.phone} className={cn(inputClass, "rtl:text-right")} />
            </Field>
            <Field id="email" label={ta("fields.email")} className="sm:col-span-2">
              <input id="email" name="email" type="email" defaultValue={profile.email} className={inputClass} />
            </Field>
            <Field id="city" label={ta("fields.city")}>
              <input id="city" name="city" defaultValue={profile.city} className={inputClass} />
            </Field>
            <Field id="address" label={ta("fields.address")}>
              <input id="address" name="address" defaultValue={profile.address} className={inputClass} />
            </Field>
            <div className="flex items-center gap-4 sm:col-span-2">
              <button type="submit" className={buttonClasses()}>
                {t("save")}
              </button>
              {saved && <span className="text-sm text-muted-foreground" role="status">{t("saved")}</span>}
            </div>
          </form>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{ta("note")}</p>
        </section>
      </div>
    </div>
  );
}
