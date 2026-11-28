"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isRtl } from "@/i18n/routing";
import { buttonClasses } from "@/components/ui/Button";
import {
  DigitalArt,
  HeadphonesArt,
  LaptopArt,
  PhoneArt,
  WatchArt,
} from "@/components/decor/DeviceArt";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6500;

/** Brand-owned hero campaigns; copy lives in messages under `home.hero.<key>`. */
const SLIDES = [
  { key: "laptops", href: "/products?q=laptop", art: "laptop" },
  { key: "digital", href: "/products?q=digital", art: "digital" },
  { key: "audio", href: "/products?q=audio", art: "audio" },
] as const;

type Slide = (typeof SLIDES)[number];

function SlideArt({ art, badge }: { art: Slide["art"]; badge: string }) {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[34rem]">
      <div className="absolute inset-[12%] rounded-full bg-background/70 blur-3xl" />
      {art === "laptop" && (
        <LaptopArt className="animate-float-y absolute inset-x-0 bottom-[6%] w-full" />
      )}
      {art === "digital" && (
        <>
          <DigitalArt className="animate-float-y absolute start-[4%] top-[14%] w-[74%]" />
          <PhoneArt className="absolute bottom-[2%] end-[6%] h-[70%] w-auto [animation-delay:1s]" />
        </>
      )}
      {art === "audio" && (
        <>
          <HeadphonesArt className="animate-float-y absolute start-[2%] top-[8%] w-[62%]" />
          <WatchArt className="absolute bottom-0 end-[8%] h-[78%] w-auto" />
        </>
      )}
      <span className="price absolute end-[4%] top-[2%] grid h-20 w-20 place-items-center rounded-full bg-primary text-xl font-semibold text-primary-foreground shadow-[var(--shadow-card)] sm:h-24 sm:w-24 sm:text-2xl">
        {badge}
      </span>
    </div>
  );
}

export function HeroSlider() {
  const locale = useLocale();
  const t = useTranslations("home");
  const reduceMotion = useReducedMotion();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: isRtl(locale) ? "rtl" : "ltr",
  });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || paused || reduceMotion) return;
    const id = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [emblaApi, paused, reduceMotion]);

  // Pause autoplay when the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const arrowClass =
    "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-background md:grid";

  return (
    <section className="container-page pt-5 sm:pt-6">
      <div
        aria-roledescription="carousel"
        aria-label={t("hero.label")}
        className="relative overflow-hidden rounded-panel border border-border bg-sheen"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="bg-grid-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {SLIDES.map((slide, index) => {
              const active = index === selected;
              const shown = active || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 };
              return (
                <div
                  key={slide.key}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${SLIDES.length}`}
                  className="min-w-0 flex-[0_0_100%]"
                >
                  <div className="grid min-h-[30rem] items-center gap-6 px-6 pb-14 pt-10 sm:px-10 md:grid-cols-[1.05fr_1fr] md:px-16 lg:min-h-[34rem] lg:px-20">
                    <motion.div
                      initial={false}
                      animate={shown}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="relative max-w-xl"
                    >
                      <span className="eyebrow">
                        <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        {t(`hero.${slide.key}.eyebrow`)}
                      </span>
                      {index === 0 ? (
                        <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
                          {t(`hero.${slide.key}.title`)}
                        </h1>
                      ) : (
                        <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
                          {t(`hero.${slide.key}.title`)}
                        </h2>
                      )}
                      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {t(`hero.${slide.key}.subtitle`)}
                      </p>
                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                          href={slide.href}
                          tabIndex={active ? undefined : -1}
                          className={buttonClasses({ size: "lg" })}
                        >
                          {t(`hero.${slide.key}.cta`)}
                          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                        </Link>
                        <Link
                          href="/products"
                          tabIndex={active ? undefined : -1}
                          className={buttonClasses({ size: "lg", variant: "secondary" })}
                        >
                          {t("hero.secondary")}
                        </Link>
                      </div>
                    </motion.div>

                    <SlideArt art={slide.art} badge={t(`hero.${slide.key}.badge`)} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button type="button" onClick={scrollPrev} aria-label={t("slider.prev")} className={cn(arrowClass, "start-4")}>
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <button type="button" onClick={scrollNext} aria-label={t("slider.next")} className={cn(arrowClass, "end-4")}>
          <ChevronRight className="h-5 w-5 rtl:rotate-180" />
        </button>

        <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-1.5">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.key}
              type="button"
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={t("slider.goTo", { n: index + 1 })}
              aria-current={index === selected ? "true" : undefined}
              className={cn(
                "h-1.5 rounded-pill transition-all duration-300",
                index === selected
                  ? "w-6 bg-foreground"
                  : "w-1.5 bg-foreground/25 hover:bg-foreground/50",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
