"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { categoryIcon } from "@/lib/catalog-meta";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";

const triggerClass =
  "inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground";

/** Desktop "Categories" dropdown built from the category tree. Opens on hover/focus. */
export function MegaMenu({ categories }: { categories: Category[] }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Without categories (e.g. API down) fall back to a plain link.
  if (categories.length === 0) {
    return (
      <Link href="/products" className={triggerClass}>
        <LayoutGrid className="h-4 w-4" aria-hidden />
        {t("categories")}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={triggerClass}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden />
        {t("categories")}
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open && (
        <div
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{ animation: "pop-in 160ms ease-out" }}
          className="absolute start-0 top-full z-50 pt-3"
        >
          <div className="w-[min(52rem,90vw)] rounded-panel border border-border bg-background p-6 shadow-[var(--shadow-pop)]">
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-3">
              {categories.map((category) => {
                const Icon = categoryIcon(category.slug);
                return (
                  <div key={category.id}>
                    <Link
                      href={`/categories/${category.slug}`}
                      onClick={() => setOpen(false)}
                      className="group inline-flex items-center gap-2.5 font-medium text-foreground"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-card transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      {category.name}
                    </Link>
                    {category.children && category.children.length > 0 && (
                      <ul className="mt-2.5 space-y-2 ps-[2.625rem]">
                        {category.children.map((child) => (
                          <li key={child.id}>
                            <Link
                              href={`/categories/${child.slug}`}
                              onClick={() => setOpen(false)}
                              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
