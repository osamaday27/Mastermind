"use client";

/**
 * Client-side commerce store: cart, wishlist, the shopper's saved details and
 * the orders placed from this device. Persisted to localStorage and exposed
 * through `useSyncExternalStore`, so server HTML always renders the empty
 * state and the saved state appears right after hydration (no mismatch).
 *
 * There is no customer-account or order API yet: checkout hands the order to
 * the team over WhatsApp, and the copy here is kept on-device for tracking.
 */
import { useSyncExternalStore } from "react";
import type { ProductKind } from "./catalog-meta";

export type ProductSnapshot = {
  slug: string;
  name: string;
  image: string | null;
  price: number | null;
  compareAt: number | null;
  currency: string;
  egpPrice: number | null;
  category: string | null;
  kind: ProductKind;
  rating?: number | null;
  reviewsCount?: number;
  shortDescription?: string | null;
};

export type CartItem = ProductSnapshot & {
  /** slug + variant — one line per purchasable option. */
  key: string;
  variantId?: number;
  variantName?: string;
  qty: number;
};

export type Profile = {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
};

export type OrderStatus = "received" | "confirmed" | "shipped" | "delivered";

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  customer: Profile & { notes: string };
  payment: string;
  subtotal: number;
  currency: string;
  status: OrderStatus;
};

type State = {
  cart: CartItem[];
  wishlist: ProductSnapshot[];
  profile: Profile | null;
  orders: Order[];
};

const STORAGE_KEY = "mm-store-v1";
const EMPTY: State = { cart: [], wishlist: [], profile: null, orders: [] };

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<State>) };
  } catch {
    state = EMPTY;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function setState(update: (prev: State) => State) {
  load();
  state = update(state);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full / disabled — keep working in memory for this visit.
  }
  emit();
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  // Keep several open tabs in sync.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    loaded = false;
    load();
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;

/** Subscribe to (a slice of) the store. Selectors must return stable values. */
export function useStore<T>(selector: (s: State) => T): T {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return selector(snapshot);
}

/** True once the client has read localStorage (avoids empty-state flashes). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

// ---- Cart -----------------------------------------------------------------

export function cartKey(slug: string, variantId?: number) {
  return variantId ? `${slug}#${variantId}` : slug;
}

export function addToCart(item: Omit<CartItem, "key" | "qty">, qty = 1) {
  const key = cartKey(item.slug, item.variantId);
  setState((s) => {
    const existing = s.cart.find((line) => line.key === key);
    const cart = existing
      ? s.cart.map((line) => (line.key === key ? { ...line, qty: Math.min(line.qty + qty, 99) } : line))
      : [...s.cart, { ...item, key, qty }];
    return { ...s, cart };
  });
}

export function setQty(key: string, qty: number) {
  setState((s) => ({
    ...s,
    cart:
      qty <= 0
        ? s.cart.filter((line) => line.key !== key)
        : s.cart.map((line) => (line.key === key ? { ...line, qty: Math.min(qty, 99) } : line)),
  }));
}

export function removeFromCart(key: string) {
  setQty(key, 0);
}

export function clearCart() {
  setState((s) => ({ ...s, cart: [] }));
}

export function cartCount(cart: CartItem[]) {
  return cart.reduce((sum, line) => sum + line.qty, 0);
}

export function cartTotals(cart: CartItem[]) {
  const currency = cart[0]?.currency ?? "USD";
  const subtotal = cart.reduce((sum, line) => sum + (line.price ?? 0) * line.qty, 0);
  const egp = cart.every((line) => line.egpPrice != null)
    ? cart.reduce((sum, line) => sum + (line.egpPrice ?? 0) * line.qty, 0)
    : null;
  const onlyDigital = cart.length > 0 && cart.every((line) => line.kind === "digital");
  return { currency, subtotal, egp, onlyDigital };
}

// ---- Wishlist -------------------------------------------------------------

export function toggleWishlist(product: ProductSnapshot) {
  setState((s) => ({
    ...s,
    wishlist: s.wishlist.some((p) => p.slug === product.slug)
      ? s.wishlist.filter((p) => p.slug !== product.slug)
      : [product, ...s.wishlist],
  }));
}

export function removeFromWishlist(slug: string) {
  setState((s) => ({ ...s, wishlist: s.wishlist.filter((p) => p.slug !== slug) }));
}

// ---- Profile & orders -----------------------------------------------------

export function saveProfile(profile: Profile) {
  setState((s) => ({ ...s, profile }));
}

export function signOut() {
  setState((s) => ({ ...s, profile: null }));
}

function newOrderId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return `MM-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export function placeOrder(order: Omit<Order, "id" | "createdAt" | "status">): Order {
  const placed: Order = { ...order, id: newOrderId(), createdAt: new Date().toISOString(), status: "received" };
  setState((s) => ({ ...s, orders: [placed, ...s.orders], cart: [] }));
  return placed;
}

export function findOrder(id: string, phone: string): Order | null {
  load();
  const digits = (value: string) => value.replace(/\D/g, "");
  return (
    state.orders.find(
      (order) =>
        order.id.toUpperCase() === id.trim().toUpperCase() &&
        (!phone || digits(order.customer.phone).endsWith(digits(phone).slice(-8))),
    ) ?? null
  );
}
