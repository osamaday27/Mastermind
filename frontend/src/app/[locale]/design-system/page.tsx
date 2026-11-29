import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { LogoMark } from "@/components/layout/Logo";
import { ProductCard } from "@/components/product/ProductCard";
import { KindBadge } from "@/components/product/KindBadge";
import { StarRating } from "@/components/product/StarRating";
import type { ProductCard as ProductCardType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Brand & Style Guide",
  robots: { index: false, follow: false },
};

/** Semantic tokens with their light / dark values (mirrors globals.css). */
const tokens = [
  { name: "background", light: "#FFFFFF", dark: "#0B0B0B", use: "Page" },
  { name: "surface / card", light: "#F7F7F7", dark: "#1F1F1F", use: "Sections, product image field" },
  { name: "foreground", light: "#0B0B0B", dark: "#FFFFFF", use: "Text, icons" },
  { name: "muted-foreground", light: "#6B7280", dark: "#E5E7EB", use: "Secondary text" },
  { name: "border", light: "#E5E7EB", dark: "#333333", use: "1px hairlines" },
  { name: "border-strong", light: "#6B7280", dark: "#6B7280", use: "Inputs, emphasis" },
  { name: "primary", light: "#0B0B0B", dark: "#FFFFFF", use: "Primary button" },
  { name: "primary-hover", light: "#333333", dark: "#E5E7EB", use: "Button hover" },
];

/** Seven neutrals plus the matte-gold luxury accent (≤5%). */
const palette = [
  ["Ink", "#0B0B0B"],
  ["Ink 2", "#1F1F1F"],
  ["Ink 3", "#333333"],
  ["Steel", "#6B7280"],
  ["Mist", "#E5E7EB"],
  ["Snow", "#F7F7F7"],
  ["White", "#FFFFFF"],
  ["Gold · matte", "#C5A059"],
  ["Gold · pure", "#D4AF37"],
] as const;

const logoVariants = [
  { file: "/brand/logo-black.svg", label: "Black", bg: "bg-white" },
  { file: "/brand/logo-white.svg", label: "White", bg: "bg-ink" },
  { file: "/brand/logo-black-gold.svg", label: "Black / Gold", bg: "bg-snow" },
] as const;

function sample(
  id: number,
  name: string,
  slug: string,
  category: [string, string],
  price: number,
  compare: number | null,
  badge?: "new" | "bestseller" | "limited",
): ProductCardType {
  return {
    id,
    slug,
    name,
    short_description: null,
    price,
    compare_at_price: compare,
    currency: "USD",
    egp_price: Math.round(price * 49),
    egp_compare_at_price: compare ? Math.round(compare * 49) : null,
    usd_to_egp_rate: 49,
    is_featured: true,
    badges: badge ? [{ value: badge, label: badge, color: "" }] : [],
    primary_category: { id, slug: category[0], name: category[1] },
    image: null,
  };
}

