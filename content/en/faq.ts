// English version of content/faq.ts. Same order and the same `home` flags.

import type { Faq } from "../types";

export const faqs: Faq[] = [
  {
    q: "Is the app free?",
    a: "Yes. Tasyeer is completely free in the first release, with no subscription and no in-app payments.",
    home: true,
  },
  {
    q: "Where can I get it, and on which devices?",
    a: "It is available now on Google Play for Android devices. Search for \"Tasyeer\" in the store or open the link on this site.",
    home: true,
  },
  {
    q: "Does it work without internet?",
    a: "Yes. All daily work happens without internet: orders, invoices, payments, expenses and reports. Internet is needed only if you choose to upload backups to Google Drive.",
    home: true,
  },
  {
    q: "Where is my data stored? Can you see it?",
    a: "Only in a database inside your phone. It is not sent to us or to anyone, and the app collects no statistics about your use.",
    home: true,
  },
  {
    q: "Can I use it on more than one phone?",
    a: "Not in the first release. The app is designed for one device per laundry, with no sync between devices. Employees use the same device, each with their own PIN.",
    home: true,
  },
  {
    q: "Which currencies are supported?",
    a: "Yemeni rial and Saudi riyal. Every invoice, payment and expense keeps its own currency, and the app never adds the two into one number or converts between them.",
  },
  {
    q: "Does it print the invoice?",
    a: "There is no direct printing from the app. It creates a PDF invoice that you share with the customer on WhatsApp or any other app.",
  },
  {
    q: "Is the invoice a certified tax or e-invoice?",
    a: "No. The invoice is a document between you and your customer, and we do not claim it meets e-invoicing or tax requirements in Yemen or Saudi Arabia.",
  },
  {
    q: "Does it support discounts?",
    a: "Yes, since version 1.1.0. When you create an order you can enter a fixed discount or surcharge, and both show on the order, the invoice and the PDF. There are no percentage discounts, and a discount cannot be edited after the order is saved.",
  },
  {
    q: "Is the app available in English?",
    a: "Yes. Each user picks the interface language, Arabic or English, in \"More → Language\", and the owner can set each employee's language. Customer invoices and notifications stay in Arabic.",
    home: true,
  },
  {
    q: "Can I sign in with my fingerprint?",
    a: "Yes, if your phone supports it. One user per device turns it on with their own PIN, because the phone cannot tell whose fingerprint it is. Actions that need the owner PIN still need the PIN.",
  },
  {
    q: "How do I send the invoice to a customer on WhatsApp?",
    a: "Open the order details and tap \"Send the invoice to the customer on WhatsApp\". The customer's chat opens with the invoice attached. If WhatsApp is not installed, the share sheet opens. For a visitor or a customer without a phone, use \"Share PDF\".",
  },
  {
    q: "How do I update the app?",
    a: "From Google Play. When a new version is available, a notice appears on the app's home screen, and the update downloads while you keep working.",
  },
  {
    q: "I recorded a payment by mistake. How do I fix it?",
    a: "Payments are not deleted. Tap \"Reverse\", write the reason and enter the owner PIN, then record the correct payment. The reversed payment's record stays so the accounts remain correct.",
  },
  {
    q: "Does an employee see amounts and reports?",
    a: "Only if you allow it. You choose each employee's permissions, and sensitive actions always need the owner PIN.",
  },
  {
    q: "What happens to my data if I lose the phone or delete the app?",
    a: "Internal backups are deleted with the app. So export a backup and keep it outside the phone, or connect a Google account so the app uploads backups to your own Google Drive.",
  },
  {
    q: "Does it remind me of delivery times?",
    a: "Yes, if you turn on notifications: a reminder before the delivery time, an alert when an order is late, and a daily summary of invoices with a balance. Notifications may be slightly late depending on the phone.",
  },
  {
    q: "Can I edit items, prices and order statuses?",
    a: "Yes. Items, wash and iron prices, payment methods, expense categories and order statuses can all be edited. Old invoices keep their original prices.",
  },
];
