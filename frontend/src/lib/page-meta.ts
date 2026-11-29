import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { alternatesFor } from "./seo";

/** Metadata for a simple static page whose title lives at `<namespace>.title`. */
export async function simplePageMetadata(
  params: Promise<{ locale: string }>,
  namespace: string,
  path: string,
  { index = true }: { index?: boolean } = {},
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace });
  return {
    title: t("title"),
    description: t.has("lead") ? t("lead") : undefined,
    alternates: alternatesFor(locale, path),
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
