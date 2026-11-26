import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/site/reveal";
import { Tag } from "@/components/site/tag";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";

/** The current release's notes, linked to the matching feature sections. */
export function WhatsNew({ locale }: { locale: Locale }) {
  const { appVersion, whatsNew, ui } = getContent(locale);
  const t = ui.whatsNew;
  const features = localePath(locale, "/features/");

  return (
    <section aria-labelledby="whats-new-title" className="container-page py-6 md:py-10">
      <div className="grid gap-8 rounded-2xl border bg-card p-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-10">
        <div>
          <Tag>
            {t.tag} <span className="ltr-iso">{appVersion}</span>
          </Tag>
          <h2 id="whats-new-title" className="mt-5 text-[clamp(1.6rem,3.5vw,2.25rem)] font-bold text-foreground">
            {t.title}
          </h2>
          <p className="mt-3 text-muted-foreground">{t.lead}</p>
          <Link
            href={features}
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-8 hover:underline"
          >
            {t.link}
            <ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden />
          </Link>
        </div>
        <RevealGroup className="grid content-start gap-2 sm:grid-cols-2">
          {whatsNew.map((item) => {
            const body = (
              <>
                <Sparkles className="mt-1 size-4 shrink-0 text-support" aria-hidden />
                <span>{item.text}</span>
              </>
            );
            return (
              <RevealItem key={item.text}>
                {item.href ? (
                  <Link
                    href={`${features}${item.href}`}
                    className="flex h-full gap-3 rounded-lg border bg-background p-4 transition-colors hover:border-primary/40"
                  >
                    {body}
                  </Link>
                ) : (
                  <p className="flex h-full gap-3 rounded-lg border bg-background p-4">{body}</p>
                )}
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
