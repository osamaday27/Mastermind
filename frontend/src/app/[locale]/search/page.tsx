import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SearchX } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/content/PageHeader";
import { EmptyState } from "@/components/content/EmptyState";
import { SearchBar } from "@/components/catalog/SearchBar";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { Pagination } from "@/components/catalog/Pagination";
import { CategoryTeasers } from "@/components/home/CategoryTeasers";
import { getCategoryTree, getProducts } from "@/lib/queries";
import { alternatesFor } from "@/lib/seo";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: SearchParams }): Promise<Metadata> {
  const { locale } = await params;
  const q = first((await searchParams).q);
  const t = await getTranslations({ locale, namespace: "search" });
  return {
    title: q ? t("resultsFor", { q }) : t("title"),
    alternates: alternatesFor(locale, "/search"),
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const q = first(sp.q);
  const page = first(sp.page);

  const t = await getTranslations("search");
  const tn = await getTranslations("nav");
  const tc = await getTranslations("catalog");

  const [results, tree] = await Promise.all([
    q ? getProducts({ q, page, per_page: "24" }, locale) : Promise.resolve(null),
    getCategoryTree(locale),
  ]);
  const tiles = tree.flatMap((c) => (c.children?.length ? c.children : [c]));

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader
        crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]}
        title={q ? t("resultsFor", { q }) : t("title")}
      >
        <SearchBar defaultValue={q} size="lg" className="mt-6 max-w-2xl" autoFocus={!q} />
        {results && <p className="mt-4 text-sm text-muted-foreground">{tc("results", { count: results.meta.total })}</p>}
      </PageHeader>

      {!results ? (
        <section className="mt-10">
          <h2 className="text-xl">{t("browse")}</h2>
          <CategoryTeasers categories={tiles} />
        </section>
      ) : results.data.length > 0 ? (
        <>
          <div className="mt-10">
            <ProductGrid products={results.data} />
          </div>
          <div className="mt-14">
            <Pagination meta={results.meta} query={{ q, page }} locale={locale} basePath="/search" />
          </div>
        </>
      ) : (
        <div className="mt-10">
          <EmptyState icon={SearchX} title={t("emptyTitle", { q: q ?? "" })} body={t("emptyBody")}>
            <Link href="/products" className={buttonClasses()}>
              {t("browseAll")}
            </Link>
          </EmptyState>
        </div>
      )}
    </div>
  );
}
