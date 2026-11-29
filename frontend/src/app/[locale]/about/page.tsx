import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, BadgeCheck, Download, Headset, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/content/PageHeader";
import { LogoMark } from "@/components/layout/Logo";
import { simplePageMetadata } from "@/lib/page-meta";

type Params = Promise<{ locale: string }>;

export function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return simplePageMetadata(params, "about", "/about");
}

const values = [
  { icon: BadgeCheck, key: "authentic" },
  { icon: Download, key: "instant" },
  { icon: ShieldCheck, key: "warranty" },
  { icon: Headset, key: "support" },
] as const;

export default async function AboutPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <About />;
}

function About() {
  const t = useTranslations("about");
  const tw = useTranslations("home.why.pillars");
  const tn = useTranslations("nav");
  const tc = useTranslations("common");

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]} eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      <section className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-6 rounded-panel bg-ink p-10 text-center">
          <LogoMark variant="white" className="h-20 w-20" />
          <p className="font-display text-lg font-bold uppercase tracking-[0.16em] text-white">{tc("slogan")}</p>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>{t("story1")}</p>
          <p>{t("story2")}</p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl">{t("valuesTitle")}</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-panel border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, key }) => (
            <li key={key} className="bg-background p-6">
              <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-4 font-sans text-base font-semibold tracking-normal">{tw(`${key}.title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{tw(`${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-panel border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="text-2xl">{t("ctaTitle")}</h2>
          <p className="mt-2 text-muted-foreground">{t("ctaBody")}</p>
        </div>
        <Link href="/products" className={buttonClasses({ size: "lg" })}>
          {t("ctaButton")}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
