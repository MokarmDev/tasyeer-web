import type { Locale } from "@/lib/i18n";

/** "30 أكتوبر 2026" or "30 October 2026", with Western digits like the app. */
export const formatDate = (iso: string, locale: Locale = "ar") =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
  }).format(new Date(`${iso}T00:00:00Z`));
