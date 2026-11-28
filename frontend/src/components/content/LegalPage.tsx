import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { buttonClasses } from "@/components/ui/Button";
import { getLegalDoc, type LegalSlug } from "@/content/legal";
import { alternatesFor } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

const ALL: LegalSlug[] = ["refund-policy", "privacy-policy", "terms-of-service"];

export async function legalPageMetadata(slug: LegalSlug, params: Params): Promise<Metadata> {
  const { locale } = await params;
  const doc = getLegalDoc(slug, locale);
  return {
    title: doc.title,
    description: doc.summary,
    alternates: alternatesFor(locale, `/${slug}`),
  };
}

/** A Mastermind policy page: sticky table of contents + numbered sections. */
export async function LegalPage({ slug, params }: { slug: LegalSlug; params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tn = await getTranslations("nav");
  const tl = await getTranslations("legal");
  const doc = getLegalDoc(slug, locale);

  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ href: "/", label: tn("home") }, { label: doc.title }]} />

      <header className="mt-8 max-w-3xl border-b border-border pb-8">
        <span className="eyebrow">{tl("eyebrow")}</span>
        <h1 className="mt-3 text-4xl sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{doc.summary}</p>
        <p className="mt-3 text-sm text-subtle-foreground">{doc.updated}</p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[15rem_1fr]">
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <nav aria-label={tl("otherPolicies")} className="space-y-1">
            {ALL.map((other) => (
              <Link
                key={other}
                href={`/${other}`}
                aria-current={other === slug ? "page" : undefined}
                className={
                  other === slug
                    ? "block rounded-xl bg-card px-4 py-2.5 text-sm font-medium text-foreground"
                    : "block rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-card hover:text-foreground"
                }
              >
                {getLegalDoc(other, locale).title}
              </Link>
            ))}
          </nav>
        </aside>

        <article className="max-w-3xl space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-col items-start gap-4 rounded-panel border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">{tl("questions")}</p>
            <Link href="/contact" className={buttonClasses({ size: "sm" })}>
              <Mail className="h-4 w-4" aria-hidden />
              {tn("contact")}
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
