import { productKind } from "./catalog-meta";
import type { ProductSnapshot } from "./store";
import type { ProductCard } from "./types";

/** A serialisable copy of a product card for the cart / wishlist / quick view. */
export function toSnapshot(product: ProductCard): ProductSnapshot {
  return {
    slug: product.slug,
    name: product.name,
    image: product.image?.thumb ?? product.image?.original ?? null,
    price: product.price,
    compareAt: product.compare_at_price,
    currency: product.currency,
    egpPrice: product.egp_price,
    category: product.primary_category?.name ?? null,
    kind: productKind(product),
    rating: product.rating ?? null,
    reviewsCount: product.reviews_count ?? 0,
    shortDescription: product.short_description,
  };
}
