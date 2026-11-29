import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";

/** Allow crawling of the storefront; keep internal and per-shopper pages out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Internal style guide and private, per-device shopper pages.
      disallow: locales.flatMap((locale) =>
        ["design-system", "cart", "checkout", "account", "login", "wishlist", "search"].map(
          (path) => `/${locale}/${path}`,
        ),
      ),
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
