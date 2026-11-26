// English overrides of the site-wide facts. Contacts, links and dates come
// from the Arabic file so they never drift apart.

import { site as arSite } from "../site";

export const site = {
  ...arSite,
  name: "Tasyeer",
  tagline: "Simpler management, every day",
  description:
    "A laundry management app for small laundries in Yemen and Saudi Arabia: orders, items and storage locations, PDF invoices, payments and money owed, expenses and reports. In Arabic or English, it works without internet and your data stays on your phone.",
  locale: "en",
  playStatus: "Available on Google Play",
} as const;

export const nav = [
  { href: "/en/", label: "Home" },
  { href: "/en/features/", label: "Features" },
  { href: "/en/guide/", label: "User guide" },
  { href: "/en/privacy/", label: "Privacy" },
  { href: "/en/support/", label: "Support" },
] as const;
