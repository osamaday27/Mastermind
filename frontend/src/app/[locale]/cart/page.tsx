import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CartView } from "@/components/pages/CartView";
import { simplePageMetadata } from "@/lib/page-meta";

type Params = Promise<{ locale: string }>;

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return simplePageMetadata(params, "cart", "/cart", { index: false });
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CartView />;
}
