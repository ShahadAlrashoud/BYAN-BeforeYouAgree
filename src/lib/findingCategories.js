// Fixed category list for finding feedback ("wrong category" suggestions). Safe to import on client and server.
//
// The AI returns "category" as free text (see the prompt in src/app/api/analysisService.js), so there is no
// enum to read from. This list is built from:
//   - the four keyword-fallback categories in nlp/extractClauses.js (same English and Arabic labels), and
//   - the practices named in the AI prompt's SEVERITY GUIDE (selling data, tracking, sensitive data,
//     transfers to other countries, changing terms without notice).
// The key is what gets stored (finding_feedback.suggested_category), so keys must never be renamed;
// labels can be edited freely. If the prompt ever moves to a fixed category enum, use the same keys there.
export const FINDING_CATEGORIES = [
    { key: "data_collection", en: "Data Collection", ar: "جمع البيانات" },
    { key: "third_party_sharing", en: "Third-Party Sharing", ar: "المشاركة مع أطراف ثالثة" },
    { key: "data_selling", en: "Selling Personal Data", ar: "بيع البيانات الشخصية" },
    { key: "tracking_advertising", en: "Tracking & Advertising", ar: "التتبع والإعلانات" },
    { key: "sensitive_data", en: "Sensitive Data", ar: "البيانات الحساسة" },
    { key: "data_retention", en: "Data Retention", ar: "الاحتفاظ بالبيانات" },
    { key: "international_transfers", en: "International Data Transfers", ar: "نقل البيانات إلى دول أخرى" },
    { key: "user_rights_limitation", en: "User Rights Limitation", ar: "تقييد حقوق المستخدم" },
    { key: "policy_changes", en: "Changes Without Notice", ar: "تغيير الشروط دون إشعار" },
    { key: "user_choice_control", en: "User Choice and Control", ar: "خيارات المستخدم والتحكم" },
    { key: "data_access_deletion", en: "Data Access and Deletion", ar: "الوصول إلى البيانات وحذفها" },
    { key: "data_security", en: "Data Security", ar: "أمان البيانات" },
    { key: "breach_notification", en: "Breach Notification", ar: "إشعار بتسرب البيانات" },
    { key: "other", en: "Other", ar: "أخرى" },
];

export const FINDING_CATEGORY_KEYS = new Set(FINDING_CATEGORIES.map((c) => c.key));

export function categoryLabel(key, lang = "en") {
    const c = FINDING_CATEGORIES.find((x) => x.key === key);
    return c ? c[lang === "ar" ? "ar" : "en"] : key || "";
}
