import { ArrowUpLeft, Mail } from "lucide-react";

import { FaqList } from "@/components/sections/faq";
import { ContactForm } from "@/components/site/contact-form";
import { WhatsAppIcon } from "@/components/site/icons";
import { FaqJsonLd } from "@/components/site/json-ld";
import { Reveal } from "@/components/site/reveal";
import { PageHero, SectionHeading } from "@/components/site/section-heading";
import { Toaster } from "@/components/ui/sonner";
import { getContent } from "@/content";
import { dirOf, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function supportMetadata(locale: Locale) {
  const { ui } = getContent(locale);
  return pageMetadata({
    locale,
    title: ui.supportPage.metaTitle,
    description: ui.supportPage.metaDescription,
    path: "/support/",
  });
}

// Points to the reading direction's "outward" corner.
const outArrow =
  "size-5 text-muted-foreground transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export function SupportPage({ locale }: { locale: Locale }) {
  const { faqs, site, ui } = getContent(locale);
  const t = ui.supportPage;

  return (
    <>
      <FaqJsonLd locale={locale} />
      <Toaster position="top-center" dir={dirOf(locale)} />
      <PageHero tag={t.tag} title={t.title} lead={t.lead} />

      <div className="container-page py-14 md:py-20">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-start gap-4 rounded-xl border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon className="size-6" />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2 text-xl font-bold">
                  {ui.whatsapp}
                  <ArrowUpLeft className={outArrow} aria-hidden />
                </span>
                <span className="mt-1 block text-muted-foreground">{t.whatsappBody}</span>
                <span className="ltr-iso mt-3 block text-start font-medium text-primary">{site.whatsapp.display}</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={0.06}>
            <a
              href={site.email.href}
              className="group flex h-full items-start gap-4 rounded-xl border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Mail className="size-6" strokeWidth={1.75} />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2 text-xl font-bold">
                  {ui.email}
                  <ArrowUpLeft className={outArrow} aria-hidden />
                </span>
                <span className="mt-1 block text-muted-foreground">{t.emailBody}</span>
                <span className="ltr-iso mt-3 block text-start font-medium text-primary">{site.email.address}</span>
              </span>
            </a>
          </Reveal>
        </div>

        <section aria-labelledby="form-title" className="mt-16 grid gap-10 md:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading id="form-title" title={t.formTitle} />
            <div className="mt-8 rounded-xl bg-muted p-6">
              <h3 className="text-lg font-bold">{t.beforeTitle}</h3>
              <ol className="mt-4 space-y-3">
                {t.before.map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="ltr-iso grid size-7 shrink-0 place-items-center rounded-full bg-card text-sm font-bold text-primary">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <ContactForm locale={locale} />
        </section>

        <section id="faq" aria-labelledby="faq-all-title" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading id="faq-all-title" title={t.faqTitle} />
          <div className="mt-8">
            <FaqList items={faqs} />
          </div>
        </section>
      </div>
    </>
  );
}
