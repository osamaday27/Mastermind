"use client";

import { ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { addToCart, type ProductSnapshot } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useCommerceUI } from "./CommerceUI";

/** Adds a product (optionally a specific variant) to the cart and opens the drawer. */
export function AddToCartButton({
  product,
  variant,
  qty = 1,
  size = "md",
  iconOnly,
  className,
}: {
  product: ProductSnapshot;
  variant?: { id: number; name: string; price: number | null; egpPrice: number | null };
  qty?: number;
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  className?: string;
}) {
  const t = useTranslations("commerce");
  const { openCart } = useCommerceUI();
  const disabled = (variant?.price ?? product.price) == null;

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={iconOnly ? t("addNamed", { name: product.name }) : undefined}
      onClick={() => {
        addToCart(
          {
            ...product,
            price: variant?.price ?? product.price,
            egpPrice: variant?.egpPrice ?? product.egpPrice,
            variantId: variant?.id,
            variantName: variant?.name,
          },
          qty,
        );
        openCart();
      }}
      className={cn(
        buttonClasses({ size: iconOnly ? "icon" : size }),
        "relative z-10",
        className,
      )}
    >
      <ShoppingCart className="h-4 w-4" aria-hidden />
      {!iconOnly && t("addToCart")}
    </button>
  );
}
