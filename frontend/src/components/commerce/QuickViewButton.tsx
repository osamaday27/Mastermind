"use client";

import { Eye } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ProductSnapshot } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useCommerceUI } from "./CommerceUI";

export function QuickViewButton({ product, className }: { product: ProductSnapshot; className?: string }) {
  const t = useTranslations("commerce");
  const { openQuickView } = useCommerceUI();
  return (
    <button
      type="button"
      onClick={() => openQuickView(product)}
      className={cn(
        "relative z-10 inline-flex h-8 items-center gap-1.5 rounded-pill border border-border bg-background px-3 text-xs font-medium text-foreground hover:border-foreground",
        className,
      )}
    >
      <Eye className="h-3.5 w-3.5" aria-hidden />
      {t("quickView")}
    </button>
  );
}
