"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/content/PageHeader";
import { EmptyState } from "@/components/content/EmptyState";
import { ProductGridSkeleton } from "@/components/catalog/CatalogSkeletons";
import { SavedProductCard } from "@/components/commerce/SavedProductCard";
import { useHydrated, useStore } from "@/lib/store";

export function WishlistView() {
  const t = useTranslations("wishlist");
  const tn = useTranslations("nav");
  const hydrated = useHydrated();
  const wishlist = useStore((s) => s.wishlist);

  return (
    <div className="container-page py-10 sm:py-14">
      <PageHeader
        crumbs={[{ href: "/", label: tn("home") }, { label: t("title") }]}
        title={t("title")}
        lead={t("lead")}
      />
      <div className="mt-10">
        {!hydrated ? (
          <ProductGridSkeleton count={4} />
        ) : wishlist.length === 0 ? (
          <EmptyState icon={Heart} title={t("emptyTitle")} body={t("emptyBody")}>
            <Link href="/products" className={buttonClasses()}>
              {t("browse")}
            </Link>
          </EmptyState>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {wishlist.map((product) => (
              <SavedProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
