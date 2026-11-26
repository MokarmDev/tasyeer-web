// Generated from tasyeer-app/assets/translations/en.json (guide_*), the text of
// the in-app user guide. Keep it in sync with the app rather than editing here.

import type { GuideTopic } from "../types";

export const guideIntro = {
  title: "User guide",
  headline: "Learn Tasyeer step by step",
  intro: "A simple explanation of everything in the app. Tap a section to open it, and start with \"Getting started\" if this is your first time.",
};

export const guideTopics: GuideTopic[] = [
  {
    id: "start",
    title: "Getting started: first-time laundry setup",
    intro: "Do these steps only once, and the app is ready for daily work.",
    steps: [
      "On first launch, enter the laundry name and phone number. You can also add a logo.",
      "Choose your currency: Yemeni rial or Saudi riyal.",
      "Create the owner account, choose a PIN of 4 to 6 digits and keep it safe.",
      "From \"More → Items and prices\", add what you wash (thobe, shirt, blanket…) and enter the wash and iron price for each item.",
      "From \"More → Settings → Payment methods\", review the methods you accept, such as cash and bank transfer.",
      "From \"More → Settings → Invoice template\", choose what appears on the invoice and write your notes and terms.",
      "If you have employees, add them from \"More → Users\" and see the \"Employees and permissions\" section.",
    ],
  },
  {
    id: "lock",
    title: "Signing in and locking the app",
    intro: "The app is always locked when opened so nobody else can enter.",
    steps: [
      "Choose your name, then type your PIN on the phone's number pad.",
      "A 6-digit PIN signs in by itself. If yours is shorter, tap \"Sign in\".",
      "After 5 wrong attempts, sign-in stops for 30 seconds, then you can try again.",
      "When you leave the device, tap \"More → Lock / switch user\".",
      "You can make the app lock itself after inactivity from \"Settings → Preferences\".",
      "To change your PIN: \"More → Change PIN\".",
    ],
  },
  {
    id: "order",
    title: "Recording a new order",
    intro: "When a customer brings clothes to the laundry:",
    steps: [
      "Tap \"New order\" on the home screen or the \"Orders\" screen.",
      "Choose the customer from the list, search by name or number, or tap \"New customer\" to add one quickly. If you do not want to register them, choose \"Visitor\".",
      "Tap items to add them, then set the quantity and service: wash, iron, or wash and iron.",
      "You can write where the clothes are kept (shelf or hanger) and turn on \"Track pieces individually\" to number each piece.",
      "In the review step, set a delivery time if you want, write a note, then tap \"Save order\".",
      "The invoice is created automatically. If you leave before saving, the app asks first so you do not lose your data.",
    ],
  },
  {
    id: "follow",
    title: "Following up and delivering orders",
    intro: "All orders are on the \"Orders\" screen, and an order moves through statuses until it is delivered.",
    steps: [
      "Search by order number, customer name or phone, and use the filters for a status or period.",
      "The usual statuses: Received, In progress, Ready, Delivered. You can edit them from \"Settings → Order statuses\".",
      "Open the order and tap \"Change status\" as work progresses, and choose \"Delivered\" on delivery.",
      "If the customer has a remaining amount, the app warns you before delivery, or blocks it if you turned on \"Block delivery before full payment\".",
      "Orders past their time are marked \"Overdue\" and appear under \"Needs attention\" on the home screen.",
      "An order recorded as \"Visitor\" can be linked to a customer later with the \"Link to customer\" button.",
      "To cancel an order, tap \"Cancel order\" and write the reason; this needs the owner PIN. An order with payments cannot be cancelled until its payments are reversed.",
    ],
  },
  {
    id: "pay",
    title: "Payments and invoices",
    intro: "Every order has an invoice, and the app calculates paid and remaining amounts itself.",
    steps: [
      "On the order page tap \"Record payment\", enter the amount, choose the payment method, then confirm.",
      "The customer can pay in parts, and you always see what is due on the order.",
      "The invoice status is clear: unpaid, partly paid, or paid.",
      "To see all invoices with amounts due, tap \"Record payment\" on the home screen, or the \"Invoices with a balance\" alert.",
      "To send the invoice to the customer, tap \"Share PDF\" and choose WhatsApp or another app.",
      "A payment recorded by mistake is not deleted. Reverse it with the \"Reverse\" button, a reason and the owner PIN, then record the correct payment.",
    ],
  },
  {
    id: "expense",
    title: "Expenses",
    intro: "Record everything you spend on the laundry to know where the money goes.",
    steps: [
      "From \"More → Expenses\" tap \"Add expense\".",
      "Enter the amount, choose the category (electricity, water, rent, salaries…) and payment method, then tap \"Save expense\".",
      "Use the filters for a period or category; the total appears at the top of the list.",
      "A wrong expense is reversed with a reason and the owner PIN, never deleted, so the accounts stay correct.",
      "You can edit the categories from \"Settings → Expense categories\".",
    ],
  },
  {
    id: "customer",
    title: "Customers",
    intro: "Register your customers once and choose them quickly in every order.",
    steps: [
      "On the \"Customers\" screen tap \"Add customer\" and enter the name and phone number.",
      "Find any customer by name or number.",
      "The customer page shows their orders, invoices and remaining amount.",
      "A customer who no longer deals with you can be archived instead of deleted, and their record is kept.",
    ],
  },
  {
    id: "report",
    title: "Reports: understand your numbers",
    intro: "From \"More → Reports\". Choose the period at the top of each report, and tap any number to see its details.",
    steps: [
      "\"Sales\": value of the invoices you issued, paid or not.",
      "\"Money received\": money that actually came in.",
      "\"Owed by customers\": amounts not paid yet.",
      "\"Expenses\": what you spent on the laundry.",
      "\"Left with you\": received minus spent. It is not net profit.",
      "Yemeni rials and Saudi riyals are never added together; each currency has its own number.",
    ],
  },
  {
    id: "staff",
    title: "Employees and permissions",
    intro: "Give each employee only what they need for their work.",
    steps: [
      "From \"More → Users\" tap \"Add employee\", enter their name and give them their own PIN.",
      "Choose only what they are allowed to do, such as creating orders, recording payments, recording expenses or viewing the financial summary.",
      "An employee does not see amounts and reports unless you allow it.",
      "Sensitive actions (cancelling an order, reversing a payment or expense) always need the owner PIN.",
      "An employee who left can be disabled, and their records stay as they are.",
    ],
  },
  {
    id: "notify",
    title: "Reminders and notifications",
    intro: "Let the app remind you of delivery times instead of memorizing them.",
    steps: [
      "Turn on notifications from \"More → Settings → Notifications\".",
      "The app reminds you before an order's delivery time and alerts you when it is late.",
      "You get a daily summary of the number of invoices with a balance.",
      "Amounts do not appear in notifications, and they may be slightly late depending on the phone.",
    ],
  },
  {
    id: "backup",
    title: "Backup: do not lose your data",
    intro: "Your data is stored only inside your phone, so keep a copy outside it.",
    steps: [
      "From \"More → Backup and restore\" you find your backups, and you can tap \"Back up now\" at any time.",
      "The app makes an automatic backup inside the phone about every 8 hours.",
      "Internal backups are deleted if the app is deleted, so tap \"Share / export\" on a backup and keep it in a safe place outside the phone.",
      "If a Google account is connected, backups can be uploaded to your own Google Drive automatically about every 24 hours.",
      "To restore, tap \"Restore from file\". Current data is replaced after a backup of it is made automatically, and the PIN of the backup's owner is required.",
    ],
  },
  {
    id: "tips",
    title: "Important tips",
    intro: "Simple habits that protect your work and make it easier.",
    steps: [
      "Do not share your PIN with anyone, and give each employee their own.",
      "Lock the app when you leave the device.",
      "Export a backup at least once a week and keep it outside the phone.",
      "Check \"Needs attention\" on the home screen every day.",
      "When you change prices in \"Items and prices\", old invoices keep their original prices.",
    ],
  },
];
