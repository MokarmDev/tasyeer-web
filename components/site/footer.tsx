import { Mail } from "lucide-react";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/site/icons";
import { Logo } from "@/components/site/logo";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const { nav, site, ui } = getContent(locale);
  const t = ui.footer;
  const other: Locale = locale === "ar" ? "en" : "ar";

  return (
    <footer className="mt-24 border-t bg-card">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo locale={locale} className="h-11" />
          <p className="mt-4 text-muted-foreground">{t.about}</p>
          <p className="mt-3 text-sm text-muted-foreground">{t.noCookies}</p>
        </div>

        <nav aria-label={t.navAria}>
          <h2 className="text-sm font-medium text-foreground">{t.site}</h2>
          <ul className="mt-3 space-y-1">
            {[...nav, { href: localePath(locale, "/terms/"), label: ui.terms }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={localePath(other, "/")}
                hrefLang={other}
                lang={other}
                className="inline-flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary"
              >
                {ui.switchLanguage.label}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-foreground">{ui.contactUs}</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
              >
                <WhatsAppIcon className="size-4" />
                {ui.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={site.email.href}
                className="inline-flex min-h-9 items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="size-4" aria-hidden />
                <span className="ltr-iso">{site.email.address}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col gap-1 pt-5 pb-24 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="ltr-iso">2026</span> {site.name}. {t.rights}{" "}
            <a
              href={site.developer.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ltr-iso inline-block py-1 font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              {site.developer.name}
            </a>
          </p>
          <p>
            {t.free} {site.playStatus}.
          </p>
        </div>
      </div>
    </footer>
  );
}
