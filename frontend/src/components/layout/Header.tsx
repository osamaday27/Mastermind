import { useTranslations } from "next-intl";
import { Headset } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SearchBar } from "@/components/catalog/SearchBar";
import { HeaderActions } from "@/components/commerce/HeaderActions";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contact";
import type { Category } from "@/lib/types";

const navLinkClass =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function Header({ categories }: { categories: Category[] }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      {/* Promo bar */}
      <div className="bg-ink text-white">
        <div className="container-page flex h-9 items-center justify-center gap-3 text-[0.72rem] sm:justify-between">
          <p className="font-display font-bold uppercase tracking-[0.16em]">{tc("slogan")}</p>
          <p className="hidden text-mist sm:block">{tc("promo")}</p>
        </div>
      </div>

      {/* Row 1 — brand, search, utilities */}
      <div className="container-page flex h-16 items-center gap-4 lg:h-[4.5rem] lg:gap-8">
        <Logo />

        <SearchBar className="hidden flex-1 md:block md:max-w-xl lg:max-w-2xl" />

        <div className="ms-auto flex items-center gap-1 sm:gap-1.5">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          <HeaderActions />
          <MobileMenu categories={categories} />
        </div>
      </div>

      {/* Row 2 — catalogue navigation (desktop) */}
      <div className="hidden border-t border-border lg:block">
        <nav className="container-page flex h-11 items-center gap-7">
          <MegaMenu categories={categories} />
          <Link href="/products" className={navLinkClass}>
            {t("shop")}
          </Link>
          <Link href="/products?badge=bestseller" className={navLinkClass}>
            {t("bestSellers")}
          </Link>
          <Link href="/products?sort=newest" className={navLinkClass}>
            {t("newArrivals")}
          </Link>
          <Link href="/about" className={navLinkClass}>
            {t("about")}
          </Link>
          <Link href="/faq" className={navLinkClass}>
            {t("faq")}
          </Link>
          <Link href="/track-order" className={navLinkClass}>
            {t("trackOrder")}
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
        <SearchBar />
      </div>
    </header>
  );
}
