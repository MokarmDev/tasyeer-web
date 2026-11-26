// English version of content/features.ts. Same ids, same facts; app labels in
// quotes follow tasyeer-app/assets/translations/en.json.

import type { Feature } from "../types";

export { appVersion } from "../features";

export const features: Feature[] = [
  {
    id: "orders",
    icon: "orders",
    title: "Orders, items and storage locations",
    summary: "Record a customer's order in a few short steps, and always know where you put their clothes.",
    points: [
      "An order for a regular customer or a \"Visitor\" without registering them, and you can add a new customer without leaving the screen.",
      "Each item has a quantity and a service: wash, iron, or wash and iron, at the prices you set.",
      "A fixed discount or surcharge when you create the order, shown on the order, the invoice and the PDF.",
      "A storage location for the order or for each line, such as \"Shelf 2\" or \"Bag 15\", and tracking of each piece when needed.",
      "An optional delivery time and clear statuses: Received, In progress, Ready, Delivered. You can edit the statuses.",
      "Late orders are marked \"Overdue\", and you can search by order number, customer name or phone.",
    ],
    screen: { src: "new-order-items", alt: "Adding items to a new order: quantity, service type and line location (Arabic interface)" },
  },
  {
    id: "invoice",
    icon: "invoice",
    title: "PDF invoices you send on WhatsApp",
    summary: "Every order gets an invoice automatically. Send it to the customer's WhatsApp chat in one tap, with no internet use by the app.",
    points: [
      "The \"Send the invoice to the customer on WhatsApp\" button in the order details opens the customer's chat with the invoice attached, with no contact search.",
      "If WhatsApp is not installed, or the customer's number cannot be used, the share sheet opens so you can pick any other app.",
      "An Arabic invoice with your laundry's logo and details, the items, services and amounts, any discount or surcharge, and the total, paid and remaining.",
      "You choose what appears on the invoice and write your own notes and terms.",
      "The invoice keeps the prices and currency of the moment it was created; changing prices later does not change old invoices.",
      "No direct printing from the app: a PDF file you share or save.",
    ],
    screen: { src: "invoice-template", alt: "Invoice template settings in Tasyeer (Arabic interface)" },
  },
  {
    id: "payments",
    icon: "payments",
    title: "Payments and money owed",
    summary: "Customers pay in parts and in different ways, and the app works out what is paid and what remains.",
    points: [
      "Several payments per invoice: cash, bank transfer, e-wallet or other. The list can be edited.",
      "Payment status is separate from order status: unpaid, partly paid, paid.",
      "Paying later is open to every customer, and the app blocks paying more than what remains.",
      "A wrong payment is never deleted; it is reversed with a reason and the owner PIN, and its record stays.",
      "The \"Owed by customers\" list shows every invoice with an amount due, including visitors' invoices.",
    ],
    screen: { src: "invoice-payments", alt: "A partly paid order invoice: total, paid and remaining, with a cash payment and its reverse button (Arabic interface)" },
  },
  {
    id: "customers",
    icon: "customers",
    title: "Customers and visitors",
    summary: "Register your customers once and pick them quickly in every order.",
    points: [
      "The name is required and the phone is optional, with a country picker: Yemen or Saudi Arabia. Search by part of the name or number.",
      "The customer page shows their orders, invoices and the amount they still owe.",
      "A visitor's order can be linked to a regular customer later, after you confirm, never automatically.",
      "A customer who stopped dealing with you is archived instead of deleted, and their record stays.",
    ],
  },
  {
    id: "expenses",
    icon: "expenses",
    title: "Expenses",
    summary: "Record what you spend on the laundry to know where the money goes.",
    points: [
      "Amount, category, date and payment method, plus a payee and a note if you want.",
      "Ready categories: electricity, water, rent, maintenance, cleaning supplies, transport, salaries, bags, hangers and packaging, other. You can add your own.",
      "Filters by period and category, with the total at the top of the list.",
      "A wrong expense is reversed with a reason and the owner PIN, never deleted.",
    ],
    screen: { src: "expenses", alt: "The expenses list with filters and total (Arabic interface)" },
  },
  {
    id: "reports",
    icon: "reports",
    title: "Reports you understand",
    summary: "Clear numbers for every day and period. Tap any number to see the records behind it.",
    points: [
      "\"Sales\": the value of the invoices you issued, paid or not.",
      "\"Money received\" by payment method: the money that actually came in.",
      "\"Owed by customers\" by customer and invoice, expenses by category, and orders by status.",
      "\"Left with you\" = received − spent, with a note that it is not net profit.",
      "The day's dashboard: today's invoices, money received, expenses, orders by status, and what needs attention.",
    ],
    screen: { src: "reports", darkSrc: "reports-dark", alt: "The reports list in Tasyeer (Arabic interface)" },
  },
  {
    id: "staff",
    icon: "staff",
    title: "Employees, permissions and fingerprint",
    summary: "Give each employee only what their work needs. Every user signs in with their own PIN or fingerprint.",
    points: [
      "The owner has every permission. An employee gets what you choose: creating orders, recording payments, recording expenses, viewing the financial summary.",
      "An employee does not see amounts and reports unless you allow it.",
      "Sensitive actions (cancelling an order, reversing a payment or expense, restoring a backup) need the owner PIN.",
      "A 4 to 6 digit PIN for each user, stored in a protected form. After 5 wrong attempts, sign-in stops for 30 seconds.",
      "\"Fingerprint sign-in\" for one user per device, turned on with their own PIN and turned off when they change it. Owner-PIN actions still need the PIN.",
      "Optional automatic lock after a period of inactivity.",
    ],
  },
  {
    id: "language",
    icon: "language",
    title: "Arabic and English, per user",
    summary: "Each employee works in the language they read, and the customer's invoice stays in Arabic.",
    isNew: true,
    points: [
      "Each user picks the interface language in \"More → Language\", and the owner can set it when adding or editing an employee.",
      "The app switches to the user's language when they sign in, and the lock screen keeps the last language used.",
      "Default items, statuses, payment methods and expense categories show in English; names you typed yourself show as you wrote them.",
      "Customer invoices, the PDF and notifications are always in Arabic.",
    ],
  },
  {
    id: "notify",
    icon: "notify",
    title: "Reminders",
    summary: "Let the app remind you of delivery times instead of memorizing them.",
    points: [
      "A reminder before an order's delivery time, and an alert when it is late.",
      "A daily summary with the number of invoices that have a balance.",
      "Each kind of alert has its own on/off switch, and amounts never appear in notifications.",
      "Notifications may be slightly late depending on the phone's system and battery settings.",
    ],
  },
  {
    id: "backup",
    icon: "backup",
    title: "Backup and restore",
    summary: "Your data is on your phone, and its backups are in your hands.",
    points: [
      "An automatic backup inside the phone about every 8 hours, and \"Back up now\" at any time.",
      "Export a backup and share it to keep it outside the phone.",
      "Optional automatic upload to your own Google Drive about every 24 hours, when internet is available.",
      "Restoring checks the file first, makes a backup of your current data, and asks for the owner PIN.",
    ],
  },
  {
    id: "currency",
    icon: "currency",
    title: "Yemeni rial and Saudi riyal",
    summary: "Choose your laundry's currency, and every record keeps its own.",
    points: [
      "The currency is saved on every invoice, payment and expense when it is created.",
      "Changing the currency affects new records only; old ones are never converted.",
      "The two currencies are never added into one number; each has its own figure in the reports.",
    ],
  },
];

