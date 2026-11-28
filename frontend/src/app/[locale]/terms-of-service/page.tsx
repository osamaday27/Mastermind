import type { Metadata } from "next";
import { LegalPage, legalPageMetadata } from "@/components/content/LegalPage";

type Params = Promise<{ locale: string }>;
const SLUG = "terms-of-service";

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return legalPageMetadata(SLUG, params);
}

export default function TermsOfServicePage({ params }: { params: Params }) {
  return <LegalPage slug={SLUG} params={params} />;
}
