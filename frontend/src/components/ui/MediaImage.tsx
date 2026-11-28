import Image from "next/image";
import { Camera, Gamepad2, Headphones, Laptop, Smartphone, Watch } from "lucide-react";
import { categoryIcon } from "@/lib/catalog-meta";
import { cn } from "@/lib/utils";

/**
 * Renders a remote API image with `next/image` when a URL is present, and a
 * clean monochrome placeholder (device glyph on a dotted zinc field) otherwise.
 * Always fills its nearest positioned ancestor — wrap it in a `relative` box
 * that sets the aspect ratio and `overflow-hidden`.
 */

const FALLBACK_ICONS = [Laptop, Smartphone, Headphones, Watch, Camera, Gamepad2] as const;

function seededIndex(seed: string, mod: number): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % mod;
}

type MediaImageProps = {
  src?: string | null;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Seeds the placeholder glyph so cards in a row look varied but stable. */
  seed?: string;
  /** Category slug/name used to pick a matching placeholder glyph. */
  hint?: string | null;
  /** `contain` for product shots on a neutral field, `cover` for banners. */
  fit?: "contain" | "cover";
};

export function MediaImage({
  src,
  alt,
  sizes = "100vw",
  priority,
  className,
  seed,
  hint,
  fit = "cover",
}: MediaImageProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(fit === "contain" ? "object-contain p-[8%]" : "object-cover", className)}
      />
    );
  }

  const key = seed || alt;
  const hinted = hint ? categoryIcon(hint) : null;
  const Glyph =
    hinted && hinted.displayName !== "LayoutGrid"
      ? hinted
      : FALLBACK_ICONS[seededIndex(key, FALLBACK_ICONS.length)];

  return (
    <div
      aria-hidden
      className={cn(
        "relative grid h-full w-full place-items-center overflow-hidden bg-card",
        className,
      )}
    >
      <div className="bg-grid-dots absolute inset-0 opacity-60" />
      <div className="absolute inset-x-[18%] bottom-[14%] h-[10%] rounded-[50%] bg-foreground/10 blur-xl" />
      <Glyph className="relative h-[34%] w-[34%] text-foreground/25" strokeWidth={1.1} />
    </div>
  );
}
