import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { LogoMark } from "@/components/layout/Logo";
import { ProductCard } from "@/components/product/ProductCard";
import { KindBadge } from "@/components/product/KindBadge";
import type { ProductCard as ProductCardType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Brand & Style Guide",
  robots: { index: false, follow: false },
};

/** Semantic tokens with their light / dark values (mirrors globals.css). */
const tokens = [
  { name: "background", light: "#FFFFFF", dark: "#09090B", use: "Page" },
  { name: "surface", light: "#FAFAFA", dark: "#0F0F12", use: "Sections, panels" },
  { name: "card", light: "#F4F4F5", dark: "#18181B", use: "Product image field" },
  { name: "foreground", light: "#09090B", dark: "#FAFAFA", use: "Text, icons" },
  { name: "muted-foreground", light: "#71717A", dark: "#A1A1AA", use: "Secondary text" },
  { name: "border", light: "#E4E4E7", dark: "#27272A", use: "Hairlines" },
  { name: "border-strong", light: "#D4D4D8", dark: "#3F3F46", use: "Inputs, badges" },
  { name: "primary", light: "#09090B", dark: "#FAFAFA", use: "Primary button" },
  { name: "primary-hover", light: "#27272A", dark: "#E4E4E7", use: "Button hover" },
];

const zinc = [
  ["50", "#FAFAFA"],
  ["100", "#F4F4F5"],
  ["200", "#E4E4E7"],
  ["300", "#D4D4D8"],
  ["400", "#A1A1AA"],
  ["500", "#71717A"],
  ["600", "#52525B"],
  ["700", "#3F3F46"],
  ["800", "#27272A"],
  ["900", "#18181B"],
  ["950", "#09090B"],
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
        <span className="eyebrow">Mastermind · v1.0</span>
        <h1 className="mt-3 text-4xl sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* Brand */}
      <Section title={t("brand")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex h-44 items-center justify-center gap-3 rounded-panel border border-border bg-background" dir="ltr">
            <LogoMark className="h-14 w-14" />
            <span className="text-3xl font-semibold tracking-[-0.04em]">Mastermind</span>
          </div>
          <div className="flex h-44 items-center justify-center gap-3 rounded-panel bg-[#09090b] text-white" dir="ltr">
            <svg viewBox="0 0 64 64" aria-hidden className="h-14 w-14">
              <rect width="64" height="64" rx="16" fill="#fafafa" />
              <path d="M17 45V20.5L32 35l15-14.5V45" fill="none" stroke="#09090b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="32" cy="17" r="4" fill="#71717a" />
            </svg>
            <span className="text-3xl font-semibold tracking-[-0.04em]">Mastermind</span>
          </div>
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
                        <span className="h-6 w-6 rounded-md ring-1 ring-border-strong" style={{ background: hex }} />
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

        <div className="mt-6 grid grid-cols-11 gap-1.5" dir="ltr">
          {zinc.map(([step, hex]) => (
            <div key={step}>
              <div className="h-14 rounded-lg ring-1 ring-border" style={{ background: hex }} />
              <p className="mt-1.5 text-[0.65rem] font-medium">{step}</p>
              <p className="price hidden font-mono text-[0.6rem] text-muted-foreground md:block">{hex}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section title={t("typography")}>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-panel border border-border p-6" dir="ltr" lang="en">
            <p className="eyebrow">Geist — Latin · numbers</p>
            <p className="mt-4 text-5xl font-semibold tracking-tight">Aa 0123456789</p>
            <p className="mt-4 text-2xl font-semibold tracking-tight">{t("sampleHeading")}</p>
            <p className="mt-2 text-muted-foreground">{t("sampleBody")}</p>
            <div className="mt-5 flex gap-6 text-sm text-muted-foreground">
              <span className="font-normal">Regular 400</span>
              <span className="font-medium">Medium 500</span>
              <span className="font-semibold">Semibold 600</span>
              <span className="font-bold">Bold 700</span>
            </div>
          </div>
          <div className="rounded-panel border border-border p-6 font-[family-name:var(--font-arabic)]" dir="rtl" lang="ar">
            <p className="eyebrow">Readex Pro — العربية</p>
            <p className="mt-4 text-5xl font-semibold">أب جـ ٠١٢٣</p>
            <p className="mt-4 text-2xl font-semibold">طوّر أدواتك، وارتقِ بأدائك.</p>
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
        <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-panel bg-[#09090b] p-5">
          <span className={buttonClasses({ variant: "inverse" })}>Inverse on ink</span>
        </div>
      </Section>

      {/* Badges */}
      <Section title={t("badges")}>
        <div className="flex flex-wrap items-center gap-2">
          <KindBadge kind="electronic" />
          <KindBadge kind="digital" />
          <span className="rounded-pill bg-background px-2 py-0.5 text-[0.68rem] font-medium ring-1 ring-border">New</span>
          <span className="price rounded-pill bg-primary px-2 py-0.5 text-[0.7rem] font-semibold text-primary-foreground">-32%</span>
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
