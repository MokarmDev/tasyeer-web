import { TriangleAlert } from "lucide-react";

import { PageHero } from "@/components/site/section-heading";
import { getContent } from "@/content";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function termsMetadata(locale: Locale) {
  const { ui } = getContent(locale);
  return pageMetadata({
    locale,
    title: ui.termsPage.metaTitle,
    description: ui.termsPage.metaDescription,
    path: "/terms/",
    noindex: true,
  });
}

export function TermsPage({ locale }: { locale: Locale }) {
  const { site, termsMissing, termsSections, ui } = getContent(locale);
  const t = ui.termsPage;

  return (
    <>
      <PageHero tag={t.tag} title={t.title} lead={t.lead} />
      <div className="container-page max-w-3xl py-14 md:py-20">
        <div role="note" className="flex gap-3 rounded-xl border border-warning/50 bg-warning/10 p-5">
          <TriangleAlert className="mt-1 size-5 shrink-0 text-warning" aria-hidden />
          <div>
            <p className="font-bold">{t.draftNote}</p>
            <p className="mt-1 text-muted-foreground">{t.missing}</p>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-muted-foreground">
              {termsMissing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          {t.date} <time dateTime={site.termsUpdated}>{formatDate(site.termsUpdated, locale)}</time>
        </p>

        <div className="mt-6 space-y-10">
          {termsSections.map((s, i) => (
            <section key={s.title} aria-labelledby={`terms-${i}`}>
              <h2 id={`terms-${i}`} className="text-xl font-bold md:text-2xl">
                <span className="ltr-iso me-3 inline-grid size-8 place-items-center rounded-full bg-secondary-container align-middle text-base text-primary">
                  {i + 1}
                </span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 text-[1.05rem]">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
