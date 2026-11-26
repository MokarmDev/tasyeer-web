// App sections live in privacy-app.ts, generated from
// tasyeer-app/assets/translations/ar.json (privacy_*), the in-app «خصوصية بياناتك»
// page, which documents the code: local database only, no analytics, salted PIN
// hashes, lockout after 5 tries, network only for the owner's own Google Drive
// backup, unencrypted backups.

import type { PrivacySection } from "./types";

export { appPrivacySections, privacyIntro } from "./privacy-app";
export type { PrivacyIcon, PrivacySection } from "./types";

/**
 * Added for the website, consistent with the PRD (§12, §13, §15), DECISIONS
 * (D-102, D-107) and the app code (T-062 WhatsApp send, T-070 in-app updates).
 */
export const extraPrivacySections: PrivacySection[] = [
  {
    id: "drive",
    icon: "share",
    title: "النسخ إلى Google Drive اختياري",
    points: [
      "التطبيق يعمل كاملًا بدون ربط حساب Google.",
      "الإنترنت يُستخدم فقط لتفويض حساب Google ورفع النسخ الاحتياطية إلى Drive الخاص بك، عندما تفعّل ذلك.",
      "ملف النسخة المرفوع غير مشفّر، ويُحفظ في حسابك أنت. احمِ حساب Google بكلمة مرور قوية.",
    ],
  },
  {
    id: "fingerprint",
    icon: "fingerprint",
    title: "الدخول بالبصمة",
    points: [
      "البصمة يتحقق منها نظام الجوال نفسه. التطبيق لا يحفظ بصمتك ولا يراها، ويعرف فقط أن التحقق نجح.",
      "أي بصمة محفوظة في الجوال تفتح حساب المستخدم الذي فعّلها، فلا تفعّلها إلا إذا كانت كل البصمات المحفوظة لك.",
      "تغيير رمز PIN يوقف الدخول بالبصمة، والعمليات التي تحتاج رمز المالك تبقى بالرمز.",
    ],
  },
  {
    id: "whatsapp",
    icon: "share",
    title: "إرسال الفاتورة على واتساب وتحديث التطبيق",
    points: [
      "زر واتساب في تفاصيل الطلب يسلّم ملف الفاتورة ورقم الزبون لتطبيق واتساب على جوالك، وواتساب هو من يرسلها. التطبيق نفسه لا يستخدم الإنترنت لذلك، ولا يبقى ملف الفاتورة على الجوال بعد المشاركة.",
      "التحقق من وجود تحديث يتم عبر تطبيق Google Play على جوالك، ولا تُرسل فيه أي بيانات من مغسلتك.",
    ],
  },
  {
    id: "notify",
    icon: "bell",
    title: "الإشعارات",
    points: [
      "التذكيرات يصدرها التطبيق على جوالك نفسه، ولا تمر عبر أي خادم.",
      "لا تظهر المبالغ في الإشعارات.",
    ],
  },
];

export const websitePrivacy: PrivacySection = {
  id: "website",
  icon: "globe",
  title: "وهذا الموقع؟",
  points: [
    "لا إحصاءات ولا أدوات تتبع ولا ملفات تعريف ارتباط (كوكيز).",
    "اختيارك للمظهر الفاتح أو الداكن يُحفظ في متصفحك فقط.",
    "الخطوط محمّلة من الموقع نفسه، لا من خدمات خارجية.",
    "نموذج التواصل يرسل اسمك ووسيلة التواصل ورسالتك عبر خدمة Formspree إلى بريد الدعم، ونستخدمها فقط للرد عليك. لا ترسل فيه رموز PIN أو بيانات زبائنك.",
    "روابط واتساب والبريد تفتح تلك الخدمات، وتخضع لسياساتها.",
  ],
};
