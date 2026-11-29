import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/content/PageHeader";
import { simplePageMetadata } from "@/lib/page-meta";

type Params = Promise<{ locale: string }>;

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return simplePageMetadata(params, "faq", "/faq");
}

/** Question keys per group — copy lives in messages under faq.groups.<group>.<q>. */
const GROUPS = {
  orders: ["how", "payment", "confirm"],
  delivery: ["time", "cost", "digital"],
  returns: ["policy", "invalidKey", "warranty"],
} as const;

export default async function FaqPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Faq />;
}

function Faq() {
  const t = useTranslations("faq");
  const tn = useTranslations("nav");

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]} title={t("title")} lead={t("lead")} />

      <div className="mt-10 grid gap-12 lg:grid-cols-[14rem_1fr]">
        <nav aria-label={t("title")} className="hidden lg:block">
          <ul className="sticky top-40 space-y-1">
            {Object.keys(GROUPS).map((group) => (
              <li key={group}>
                <a href={`#${group}`} className="block rounded-card px-4 py-2.5 text-sm text-muted-foreground hover:bg-card hover:text-foreground">
                  {t(`groups.${group}.title`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl space-y-12">
          {Object.entries(GROUPS).map(([group, questions]) => (
            <section key={group} id={group} className="scroll-mt-40">
              <h2 className="text-2xl">{t(`groups.${group}.title`)}</h2>
              <div className="mt-5 divide-y divide-border border-y border-border">
                {questions.map((q) => (
                  <details key={q} className="group py-1">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                      {t(`groups.${group}.${q}.q`)}
                      <Plus className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45" aria-hidden />
                    </summary>
                    <p className="pb-5 leading-relaxed text-muted-foreground">{t(`groups.${group}.${q}.a`)}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 rounded-panel border border-border bg-surface p-6 sm:flex-row sm:items-center">
            <p className="text-muted-foreground">{t("stillQuestions")}</p>
            <Link href="/contact" className={buttonClasses({ size: "sm" })}>
              {tn("contact")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
