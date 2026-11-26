// Generated from tasyeer-app/assets/translations/en.json (privacy_*).

import type { PrivacySection } from "../types";

export const privacyIntro = {
  title: "Your data privacy",
  headline: "Your data is yours, stored on your phone",
  intro: "Tasyeer is designed to work without internet. Everything you record stays on this device and is not sent to us.",
};

export const appPrivacySections: PrivacySection[] = [
  {
    id: "where",
    icon: "smartphone",
    title: "Where is your data stored?",
    points: [
      "Orders, customers, invoices, payments, expenses and settings are stored in a database inside your phone only.",
      "The app needs no account or server of ours and works fully without internet.",
      "The app does not let Android's automatic Google backup take its data; it leaves only when you decide.",
    ],
  },
  {
    id: "who",
    icon: "eyeOff",
    title: "Who can see it?",
    points: [
      "The developer cannot access your data, because it is not sent to them or to anyone else.",
      "The app collects no statistics and does not track how you use it.",
      "Inside the app, each employee sees only what the owner allows.",
    ],
  },
  {
    id: "protect",
    icon: "shield",
    title: "How does the app protect it?",
    points: [
      "Each user signs in with a PIN, and PINs are stored in a protected form from which the PIN cannot be read.",
      "After 5 wrong attempts, sign-in stops for 30 seconds.",
      "Sensitive actions (cancelling an order, reversing a payment or expense, restoring a backup) need the owner PIN.",
      "A payment or expense cannot be silently deleted; it is reversed with a reason and the record stays.",
    ],
  },
  {
    id: "leave",
    icon: "share",
    title: "When does data leave your phone? Only by your decision",
    points: [
      "When you share a PDF invoice with a customer.",
      "When you export or share a backup file.",
      "When you connect a Google account and upload backups to Google Drive; they are stored in your own account and we cannot reach them.",
      "When you move your data to a new phone by cable or direct phone-to-phone transfer, Android may move the app's data to your new phone.",
    ],
  },
  {
    id: "tips",
    icon: "lightbulb",
    title: "For more protection",
    points: [
      "Set a screen lock on the phone itself, since anyone who opens your phone can reach its files.",
      "Backup files are not encrypted; keep them in a safe place and send them only to people you trust.",
      "Do not share your PIN, and change it if you think someone knows it.",
    ],
  },
];
