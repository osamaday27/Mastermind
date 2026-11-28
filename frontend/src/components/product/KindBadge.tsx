import { useTranslations } from "next-intl";
import { Cpu, Download } from "lucide-react";
import type { ProductKind } from "@/lib/catalog-meta";
import { cn } from "@/lib/utils";

/** Metallic badge marking a product as a digital good or a physical device. */
export function KindBadge({ kind, className }: { kind: ProductKind; className?: string }) {
  const t = useTranslations("product.kind");
  const Icon = kind === "digital" ? Download : Cpu;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill border border-badge-border bg-badge px-2 py-0.5 text-[0.68rem] font-medium text-badge-foreground",
        className,
      )}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {t(kind)}
    </span>
  );
}
