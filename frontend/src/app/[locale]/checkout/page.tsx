import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CheckoutView } from "@/components/pages/CheckoutView";
import { simplePageMetadata } from "@/lib/page-meta";

type Params = Promise<{ locale: string }>;

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return simplePageMetadata(params, "checkout", "/checkout", { index: false });
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CheckoutView />;
}
