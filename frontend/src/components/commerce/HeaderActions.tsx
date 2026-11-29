"use client";

import { Heart, ShoppingBag, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cartCount, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useCommerceUI } from "./CommerceUI";

const iconBtn =
  "relative grid h-10 w-10 place-items-center rounded-pill text-foreground transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-ring";

function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="price absolute -end-0.5 -top-0.5 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-pill bg-primary px-1 text-[0.62rem] font-semibold text-primary-foreground">
      {count > 99 ? "99+" : count}
    </span>
  );
}

/** Account, wishlist and cart controls for the header. */
export function HeaderActions({ className }: { className?: string }) {
  const t = useTranslations("commerce");
  const { openCart } = useCommerceUI();
  const cart = useStore((s) => s.cart);
  const wishlistCount = useStore((s) => s.wishlist.length);
  const signedIn = useStore((s) => s.profile != null);
  const count = cartCount(cart);

  return (
    <div className={cn("flex items-center", className)}>
      <Link href={signedIn ? "/account" : "/login"} aria-label={t("account")} title={t("account")} className={cn(iconBtn, "hidden sm:grid")}>
        <User className="h-[1.15rem] w-[1.15rem]" aria-hidden />
      </Link>
      <Link href="/wishlist" aria-label={t("wishlist")} title={t("wishlist")} className={iconBtn}>
        <Heart className="h-[1.15rem] w-[1.15rem]" aria-hidden />
        <CountBadge count={wishlistCount} />
      </Link>
      <button type="button" onClick={openCart} aria-label={t("openCart", { count })} title={t("cart")} className={iconBtn}>
        <ShoppingBag className="h-[1.15rem] w-[1.15rem]" aria-hidden />
        <CountBadge count={count} />
      </button>
    </div>
  );
}