export const featureById = (id: string) => features.find((f) => f.id === id)!;

/** Release notes of the current version (docs/store/release-notes-1.1.0.md, en-US). */
export const whatsNew = [
  { text: "Send the invoice to the customer on WhatsApp in one tap from the order details.", href: "#invoice" },
  { text: "Discount or surcharge on an order, shown on the invoice and its PDF.", href: "#orders" },
  { text: "Fingerprint sign-in.", href: "#staff" },
  { text: "Country picker (Yemen or Saudi Arabia) for phone numbers.", href: "#customers" },
  { text: "English interface, chosen per user.", href: "#language" },
  { text: "A calmer, clearer look.", href: null },
  { text: "In-app notice when a new update is available.", href: null },
] as const;

export const heroFacts = ["Works without internet", "Free in the first release", "Yemeni rial and Saudi riyal"] as const;

export const problems = [
  {
    pain: "Where did I put this customer's thobe?",
    answer: "Each order or line has a storage location such as \"Shelf 2\", and pieces can be tracked when needed.",
  },
  {
    pain: "Who owes money, and how much is left?",
    answer: "Every invoice shows paid and remaining, and one list holds everything \"Owed by customers\".",
  },
  {
    pain: "The notebook is full, and invoices are handwritten.",
    answer: "An Arabic PDF invoice with your laundry's logo, sent to the customer's WhatsApp in one tap.",
  },
  {
    pain: "How much did we spend this month?",
    answer: "Categorized expenses, and reports that keep sales, money received and expenses apart.",
  },
] as const;

