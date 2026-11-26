// English version of content/privacy.ts. App sections are generated in
// privacy-app.ts from tasyeer-app/assets/translations/en.json (privacy_*).

import type { PrivacySection } from "../types";

export { appPrivacySections, privacyIntro } from "./privacy-app";

export const extraPrivacySections: PrivacySection[] = [
  {
    id: "drive",
    icon: "share",
    title: "Google Drive backup is optional",
    points: [
      "The app works fully without connecting a Google account.",
      "Internet is used only to authorize your Google account and upload backups to your own Drive, when you turn it on.",
      "The uploaded backup file is not encrypted and is stored in your own account. Protect your Google account with a strong password.",
    ],
  },
  {
    id: "fingerprint",
    icon: "fingerprint",
    title: "Fingerprint sign-in",
    points: [
      "The phone's own system checks the fingerprint. The app never stores or sees your fingerprint; it only learns that the check succeeded.",
      "Any fingerprint saved on the phone opens the account of the user who turned it on, so turn it on only if all saved fingerprints are yours.",
      "Changing your PIN turns fingerprint sign-in off, and actions that need the owner PIN still need the PIN.",
    ],
  },
  {
    id: "whatsapp",
    icon: "share",
    title: "Sending invoices on WhatsApp and updating the app",
    points: [
      "The WhatsApp button in the order details hands the invoice file and the customer's number to the WhatsApp app on your phone, and WhatsApp sends it. The app itself uses no internet for this, and no invoice file is left on the phone after sharing.",
      "Checking for an update goes through the Google Play app on your phone, and no data from your laundry is sent with it.",
    ],
  },
  {
    id: "notify",
    icon: "bell",
    title: "Notifications",
    points: [
      "Reminders are created by the app on your own phone and do not pass through any server.",
      "Amounts never appear in notifications.",
    ],
  },
];

export const websitePrivacy: PrivacySection = {
  id: "website",
  icon: "globe",
  title: "And this website?",
  points: [
    "No analytics, no tracking tools and no cookies.",
    "Your light or dark theme choice is stored in your browser only.",
    "Fonts are served from this site itself, not from outside services.",
    "The contact form sends your name, contact and message through Formspree to the support inbox, and we use them only to reply. Do not send PINs or customer data in it.",
    "WhatsApp and email links open those services and are subject to their policies.",
  ],
};
