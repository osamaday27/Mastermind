"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { ProductSnapshot } from "@/lib/store";
import { CartDrawer } from "./CartDrawer";
import { QuickView } from "./QuickView";

type CommerceUI = {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  quickView: ProductSnapshot | null;
  openQuickView: (product: ProductSnapshot) => void;
  closeQuickView: () => void;
};

const Context = createContext<CommerceUI | null>(null);

/** Hosts the global cart drawer and quick-view modal. */
export function CommerceProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductSnapshot | null>(null);

  const openCart = useCallback(() => {
    setQuickView(null);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openQuickView = useCallback((product: ProductSnapshot) => setQuickView(product), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const value = useMemo(
    () => ({ cartOpen, openCart, closeCart, quickView, openQuickView, closeQuickView }),
    [cartOpen, openCart, closeCart, quickView, openQuickView, closeQuickView],
  );

  return (
    <Context.Provider value={value}>
      {children}
      <CartDrawer />
      <QuickView />
    </Context.Provider>
  );
}

export function useCommerceUI(): CommerceUI {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useCommerceUI must be used inside <CommerceProvider>");
  return ctx;
}
