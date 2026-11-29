"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { categoryIcon } from "@/lib/catalog-meta";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Category } from "@/lib/types";

const primaryLinks = [
  { key: "home", href: "/" },
  { key: "shop", href: "/products" },
  { key: "bestSellers", href: "/products?badge=bestseller" },
  { key: "newArrivals", href: "/products?sort=newest" },
  { key: "wishlist", href: "/wishlist" },
  { key: "account", href: "/account" },
  { key: "trackOrder", href: "/track-order" },
  { key: "about", href: "/about" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
] as const;

/** Hamburger + full-height drawer for small screens, fed by the category tree. */
export function MobileMenu({ categories }: { categories: Category[] }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={t("menu")}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="grid h-10 w-10 place-items-center rounded-pill text-foreground transition-colors hover:bg-card"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 top-0 z-40 bg-ink/50"
            onClick={close}
            aria-hidden
          />
          <nav
            aria-label={t("menu")}
            style={{ animation: "pop-in 180ms ease-out" }}
            className="fixed inset-x-3 top-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-panel border border-border bg-background shadow-[var(--shadow-pop)]"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <LanguageSwitcher />
              <button
                type="button"
                aria-label={t("close")}
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-pill hover:bg-card"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-5">
              <ul className="space-y-1">
                {primaryLinks.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className="block rounded-xl px-3 py-2.5 text-[0.95rem] font-medium text-foreground hover:bg-card"
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>

              {categories.length > 0 && (
                <div className="border-t border-border pt-5">
                  <p className="eyebrow px-3">{t("categories")}</p>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {categories.map((category) => {
                      const Icon = categoryIcon(category.slug);
                      return (
                        <li key={category.id}>
                          <Link
                            href={`/categories/${category.slug}`}
                            onClick={close}
                            className="flex items-center gap-2.5 rounded-xl bg-card px-3 py-3 text-sm font-medium text-foreground"
                          >
                            <Icon className="h-4 w-4 shrink-0" aria-hidden />
                            <span className="truncate">{category.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
