import { Audience } from "@/components/sections/audience";
import { Cta } from "@/components/sections/cta";
import { FaqSection } from "@/components/sections/faq";
import { FeatureBento } from "@/components/sections/feature-bento";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PrivacyBand } from "@/components/sections/privacy-band";
import { ProblemSolution } from "@/components/sections/problem-solution";
import { ScreenshotsTabs } from "@/components/sections/screenshots-tabs";
import { WhatsNew } from "@/components/sections/whats-new";
import { SoftwareAppJsonLd } from "@/components/site/json-ld";
import type { Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <SoftwareAppJsonLd locale={locale} />
      <Hero locale={locale} />
      <WhatsNew locale={locale} />
      <ProblemSolution locale={locale} />
      <FeatureBento locale={locale} />
      <HowItWorks locale={locale} />
      <ScreenshotsTabs locale={locale} />
      <PrivacyBand locale={locale} />
      <Audience locale={locale} />
      <FaqSection locale={locale} />
      <Cta locale={locale} />
    </>
  );
}
