// English translation of the DRAFT in content/terms.ts. The Arabic text
// prevails; keep both in step when the owner revises the terms.

import type { TermsSection } from "../types";

export const termsSections: readonly TermsSection[] = [
  {
    title: "What Tasyeer is",
    body: [
      "Tasyeer is an app for managing small laundries: orders, invoices, payments, expenses and reports. It runs on your phone, and its data is stored on the device itself.",
      "The numbers and reports in the app are based on what you record. \"Left with you\" is not net profit.",
    ],
  },
  {
    title: "Price",
    body: ["The app is free in the first release, with no subscription and no in-app payments."],
  },
  {
    title: "Your data and its backups",
    body: [
      "Your laundry's data is stored on your device. We keep no copy of it and cannot access it.",
      "So we cannot recover data you did not back up. Keep a copy outside the phone regularly.",
      "Backup files are not encrypted; you are responsible for keeping them in a safe place.",
    ],
  },
  {
    title: "Invoices",
    body: [
      "The invoice the app creates is a document between you and your customer. We do not claim it is a certified tax or e-invoice in Yemen or Saudi Arabia, and you must check the legal requirements that apply to your business.",
      "Payment methods in the app are for recording only; the app does not receive money or connect to banks or wallets.",
    ],
  },
  {
    title: "Accounts and PINs",
    body: [
      "You are responsible for your PINs and your employees' PINs, and for the screen lock of the phone itself. A PIN controls access inside the app, but it does not protect against someone with full access to the device's files.",
    ],
  },
  {
    title: "Changes and contact",
    body: [
      "We may update these terms and will write the date of the last update at the top of the page.",
      "For any question, contact us from the support page.",
    ],
  },
];

export const termsMissing = [
  "The name and address of the entity that owns the app",
  "Governing law and the competent court for disputes",
  "Limits of liability and warranty",
  "Acceptable use and termination",
  "What Google Play policies require on publication",
] as const;