export const steps = [
  {
    title: "Set up your laundry once",
    body: "Laundry name and logo, currency, and the owner's PIN. Then add your items with wash and iron prices.",
  },
  {
    title: "Record the order",
    body: "Pick the customer or \"Visitor\", add items, service, storage location and delivery time, and a discount or surcharge if you want. The invoice is created automatically.",
  },
  {
    title: "Record the payment and send the invoice",
    body: "Full or in parts, by any method. Send the PDF invoice to the customer's WhatsApp in one tap.",
  },
  {
    title: "Follow up and deliver",
    body: "Move the status to \"Delivered\", and check \"Needs attention\" and the reports every day.",
  },
] as const;

export const screenTabs = [
  {
    id: "home",
    label: "Today",
    title: "Your day on one screen",
    body: "Today's invoices and money received, orders by status, and what needs attention. Quick buttons: new order, search, record payment, customers, expenses.",
    screen: { src: "home", darkSrc: "home-dark", alt: "Tasyeer home screen: needs attention, today's orders and the day's financial summary (Arabic interface)" },
  },
  {
    id: "orders",
    label: "Orders",
    title: "Every order, with filters that cut the search short",
    body: "Search by order number, customer name or phone, and filter by status or period. Order status and payment status show side by side.",
    screen: { src: "orders", darkSrc: "orders-dark", alt: "The orders list with each order's status and payment status (Arabic interface)" },
  },
  {
    id: "detail",
    label: "Order details",
    title: "What is due first, then every detail",
    body: "Status, amount due, lines and their locations, the invoice and payments. Change the status, record a payment or send the invoice on WhatsApp in one tap.",
    screen: { src: "order-detail", darkSrc: "order-detail-dark", alt: "Order details: status, amount due, lines and invoice (Arabic interface)" },
  },
  {
    id: "cashflow",
    label: "Reports",
    title: "Honest numbers, no imaginary profit",
    body: "\"Left with you\" = received − spent, for each currency separately, with a note that it is not net profit.",
    screen: { src: "cashflow", alt: "The recorded net cash flow report in Yemeni rials (Arabic interface)" },
  },
] as const;

export const audiences = [
  {
    role: "Laundry owner",
    body: "Sees everything and decides everything.",
    points: [
      "Prices, items, settings and the invoice template",
      "Financial reports, money owed and expenses",
      "Adding employees and setting their permissions and language",
      "Reversing payments and restoring backups with their own PIN",
    ],
  },
  {
    role: "Employee",
    body: "Works fast on what they are allowed, and nothing else.",
    points: [
      "Creating orders and updating their status",
      "Recording payments and expenses if the owner allows",
      "No amounts or reports without permission",
      "Signs in with their own PIN and works in Arabic or English",
    ],
  },
] as const;

export const notYet = [
  "Sync between several devices or branches: one device per laundry.",
  "Direct printing: the invoice is a PDF you share.",
  "Percentage discounts: discounts and surcharges are fixed amounts entered when the order is created.",
  "Invoices or notifications in a language other than Arabic.",
  "Direct links with banks and wallets: payment methods are for recording only.",
  "Stock or supplier management.",
  "Certified e-invoicing or tax invoicing.",
] as const;
