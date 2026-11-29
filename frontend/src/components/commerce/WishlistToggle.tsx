"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { toggleWishlist, useStore, type ProductSnapshot } from "@/lib/store";
import { cn } from "@/lib/utils";

export function WishlistToggle({
  product,
  size = "md",
  className,
}: {
  product: ProductSnapshot;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const t = useTranslations("commerce");
  const saved = useStore((s) => s.wishlist.some((p) => p.slug === product.slug));
  const box = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product)}
      aria-pressed={saved}
      aria-label={saved ? t("removeFromWishlist") : t("addToWishlist")}
      title={saved ? t("removeFromWishlist") : t("addToWishlist")}
      className={cn(
        "relative z-10 grid shrink-0 place-items-center rounded-pill border bg-background text-foreground transition-colors hover:border-foreground",
        saved ? "border-gold" : "border-border",
        box,
        className,
      )}
    >
      <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} aria-hidden />
    </button>
  );
}
