/**
 * Presentation metadata the API does not carry yet: an icon per category and
 * whether a product is a digital good (licence, subscription, course …) or a
 * physical electronic device. Both are inferred from slugs until the backend
 * exposes explicit fields (`product_type` is honoured when present).
 */
import {
  AppWindow,
  Camera,
  Cpu,
  Gamepad2,
  Gift,
  GraduationCap,
  Headphones,
  House,
  KeyRound,
  Keyboard,
  Laptop,
  LayoutGrid,
  Monitor,
  Plug,
  Smartphone,
  Tablet,
  Tv,
  Watch,
  type LucideIcon,
} from "lucide-react";
import type { ProductCard } from "./types";

const ICON_RULES: [RegExp, LucideIcon][] = [
  [/laptop|notebook|macbook|computer|pc/, Laptop],
  [/phone|mobile|iphone|galaxy/, Smartphone],
  [/tablet|ipad/, Tablet],
  [/audio|headphone|earbud|speaker|sound/, Headphones],
  [/watch|wearable/, Watch],
  [/gaming|game|console|playstation|xbox/, Gamepad2],
  [/camera|photo|drone/, Camera],
  [/tv|television|display|monitor|screen/, Tv],
  [/smart-?home|home/, House],
  [/accessor|charger|cable|power/, Plug],
  [/keyboard|mouse|peripheral/, Keyboard],
  [/component|cpu|gpu|storage|ssd|ram/, Cpu],
  [/software|app|program/, AppWindow],
  [/licen[cs]e|key|activation|subscription/, KeyRound],
  [/gift|card|voucher/, Gift],
  [/course|learn|academy|ebook|book|template/, GraduationCap],
  [/desktop|workstation/, Monitor],
];

/** The icon matching a category slug/name, or `null` when nothing matches. */
export function matchCategoryIcon(slugOrName: string | undefined | null): LucideIcon | null {
  const key = (slugOrName ?? "").toLowerCase();
  return ICON_RULES.find(([pattern]) => pattern.test(key))?.[1] ?? null;
}

/** The icon for a category, falling back to a neutral grid glyph. */
export function categoryIcon(slugOrName: string | undefined | null): LucideIcon {
  return matchCategoryIcon(slugOrName) ?? LayoutGrid;
}

const DIGITAL_PATTERN =
  /digital|software|licen[cs]e|key|subscription|gift-?card|voucher|course|ebook|template|download|app|game-?code|account/;

export type ProductKind = "digital" | "electronic";

export function productKind(
  product: Pick<ProductCard, "slug" | "primary_category"> & { product_type?: string | null },
): ProductKind {
  if (product.product_type === "digital") return "digital";
  if (product.product_type === "physical" || product.product_type === "electronic") {
    return "electronic";
  }
  const haystack = `${product.primary_category?.slug ?? ""} ${product.slug}`.toLowerCase();
  return DIGITAL_PATTERN.test(haystack) ? "digital" : "electronic";
}
