import { useLocale, useTranslations } from "next-intl";
import { Headset, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contact";
import type { Category } from "@/lib/types";

const navLinkClass =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

/** Header search — a plain GET form, so it works before (and without) JS. */
function HeaderSearch({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  return (
    <form action={`/${locale}/products`} role="search" className={className}>
      <label className="relative block">
        <span className="sr-only">{t("search")}</span>
        <Search
          className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          type="search"
          name="q"
          placeholder={t("searchPlaceholder")}
          className="h-11 w-full rounded-pill border border-border bg-card ps-11 pe-4 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-border-strong focus:bg-background focus:outline-none"
        />
      </label>
    </form>
  );
}

export function Header({ categories }: { categories: Category[] }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      {/* Promo bar */}
      <div className="bg-ink text-white">
        <div className="container-page flex h-9 items-center justify-center gap-3 text-[0.72rem] sm:justify-between">
          <p className="font-display font-bold uppercase tracking-[0.16em] text-gold">{tc("slogan")}</p>
          <p className="hidden text-mist sm:block">{tc("promo")}</p>
        </div>
      </div>

      {/* Row 1 — brand, search, utilities */}
      <div className="container-page flex h-16 items-center gap-4 lg:h-[4.5rem] lg:gap-8">
        <Logo />

        <HeaderSearch className="hidden flex-1 md:block md:max-w-xl lg:max-w-2xl" />

        <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <Link
            href="/products"
            className={buttonClasses({ size: "sm", className: "hidden lg:inline-flex" })}
          >
            {t("shopNow")}
          </Link>
          <MobileMenu categories={categories} />
        </div>
      </div>

      {/* Row 2 — catalogue navigation (desktop) */}
      <div className="hidden border-t border-border lg:block">
        <nav className="container-page flex h-11 items-center gap-7">
          <MegaMenu categories={categories} />
          <Link href="/products" className={navLinkClass}>
            {t("allProducts")}
          </Link>
          <Link href="/products?featured=1" className={navLinkClass}>
            {t("bestSellers")}
          </Link>
          <Link href="/products?sort=newest" className={navLinkClass}>
            {t("newArrivals")}
          </Link>
          <Link href="/contact" className={navLinkClass}>
            {t("contact")}
          </Link>
          <a
            href={`tel:${CONTACT_PHONE}`}
            dir="ltr"
            className="ms-auto inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Headset className="h-4 w-4" aria-hidden />
            <span className="price">{CONTACT_PHONE_DISPLAY}</span>
          </a>
        </nav>
      </div>

      {/* Mobile search */}
      <div className="container-page pb-3 md:hidden">
        <HeaderSearch />
      </div>
    </header>
  );
}
