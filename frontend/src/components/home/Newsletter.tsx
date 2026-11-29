import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/contact";

/**
 * Newsletter sign-up. There is no mailing-list service yet, so the form hands
 * the address to the shopper's mail client addressed to the store inbox.
 */
export function Newsletter() {
  const t = useTranslations("footer.newsletter");
  return (
    <section className="container-page py-12 sm:py-16">
      <div className="grid items-center gap-8 rounded-panel border border-border bg-surface p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
        <div>
          <span className="eyebrow">
            <Mail className="h-3.5 w-3.5" aria-hidden />
            {t("eyebrow")}
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl">{t("title")}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{t("subtitle")}</p>
        </div>
        <form
          action={`mailto:${CONTACT_EMAIL}?subject=Newsletter`}
          method="post"
          encType="text/plain"
          className="flex w-full flex-col gap-2 sm:flex-row"
          aria-label={t("title")}
        >
          <input
            type="email"
            name="subscribe"
            required
            placeholder={t("placeholder")}
            aria-label={t("placeholder")}
            className="h-12 w-full rounded-pill border border-border bg-background px-5 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
          />
          <button
            type="submit"
            className="h-12 shrink-0 rounded-pill bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {t("cta")}
          </button>
        </form>
      </div>
    </section>
  );
}
