import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ContactForm } from "@/components/content/ContactForm";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import { alternatesFor } from "@/lib/seo";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  digitsOnlyPhone,
} from "@/lib/contact";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: t("title"),
    description: t("intro"),
    alternates: alternatesFor(locale, "/contact"),
  };
}

export default async function ContactPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tn] = await Promise.all([getTranslations("contact"), getTranslations("nav")]);

  const details = [
    { icon: Mail, label: t("email"), value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: Phone, label: t("phone"), value: CONTACT_PHONE_DISPLAY, href: `tel:${CONTACT_PHONE}`, ltr: true },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: CONTACT_PHONE_DISPLAY,
      href: `https://wa.me/${digitsOnlyPhone(WHATSAPP_NUMBER)}`,
      ltr: true,
      external: true,
    },
    { icon: Clock, label: t("hours"), value: t("hoursValue") },
    { icon: MapPin, label: t("address"), value: t("addressValue") },
  ];

  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ href: "/", label: tn("home") }, { label: t("title") }]} />

      <header className="mt-8 max-w-2xl">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 className="mt-3 text-4xl sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t("intro")}</p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div className="rounded-panel border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-xl">{t("detailsTitle")}</h2>
          <ul className="mt-6 space-y-5">
            {details.map((item) => (
              <li key={item.label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-background text-foreground">
                  <item.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      dir={item.ltr ? "ltr" : undefined}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer noopener" : undefined}
                      className="mt-0.5 block break-all font-medium text-foreground hover:underline rtl:text-right"
                    >
                      <span className={item.ltr ? "price" : undefined}>{item.value}</span>
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium text-foreground">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
