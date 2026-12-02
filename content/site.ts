// Site-wide facts. Values marked TODO are placeholders until the owner
// confirms them; `isPlaceholder` lets the UI say so instead of failing quietly.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tasyeer.example"; // TODO: real domain
// WhatsApp Business message link: it opens the chat without showing a number
// and carries its own pre-filled message, so no `?text=` is added to it.
const WHATSAPP_LINK = "https://wa.me/message/A6FVPOEPDBALC1";
const EMAIL = "tasyeer@mokarm.com";
const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? ""; // e.g. https://formspree.io/f/xxxxxxx

export const site = {
  name: "تسيير",
  nameLatin: "Tasyeer",
  tagline: "إدارة أبسط، كل يوم",
  description:
    "تطبيق عربي لإدارة المغاسل الصغيرة في اليمن والسعودية: الطلبات والقطع ومواقع الحفظ، الفواتير PDF، الدفعات والديون، المصروفات والتقارير. يعمل بدون إنترنت وبياناتك على جوالك.",
  url: SITE_URL.replace(/\/$/, ""),
  locale: "ar",
  playStatus: "متوفر على Google Play",
  playStore: "https://play.google.com/store/apps/details?id=com.tasyeer.laundry",
  whatsapp: {
    href: WHATSAPP_LINK,
    display: "wa.me/message/A6FVPOEPDBALC1",
  },
  email: {
    address: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  developer: {
    name: "MokarmDev",
    href: "https://github.com/MokarmDev",
  },
  formEndpoint: FORMSPREE,
  isPlaceholder: {
    url: !process.env.NEXT_PUBLIC_SITE_URL,
    whatsapp: false,
    email: false,
    form: !FORMSPREE,
  },
  // Dates shown on the legal pages (ISO, Gregorian).
  privacyUpdated: "2026-11-26",
  termsUpdated: "2026-10-30",
} as const;

export const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/features/", label: "المميزات" },
  { href: "/guide/", label: "دليل الاستخدام" },
  { href: "/privacy/", label: "الخصوصية" },
  { href: "/support/", label: "الدعم" },
] as const;
