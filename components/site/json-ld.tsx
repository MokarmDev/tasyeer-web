import { getContent } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Static data from content/, escaped so "</script>" can never break out.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function SoftwareAppJsonLd({ locale }: { locale: Locale }) {
  const { site } = getContent(locale);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: site.name,
        alternateName: site.nameLatin,
        description: site.description,
        url: `${site.url}${localePath(locale, "/")}`,
        downloadUrl: site.playStore,
        image: `${site.url}/opengraph-image.png`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Android",
        inLanguage: ["ar", "en"],
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "SAR" },
      }}
    />
  );
}

export function FaqJsonLd({ locale }: { locale: Locale }) {
  const { faqs } = getContent(locale);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}
