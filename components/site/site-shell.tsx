import { Providers } from "@/components/providers";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";
import { arabic } from "@/lib/fonts";
import { dirOf, type Locale } from "@/lib/i18n";

/** The <html> document of one locale: language, direction, font, chrome. */
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning className={arabic.variable}>
      <body>
        <Providers>
          <Header locale={locale} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <WhatsAppFab locale={locale} />
        </Providers>
      </body>
    </html>
  );
}
