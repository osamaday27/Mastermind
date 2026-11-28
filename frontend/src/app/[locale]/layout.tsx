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

/** Latin UI, prices and specs. */
const geist = localFont({
  src: "../../fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
});

const geistMono = localFont({
  src: "../../fonts/geist-mono-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

/**
 * Arabic UI (RTL). The file holds only the Arabic subset, so Latin glyphs fall
 * through to Geist in the `--font-arabic` stack. No metric fallback face is
 * generated: it would claim Latin glyphs for Arial before Geist is reached.
 */
const readex = localFont({
  src: "../../fonts/readex-pro-arabic.woff2",
  weight: "160 700",
  variable: "--font-readex",
  display: "swap",
  adjustFontFallback: false,
});

const fontVars = `${geist.variable} ${geistMono.variable} ${readex.variable}`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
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
          <Header categories={categories} />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton phone={WHATSAPP_NUMBER} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
