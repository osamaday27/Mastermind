import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, dirFor } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { themeInitScript } from "@/components/layout/ThemeToggle";
import { CommerceProvider } from "@/components/commerce/CommerceUI";
import { getCategoryTree } from "@/lib/queries";
import { SITE_URL } from "@/lib/seo";
import { WHATSAPP_NUMBER } from "@/lib/contact";
import "../globals.css";

/*
 * Fonts are self-hosted (src/fonts, variable woff2 from Google Fonts) rather
 * than loaded via next/font/google: Google sometimes serves `/l/font?kit=…`
 * URLs that Turbopack's dev font loader cannot resolve. Local files also make
 * builds independent of network access.
 */

/** English body copy, UI, prices and specs. */
const inter = localFont({
  src: "../../fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

/** English headings and the wordmark. */
const manrope = localFont({
  src: "../../fonts/manrope-latin.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

/**
 * Arabic UI (RTL). The files hold only the Arabic subset, so Latin glyphs fall
 * through to Inter in the `--font-arabic` stack. No metric fallback face is
 * generated: it would claim Latin glyphs for Arial before Inter is reached.
 */
const plexArabic = localFont({
  src: [
    { path: "../../fonts/ibm-plex-sans-arabic-400.woff2", weight: "400" },
    { path: "../../fonts/ibm-plex-sans-arabic-500.woff2", weight: "500" },
    { path: "../../fonts/ibm-plex-sans-arabic-600.woff2", weight: "600" },
    { path: "../../fonts/ibm-plex-sans-arabic-700.woff2", weight: "700" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  adjustFontFallback: false,
});

const fontVars = `${inter.variable} ${manrope.variable} ${plexArabic.variable}`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0B" },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common" });
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${t("brand")} — ${t("tagline")}`,
      template: `%s · ${t("brand")}`,
    },
    description: t("description"),
    applicationName: t("brand"),
    openGraph: { siteName: t("brand"), type: "website" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering for this locale.
  setRequestLocale(locale);

  const [categories, t] = await Promise.all([
    getCategoryTree(locale),
    getTranslations({ locale, namespace: "common" }),
  ]);

  return (
    <html lang={locale} dir={dirFor(locale)} className={fontVars} suppressHydrationWarning>
      <head>
        {/* Apply the saved / system theme before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:m-4 focus:rounded-pill focus:bg-primary focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            {t("skipToContent")}
          </a>
          <CommerceProvider>
            <Header categories={categories} />
            <main id="content" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppButton phone={WHATSAPP_NUMBER} />
          </CommerceProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
