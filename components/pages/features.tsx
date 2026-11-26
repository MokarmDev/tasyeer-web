import { Check, Minus } from "lucide-react";

import { Cta } from "@/components/sections/cta";
import { FeatureIcon } from "@/components/site/feature-icon";
import { PhoneFrame } from "@/components/site/phone-frame";
import { Reveal } from "@/components/site/reveal";
import { PageHero } from "@/components/site/section-heading";
import { getContent } from "@/content";
import type { Feature } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export function featuresMetadata(locale: Locale) {
  const { ui } = getContent(locale);
  return pageMetadata({
    locale,
    title: ui.featuresPage.metaTitle,
    description: ui.featuresPage.metaDescription,
    path: "/features/",
  });
}

function Points({ points }: { points: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {points.map((p) => (
        <li key={p} className="flex gap-3">
          <Check className="mt-1.5 size-4 shrink-0 text-success" aria-hidden />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function NewBadge({ label }: { label: string }) {
  return (
    <span className="ms-3 inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 align-middle text-xs font-medium text-primary-foreground">
      {label}
    </span>
  );
}

function FeatureRow({ feature, flip, newLabel }: { feature: Feature; flip: boolean; newLabel: string }) {
  return (
    <section
      id={feature.id}
      aria-labelledby={`${feature.id}-title`}
      className="grid scroll-mt-24 items-center gap-10 border-t py-14 md:grid-cols-[1.25fr_0.75fr] md:gap-16 md:py-20"
    >
      <Reveal className={cn(flip && "md:order-2")}>
        <FeatureIcon name={feature.icon} />
        <h2 id={`${feature.id}-title`} className="mt-4 text-[clamp(1.6rem,3.5vw,2.25rem)] font-bold">
          {feature.title}
          {feature.isNew && <NewBadge label={newLabel} />}
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">{feature.summary}</p>
        <Points points={feature.points} />
      </Reveal>
      {feature.screen && (
        <Reveal delay={0.1} className={cn("w-full max-w-[16rem] justify-self-center", flip && "md:order-1")}>
          <PhoneFrame screen={feature.screen} />
        </Reveal>
      )}
    </section>
  );
}

export function FeaturesPage({ locale }: { locale: Locale }) {
  const { features, notYet, appVersion, ui } = getContent(locale);
  const t = ui.featuresPage;
  const withScreen = features.filter((f) => f.screen);
  const rest = features.filter((f) => !f.screen);

  return (
    <>
      <PageHero tag={t.tag} title={t.title} lead={`${t.lead} (${appVersion}).`}>
        <nav aria-label={t.navAria} className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {features.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border bg-card px-4 text-sm transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {f.title}
                  {f.isNew && <span className="size-1.5 rounded-full bg-primary" aria-label={ui.newBadge} />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {ui.screensInArabic && <p className="mt-6 text-sm text-muted-foreground">{ui.screensInArabic}</p>}
      </PageHero>

      <div className="container-page">
        {withScreen.map((f, i) => (
          <FeatureRow key={f.id} feature={f} flip={i % 2 === 1} newLabel={ui.newBadge} />
        ))}

        <div className="grid gap-4 border-t py-14 md:grid-cols-2 md:py-20">
          {rest.map((f) => (
            <Reveal
              key={f.id}
              id={f.id}
              className={cn("scroll-mt-24 rounded-xl border bg-card p-6", f.isNew && "border-primary/40")}
              aria-labelledby={`${f.id}-title`}
              role="region"
            >
              <FeatureIcon name={f.icon} />
              <h2 id={`${f.id}-title`} className="mt-4 text-xl font-bold">
                {f.title}
                {f.isNew && <NewBadge label={ui.newBadge} />}
              </h2>
              <p className="mt-2 text-muted-foreground">{f.summary}</p>
              <Points points={f.points} />
            </Reveal>
          ))}
        </div>

        <section aria-labelledby="scope-title" className="border-t py-14 md:py-20">
          <div className="grid gap-8 rounded-xl bg-muted p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10">
            <div>
              <h2 id="scope-title" className="text-2xl font-bold">
                {t.notYetTitle}
              </h2>
              <p className="mt-2 text-muted-foreground">{t.notYetLead}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {notYet.map((item) => (
                <li key={item} className="flex gap-3">
                  <Minus className="mt-1.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      <Cta locale={locale} />
    </>
  );
}
