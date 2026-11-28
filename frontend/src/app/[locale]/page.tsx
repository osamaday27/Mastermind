import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, BadgeCheck, Download, Headset, ShieldCheck, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProductRail } from "@/components/home/ProductRail";
import { CategoryTeasers } from "@/components/home/CategoryTeasers";
import { DigitalArt, LaptopArt } from "@/components/decor/DeviceArt";
import { getCategoryTree, getHome } from "@/lib/queries";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor(locale, "/") };
}

const perks = [
  { icon: Truck, key: "delivery" },
  { icon: Download, key: "instant" },
  { icon: ShieldCheck, key: "warranty" },
  { icon: Headset, key: "support" },
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [home, tree] = await Promise.all([getHome(locale), getCategoryTree(locale)]);
  const t = await getTranslations("home");

  // Tiles show concrete subcategories (Laptops, Audio, Gift cards …) rather
  // than the two top-level families; leaf-less parents are kept as-is.
  const tiles = tree.flatMap((category) =>
    category.children?.length ? category.children : [category],
  );

  return (
    <>
      <HeroSlider />

      <PerksBar />

      <section id="categories" className="container-page scroll-mt-28 pt-14 sm:pt-16">
        <FadeIn>
          <h2 className="text-2xl sm:text-3xl">{t("categories.title")}</h2>
          <p className="mt-2 max-w-md text-muted-foreground">{t("categories.subtitle")}</p>
        </FadeIn>
        <CategoryTeasers categories={tiles.length ? tiles : (home?.categories ?? [])} />
      </section>

      {home && home.featured.length > 0 && (
        <div id="collection" className="scroll-mt-28">
          <ProductRail
            eyebrow={t("rails.featured.eyebrow")}
            title={t("rails.featured.title")}
            subtitle={t("rails.featured.subtitle")}
            products={home.featured}
            viewAllHref="/products?featured=1"
          />
        </div>
      )}

      <PromoTiles />

      {home && home.newest.length > 0 && (
        <ProductRail
          eyebrow={t("rails.newest.eyebrow")}
          title={t("rails.newest.title")}
          subtitle={t("rails.newest.subtitle")}
          products={home.newest}
          viewAllHref="/products?sort=newest"
        />
      )}

      <WhyMastermind />
    </>
  );
}

function PerksBar() {
  const t = useTranslations("home.perks");
  return (
    <section className="container-page pt-4">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {perks.map(({ icon: Icon, key }) => (
          <li key={key} className="flex items-center gap-3 bg-background px-4 py-4 sm:px-5">
            <Icon className="h-5 w-5 shrink-0 text-foreground" strokeWidth={1.6} aria-hidden />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{t(`${key}.title`)}</p>
              <p className="truncate text-xs text-muted-foreground">{t(`${key}.body`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PromoTiles() {
  const t = useTranslations("home.promo");
  return (
    <section className="container-page grid gap-4 py-6 md:grid-cols-2">
      <FadeIn>
        <Link
          href="/products?q=laptop"
          className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-panel bg-[#09090b] p-8 text-white sm:p-10 dark:border dark:border-border"
        >
          <span className="eyebrow text-zinc-400">{t("electronics.eyebrow")}</span>
          <h2 className="mt-3 max-w-xs text-3xl text-white">{t("electronics.title")}</h2>
          <p className="mt-2 max-w-xs text-sm text-zinc-400">{t("electronics.body")}</p>
          <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-pill bg-white px-5 py-2.5 text-sm font-medium text-[#09090b] transition-colors group-hover:bg-zinc-200">
            {t("electronics.cta")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </span>
          <LaptopArt className="pointer-events-none absolute -bottom-6 -end-16 w-[70%] max-w-sm opacity-90 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-2 sm:-end-10" />
        </Link>
      </FadeIn>
      <FadeIn delay={0.08}>
        <Link
          href="/products?q=digital"
          className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-panel border border-border bg-card p-8 sm:p-10"
        >
          <span className="eyebrow">{t("digital.eyebrow")}</span>
          <h2 className="mt-3 max-w-xs text-3xl">{t("digital.title")}</h2>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{t("digital.body")}</p>
          <span className={buttonClasses({ className: "mt-6 w-fit" })}>
            {t("digital.cta")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </span>
          <DigitalArt className="pointer-events-none absolute -bottom-4 -end-10 w-[62%] max-w-xs rotate-[-4deg] transition-transform duration-700 ease-[var(--ease-soft)] group-hover:rotate-0" />
        </Link>
      </FadeIn>
    </section>
  );
}

const pillars = ["authentic", "instant", "warranty", "support"] as const;

function WhyMastermind() {
  const t = useTranslations("home.why");
  return (
    <section className="container-page py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <FadeIn>
          <span className="eyebrow">{t("eyebrow")}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl">{t("title")}</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{t("body")}</p>
          <Link href="/products" className={buttonClasses({ size: "lg", className: "mt-8" })}>
            {t("cta")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </Link>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((key, index) => (
            <FadeIn key={key} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <BadgeCheck className="h-5 w-5 text-foreground" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-4 text-base font-semibold tracking-normal">
                  {t(`pillars.${key}.title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t(`pillars.${key}.body`)}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
