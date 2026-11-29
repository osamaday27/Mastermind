"use client";

import { useEffect, type FormEvent } from "react";
import { Info, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/content/PageHeader";
import { Field, inputClass } from "./CheckoutView";
import { saveProfile, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

/**
 * Sign-in. Customer accounts are not on the server yet, so "signing in" saves
 * the shopper's details on this device (used to pre-fill checkout) — and the
 * page says so plainly. No password is collected.
 */
export function LoginView() {
  const t = useTranslations("auth");
  const tn = useTranslations("nav");
  const router = useRouter();
  const signedIn = useStore((s) => s.profile != null);

  useEffect(() => {
    if (signedIn) router.replace("/account");
  }, [signedIn, router]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    saveProfile({ name: get("name"), phone: get("phone"), email: get("email"), city: get("city"), address: get("address") });
    router.push("/account");
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]} title={t("title")} lead={t("lead")} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={onSubmit} className="grid max-w-2xl gap-4 sm:grid-cols-2">
          <Field id="name" label={t("fields.name")} required>
            <input id="name" name="name" required autoComplete="name" className={inputClass} />
          </Field>
          <Field id="phone" label={t("fields.phone")} required>
            <input id="phone" name="phone" type="tel" required dir="ltr" autoComplete="tel" className={cn(inputClass, "rtl:text-right")} />
          </Field>
          <Field id="email" label={t("fields.email")} className="sm:col-span-2">
            <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
          </Field>
          <Field id="city" label={t("fields.city")}>
            <input id="city" name="city" autoComplete="address-level2" className={inputClass} />
          </Field>
          <Field id="address" label={t("fields.address")}>
            <input id="address" name="address" autoComplete="street-address" className={inputClass} />
          </Field>
          <div className="sm:col-span-2">
            <button type="submit" className={buttonClasses({ size: "lg" })}>
              <UserRound className="h-4 w-4" aria-hidden />
              {t("submit")}
            </button>
          </div>
        </form>
        <aside className="h-fit rounded-panel border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground">
          <Info className="h-5 w-5 text-foreground" aria-hidden />
          <p className="mt-3 font-medium text-foreground">{t("noteTitle")}</p>
          <p className="mt-1.5">{t("note")}</p>
        </aside>
      </div>
    </div>
  );
}
