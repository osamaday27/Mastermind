import { useTranslations } from "next-intl";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { WhatsAppIcon } from "./WhatsAppButton";
import { Logo } from "./Logo";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  digitsOnlyPhone,
} from "@/lib/contact";

const shopLinks = [
  { key: "shop", href: "/products" },
  { key: "bestSellers", href: "/products?badge=bestseller" },
  { key: "newArrivals", href: "/products?sort=newest" },
  { key: "wishlist", href: "/wishlist" },
  { key: "account", href: "/account" },
] as const;

const helpLinks = [
  { key: "about", href: "/about" },
  { key: "faq", href: "/faq" },
  { key: "trackOrder", href: "/track-order" },
  { key: "contact", href: "/contact" },
] as const;

const legalLinks = [
  { key: "refund", href: "/refund-policy" },
  { key: "privacy", href: "/privacy-policy" },
  { key: "terms", href: "/terms-of-service" },
] as const;

const linkClass = "text-mist transition-colors hover:text-white";

/**
 * Site footer. Always rendered on ink (#0B0B0B) in both themes — the one
 * deliberately dark block that anchors the monochrome layout.
 */
export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tc = useTranslations("common");
  const year = String(new Date().getFullYear());

  const socials = [
    {
      label: "WhatsApp",
      href: `https://wa.me/${digitsOnlyPhone(WHATSAPP_NUMBER)}`,
      icon: WhatsAppIcon,
    },
    { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
    { label: "Phone", href: `tel:${CONTACT_PHONE}`, icon: Phone },
  ];

  return (
    <footer id="contact" className="mt-12 bg-ink text-mist dark:border-t dark:border-border">
      {/* Columns */}
      <div className="container-page grid gap-10 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Logo variant="white" />
          <p className="mt-5 font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
            {tc("slogan")}
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">{t("tagline")}</p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                aria-label={label}
                title={label}
                className="group grid h-10 w-10 place-items-center border border-ink-3 text-white transition-colors hover:bg-white hover:text-ink"
              >
                {Icon === WhatsAppIcon ? (
                  <WhatsAppIcon className="h-4 w-4" glyphClassName="fill-ink group-hover:fill-white" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{t("shop")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {shopLinks.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={linkClass}>
                  {tn(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{t("help")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {helpLinks.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={linkClass}>
                  {tn(link.key)}
                </Link>
              </li>
            ))}
            {legalLinks.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={linkClass}>
                  {t(`legal.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{t("contact")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} inline-flex items-center gap-2`}>
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT_PHONE}`} dir="ltr" className={`${linkClass} price inline-flex items-center gap-2`}>
                <Phone className="h-4 w-4 shrink-0" aria-hidden />
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden />
              {t("address")}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-3">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-steel sm:flex-row">
          <p>{t("rights", { year })}</p>
          <p>{t("payments")}</p>
        </div>
      </div>
    </footer>
  );
}
