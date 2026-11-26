// Arabic is the default locale and keeps the root URLs (/privacy/ is linked
// from Google Play and the Google sign-in consent screen, so it must not move).
// English lives under /en/.

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** "/features/" in the given locale: "/features/" or "/en/features/". */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === "ar" ? clean : `/en${clean}`;
}

/** The locale-free path of a pathname, with a trailing slash: "/en/guide" → "/guide/". */
export function basePath(pathname: string): string {
  const path = pathname === "/en" || pathname === "/en/" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
  return path.endsWith("/") ? path : `${path}/`;
}

export const localeOf = (pathname: string): Locale =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ar";

/** `alternates.languages` for a locale-free path, for hreflang links. */
export function languageAlternates(path: string) {
  return {
    ar: localePath("ar", path),
    en: localePath("en", path),
    "x-default": localePath("ar", path),
  };
}
