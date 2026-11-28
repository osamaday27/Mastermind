"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isRtl } from "@/i18n/routing";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";
import type { ProductCard as ProductCardType } from "@/lib/types";

type ProductRailProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  products: ProductCardType[];
  viewAllHref?: string;
};

/** Horizontally scrollable product carousel with a heading and nav arrows. */
export function ProductRail({
  eyebrow,
  title,
  subtitle,
  products,
  viewAllHref,
}: ProductRailProps) {
  const locale = useLocale();
  const tc = useTranslations("common");
  const t = useTranslations("home.slider");

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    direction: isRtl(locale) ? "rtl" : "ltr",
    containScroll: "trimSnaps",
    dragFree: true,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    update();
    emblaApi.on("select", update).on("reInit", update);
    return () => {
      emblaApi.off("select", update).off("reInit", update);
    };
  }, [emblaApi]);

  if (products.length === 0) return null;

  const showArrows = canPrev || canNext;

  return (
    <section className="container-page py-12 sm:py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="mt-2 text-2xl sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-2 max-w-md text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="hidden h-9 items-center gap-1 rounded-pill bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover sm:inline-flex"
            >
              {tc("viewAll")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          )}
          {showArrows && (
            <div className="hidden items-center gap-2 sm:flex">
              <RailButton
                onClick={() => emblaApi?.scrollPrev()}
                disabled={!canPrev}
                label={t("prev")}
                icon={<ChevronLeft className="h-4 w-4 rtl:rotate-180" />}
              />
              <RailButton
                onClick={() => emblaApi?.scrollNext()}
                disabled={!canNext}
                label={t("next")}
                icon={<ChevronRight className="h-4 w-4 rtl:rotate-180" />}
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-7 overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-0 flex-[0_0_70%] sm:flex-[0_0_42%] md:flex-[0_0_31%] lg:flex-[0_0_calc(25%-0.75rem)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RailButton({
  onClick,
  disabled,
  label,
  icon,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-colors",
        "hover:border-foreground hover:bg-card",
        "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:bg-transparent",
      )}
    >
      {icon}
    </button>
  );
}
