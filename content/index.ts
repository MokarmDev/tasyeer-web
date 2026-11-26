// One entry point for all copy, per locale. Components call
// `getContent(locale)` instead of importing a locale's files directly.

import * as enFaq from "./en/faq";
import * as enFeatures from "./en/features";
import * as enGuide from "./en/guide";
import * as enPrivacy from "./en/privacy";
import * as enSite from "./en/site";
import * as enTerms from "./en/terms";
import * as arFaq from "./faq";
import * as arFeatures from "./features";
import * as arGuide from "./guide";
import * as arPrivacy from "./privacy";
import * as arSite from "./site";
import * as arTerms from "./terms";
import type { FeatureIcon, PrivacyIcon } from "./types";
import { ui } from "./ui";
import type { Locale } from "@/lib/i18n";

/** Literal strings become `string` (icon names excepted), so both locales share one shape. */
type Widen<T> = T extends string
  ? T extends FeatureIcon | PrivacyIcon
    ? T
    : string
  : T extends (...args: never[]) => unknown
    ? T
    : T extends readonly (infer U)[]
      ? readonly Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T;

const ar = { ...arSite, ...arFeatures, ...arFaq, ...arGuide, ...arPrivacy, ...arTerms, ui: ui.ar };

export type Content = Widen<typeof ar>;

// Typed against the Arabic shape: a key missing from English fails the build.
const content: Record<Locale, Content> = {
  ar,
  en: { ...enSite, ...enFeatures, ...enFaq, ...enGuide, ...enPrivacy, ...enTerms, ui: ui.en },
};

export function getContent(locale: Locale): Content {
  return content[locale];
}
