"use client";

import { ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { cartCount, useStore } from "@/lib/store";
import { useCommerceUI } from "./CommerceUI";
import { CartLines, CartSummary } from "./CartLines";
import { Overlay } from "./Overlay";

export function CartDrawer() {
  const t = useTranslations("commerce");
  const { cartOpen, closeCart } = useCommerceUI();
  const cart = useStore((s) => s.cart);

  return (
    <Overlay open={cartOpen} onClose={closeCart} label={t("cart")} closeLabel={t("close")} placement="drawer">
      <div className="border-b border-border px-6 py-5">
        <h2 className="text-lg">
          {t("cart")} <span className="price text-muted-foreground">({cartCount(cart)})</span>
        </h2>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" strokeWidth={1.2} aria-hidden />
          <p className="mt-4 font-display text-lg font-bold">{t("emptyCart")}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("emptyCartBody")}</p>
          <Link href="/products" onClick={closeCart} className={buttonClasses({ className: "mt-6" })}>
            {t("startShopping")}
          </Link>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-6">
            <CartLines items={cart} onNavigate={closeCart} compact />
          </div>
          <div className="space-y-4 border-t border-border px-6 py-5">
            <CartSummary items={cart} />
            <div className="grid grid-cols-2 gap-2">
              <Link href="/cart" onClick={closeCart} className={buttonClasses({ variant: "secondary" })}>
                {t("viewCart")}
              </Link>
              <Link href="/checkout" onClick={closeCart} className={buttonClasses()}>
                {t("checkout")}
              </Link>
            </div>
          </div>
        </>
      )}
    </Overlay>
  );
}