const sampleProducts: ProductCardType[] = [
  sample(1, 'ThinkPad E16 Gen 2 — 16" FHD+, Core Ultra 7, 32GB', "thinkpad-e16", ["laptops", "Laptops"], 1148, 1349, "bestseller"),
  sample(2, "Studio Pro Wireless Noise Cancelling Headphones", "studio-pro", ["audio", "Audio"], 179.95, 349.99, "new"),
  sample(3, "Windows 11 Pro — Lifetime Licence Key", "windows-11-pro-key", ["software-licenses", "Software"], 39, 199),
  sample(4, "Steam Gift Card — $50 (Global)", "steam-gift-card-50", ["gift-cards", "Gift cards"], 50, null, "limited"),
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-12">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function DesignSystemPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("designSystem");

  return (
    <div className="container-page py-14">
      <header className="max-w-2xl pb-10">
        <span className="eyebrow">MasterMind · Shop Smarter. Live Better. · v2.0</span>
        <h1 className="mt-3 text-4xl sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* Brand */}
      <Section title={t("brand")}>
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {logoVariants.map((logo) => (
            <figure key={logo.file} className={`flex flex-col ${logo.bg}`}>
              <div className="flex h-40 items-center justify-center px-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.file} alt={`MasterMind logo — ${logo.label}`} className="h-9 w-auto" />
              </div>
              <figcaption className="border-t border-border bg-background px-4 py-2.5 text-xs text-muted-foreground">
                {logo.label} · <span className="font-mono">{logo.file}</span>
              </figcaption>
            </figure>
          ))}
          <figure className="flex flex-col bg-background">
            <div className="flex h-40 items-center justify-center gap-4">
              <LogoMark variant="black" className="h-16 w-16" />
              <LogoMark variant="black" className="h-8 w-8" />
              <LogoMark variant="black" className="h-4 w-4" />
            </div>
            <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              Favicon · <span className="font-mono">/brand/favicon.svg</span>
            </figcaption>
          </figure>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t("brandNote")}</p>
      </Section>

      {/* Colour */}
      <Section title={t("colors")}>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-start text-sm">
            <thead className="bg-surface text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-start font-medium">Token</th>
                <th className="px-4 py-3 text-start font-medium">Light</th>
                <th className="px-4 py-3 text-start font-medium">Dark</th>
                <th className="hidden px-4 py-3 text-start font-medium sm:table-cell">Use</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token) => (
                <tr key={token.name} className="border-t border-border">
                  <td className="px-4 py-3 font-mono text-xs">{token.name}</td>
                  {[token.light, token.dark].map((hex) => (
                    <td key={hex} className="px-4 py-3">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="h-6 w-6 ring-1 ring-border" style={{ background: hex }} />
                        <span className="price font-mono text-xs">{hex}</span>
                      </span>
                    </td>
                  ))}
                  <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{token.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-3 border border-border sm:grid-cols-9" dir="ltr">
          {palette.map(([name, hex]) => (
            <div key={hex} className="border-e border-border last:border-e-0">
              <div className="h-20" style={{ background: hex }} />
              <p className="border-t border-border px-2 pt-2 text-[0.7rem] font-semibold">{name}</p>
              <p className="price px-2 pb-2 font-mono text-[0.65rem] text-muted-foreground">{hex}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{t("ratio")}</p>
      </Section>

      {/* Typography */}
      <Section title={t("typography")}>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-panel border border-border p-6" dir="ltr" lang="en">
            <p className="eyebrow">Manrope — headings · Inter — body</p>
            <p className="mt-4 font-display text-5xl font-extrabold tracking-tight">Aa 0123456789</p>
            <p className="mt-4 font-display text-2xl font-bold tracking-tight">{t("sampleHeading")}</p>
            <p className="mt-2 text-muted-foreground">{t("sampleBody")}</p>
            <div className="mt-5 flex gap-6 text-sm text-muted-foreground">
              <span className="font-normal">Regular 400</span>
              <span className="font-medium">Medium 500</span>
              <span className="font-semibold">Semibold 600</span>
              <span className="font-bold">Bold 700</span>
            </div>
          </div>
          <div className="rounded-panel border border-border p-6 font-[family-name:var(--font-arabic)]" dir="rtl" lang="ar">
            <p className="eyebrow">IBM Plex Sans Arabic — العربية</p>
            <p className="mt-4 text-5xl font-semibold">أب جـ ٠١٢٣</p>
            <p className="mt-4 text-2xl font-bold">تسوّق بذكاء. عِش أفضل.</p>
            <p className="mt-2 text-muted-foreground">
              أجهزة إلكترونية أصلية ومنتجات رقمية تصلك فورًا — بأسعار واضحة وضمان حقيقي.
            </p>
            <div className="mt-5 flex gap-6 text-sm text-muted-foreground">
              <span className="font-normal">عادي ٤٠٠</span>
              <span className="font-medium">متوسط ٥٠٠</span>
              <span className="font-semibold">شبه عريض ٦٠٠</span>
              <span className="font-bold">عريض ٧٠٠</span>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-panel border border-border p-6" dir="ltr">
          <p className="eyebrow">tabular-nums · prices & specs</p>
          <div className="mt-4 grid max-w-sm gap-1.5 text-lg">
            {["$1,148.00", "$629.00", "$179.95", "$39.00"].map((value) => (
              <div key={value} className="flex justify-between border-b border-border pb-1.5">
                <span className="text-muted-foreground">Price</span>
                <span className="price font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section title={t("buttons")}>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">
            {t("primary")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Button>
          <Button variant="secondary" size="lg">{t("secondary")}</Button>
          <Button variant="ghost" size="lg">Ghost</Button>
          <Button size="md">
            <ShoppingCart className="h-4 w-4" /> Medium
          </Button>
          <Button size="sm">Small</Button>
          <Button variant="secondary" size="icon" aria-label="Wishlist">
            <Heart className="h-4 w-4" />
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-panel bg-ink p-5">
          <span className={buttonClasses({ variant: "inverse" })}>Inverse on ink</span>
        </div>
      </Section>

      {/* Badges */}
      <Section title={t("badges")}>
        <div className="flex flex-wrap items-center gap-2">
          <KindBadge kind="electronic" />
          <KindBadge kind="digital" />
          <span className="rounded-pill bg-background px-2 py-0.5 text-[0.68rem] font-medium ring-1 ring-border">New</span>
          <span className="price rounded-pill bg-gold px-2 py-0.5 text-[0.7rem] font-semibold text-gold-foreground">-32%</span>
          <span className="rounded-pill border border-gold px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em]">VIP</span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-card border border-border p-4">
            <p className="text-xs text-muted-foreground">{t("goldStars")}</p>
            <StarRating rating={4.5} count={128} size="md" className="mt-2" />
          </div>
          <div className="rounded-card border border-gold p-4 outline outline-1 outline-gold">
            <p className="text-xs text-muted-foreground">{t("goldActive")}</p>
            <p className="mt-2 text-sm font-medium">256GB · Space Black</p>
          </div>
          <div className="rounded-card border border-border p-4">
            <p className="text-xs text-muted-foreground">{t("goldRule")}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-1.5 w-6 rounded-pill bg-gold" />
              <span className="h-1.5 w-1.5 rounded-pill bg-border-strong" />
              <span className="h-1.5 w-1.5 rounded-pill bg-border-strong" />
            </div>
          </div>
        </div>
      </Section>

      {/* Product cards */}
      <Section title={t("cards")}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {sampleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>
    </div>
  );
}
