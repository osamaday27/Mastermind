import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { WishlistView } from "@/components/pages/WishlistView";
import { simplePageMetadata } from "@/lib/page-meta";

type Params = Promise<{ locale: string }>;

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return simplePageMetadata(params, "wishlist", "/wishlist", { index: false });
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <WishlistView />;
}
