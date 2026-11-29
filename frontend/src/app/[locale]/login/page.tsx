import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { LoginView } from "@/components/pages/LoginView";
import { simplePageMetadata } from "@/lib/page-meta";

type Params = Promise<{ locale: string }>;

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return simplePageMetadata(params, "auth", "/login", { index: false });
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <LoginView />
    </Suspense>
  );
}
