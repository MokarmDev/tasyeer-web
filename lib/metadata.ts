import type { Metadata, Viewport } from "next";

import { getContent } from "@/content";
import { languageAlternates, localePath, type Locale } from "@/lib/i18n";

// Pages that set `openGraph` do not inherit app/opengraph-image.png, so it is
// referenced explicitly.
function ogImage(locale: Locale) {
  const { site } = getContent(locale);
  return { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };
}

const ogLocale = { ar: "ar", en: "en" } as const;

/** Site-wide metadata for a locale's root layout. */
export function rootMetadata(locale: Locale): Metadata {
  const { site } = getContent(locale);
  const home = localePath(locale, "/");
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    alternates: { canonical: home, languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      siteName: site.name,
      title: `${site.name} | ${site.tagline}`,
      description: site.description,
      url: home,
    },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#121A19" },
  ],
};

/** Title, description, canonical, hreflang and Open Graph for one page. */
export function pageMetadata({
  locale,
  title,
  description,
  path,
  noindex,
}: {
  locale: Locale;
  title: string;
  description: string;
  /** Locale-free path, such as "/features/". */
  path: string;
  noindex?: boolean;
}): Metadata {
  const { site } = getContent(locale);
  const url = localePath(locale, path);
  const image = ogImage(locale);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
