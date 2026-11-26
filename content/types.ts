// Shapes shared by the Arabic content (content/*.ts) and the English content
// (content/en/*.ts). Both locales must export the same names with these types.

export type FeatureIcon =
  | "orders"
  | "invoice"
  | "payments"
  | "customers"
  | "expenses"
  | "reports"
  | "staff"
  | "notify"
  | "backup"
  | "currency"
  | "language";

export type Screen = {
  /** File name in public/screens without extension. */
  src: string;
  /** Optional dark-theme capture, shown when the site is in dark mode. */
  darkSrc?: string;
  alt: string;
};

export type Feature = {
  id: string;
  icon: FeatureIcon;
  title: string;
  summary: string;
  points: readonly string[];
  /** Marks what arrived in the latest app release. */
  isNew?: boolean;
  screen?: Screen;
};

export type Faq = { q: string; a: string; home?: boolean };

export type GuideTopic = { id: string; title: string; intro: string; steps: string[] };

export type PrivacyIcon = "smartphone" | "eyeOff" | "shield" | "share" | "lightbulb" | "bell" | "globe" | "fingerprint";

export type PrivacySection = { id: string; icon: PrivacyIcon; title: string; points: readonly string[] };

export type TermsSection = { title: string; body: readonly string[] };
