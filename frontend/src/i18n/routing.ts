import { defineRouting } from "next-intl/routing";

/** Storefront locales — English (default) and Arabic (RTL). */
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Locales rendered right-to-left. */
export const rtlLocales: Locale[] = ["ar"];

export function isRtl(locale: string): boolean {
  return rtlLocales.includes(locale as Locale);
}

export function dirFor(locale: string): "rtl" | "ltr" {
  return isRtl(locale) ? "rtl" : "ltr";
}

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Every URL carries its locale prefix (/en, /ar) for clarity + SEO.
  localePrefix: "always",
});
