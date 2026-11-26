import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { languageAlternates, locales, localePath } from "@/lib/i18n";

export const dynamic = "force-static";

// /terms/ is left out while it is a draft (it is also noindex).
const routes = ["/", "/features/", "/guide/", "/privacy/", "/support/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map((path) => ({
      url: `${site.url}${localePath(locale, path)}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, `${site.url}${href}`]),
        ),
      },
    })),
  );
}
