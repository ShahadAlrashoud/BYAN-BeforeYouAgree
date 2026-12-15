import LegalLayout, { type LegalContent } from "../components/LegalLayout";

// TODO: update whenever you change this page
const LAST_UPDATED = { en: "October 24, 2026", ar: "أكتوبر 24, 2026" };

const content = {
    en: {
        eyebrow: "Legal",
        title: "Disclaimer",
        updated: "Last updated:",
        intro: "Please read this disclaimer carefully before using BYAN. By using the service, you acknowledge and accept the points below.",
        sections: [
            {
                title: "Not legal advice",
                text: "BYAN provides automated analysis of publicly available Terms of Service and Privacy Policies for general informational purposes only. Nothing on this website, including summaries, Risk Scores, or clause descriptions, constitutes legal advice, and using BYAN does not create a lawyer–client relationship."
            },
            {
                title: "Automated analysis",
                text: "Results are generated automatically using natural language processing and AI models. They may be incomplete, inaccurate, or miss important context. Risk Scores are indicative estimates, not a definitive assessment of any company's practices."
            },
            {
                title: "Always review the original documents",
                text: "Summaries are not a replacement for the full legal text. Before making any important decision, read the original Terms of Service and Privacy Policy on the website concerned, and consult a qualified legal professional where appropriate."
            },
            {
                title: "Policies change",
                text: "Websites can update their policies at any time. An analysis reflects the document BYAN retrieved at the time it was run and may not reflect the current version."
            },
            {
                title: "Reference to the PDPL",
                text: "BYAN's analysis references principles of Saudi Arabia's Personal Data Protection Law (PDPL). This does not certify, confirm, or deny any organization's legal compliance with the PDPL or any other law.",
                link: {
                    url: "https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf",
                    label: "Read the PDPL (English, PDF) on the SDAIA website"
                }
            },
            {
                title: "Third-party websites",
                text: "BYAN is not affiliated with, endorsed by, or sponsored by any website it analyzes. All trademarks and policy contents belong to their respective owners. We are not responsible for the content or practices of third-party websites."
            },
            {
                title: "Limitation of liability",
                text: "BYAN is provided \"as is\" without warranties of any kind. To the fullest extent permitted by law, BYAN and its creators are not liable for any decision made, or action taken, in reliance on the information provided by the service."
            }
        ],
        questions: "Questions about this disclaimer?",
        contact: "Contact us",
        backLink: "← Back to Homepage"
    },
    ar: {
        eyebrow: "قانوني",
        title: "إخلاء المسؤولية",
        updated: "آخر تحديث:",
        intro: "يرجى قراءة إخلاء المسؤولية هذا بعناية قبل استخدام بيان. باستخدامك للخدمة، فإنك تقرّ وتوافق على النقاط التالية.",
        sections: [
            {
                title: "ليس استشارة قانونية",
                text: "يقدّم بيان تحليلًا آليًا لشروط الخدمة وسياسات الخصوصية المتاحة للعامة لأغراض معلوماتية عامة فقط. لا يُعد أي محتوى في هذا الموقع، بما في ذلك الملخصات ودرجات المخاطر وأوصاف البنود، استشارة قانونية، ولا ينشئ استخدام بيان علاقة بين محامٍ وموكّل."
            },
            {
                title: "تحليل آلي",
                text: "تُنتَج النتائج تلقائيًا باستخدام معالجة اللغة الطبيعية ونماذج الذكاء الاصطناعي، وقد تكون غير مكتملة أو غير دقيقة أو تفتقد سياقًا مهمًا. درجات المخاطر تقديرات استرشادية وليست تقييمًا نهائيًا لممارسات أي جهة."
            },
            {
                title: "راجع المستندات الأصلية دائمًا",
                text: "الملخصات لا تغني عن النص القانوني الكامل. قبل اتخاذ أي قرار مهم، اقرأ شروط الخدمة وسياسة الخصوصية الأصلية في الموقع المعني، واستشر مختصًا قانونيًا عند الحاجة."
            },
            {
                title: "السياسات تتغير",
                text: "يمكن للمواقع تحديث سياساتها في أي وقت. يعكس التحليل المستند الذي استرجعه بيان وقت إجرائه، وقد لا يعكس النسخة الحالية."
            },
            {
                title: "الإشارة إلى نظام حماية البيانات الشخصية",
                text: "يستند تحليل بيان إلى مبادئ نظام حماية البيانات الشخصية السعودي (PDPL)، ولا يُعد ذلك شهادة أو تأكيدًا أو نفيًا لامتثال أي جهة لهذا النظام أو لأي نظام آخر.",
                link: {
                    url: "https://sdaia.gov.sa/ar/SDAIA/about/Documents/PersonalData.pdf",
                    label: "اطلع على النظام (PDF) في موقع سدايا"
                }
            },
            {
                title: "مواقع الأطراف الثالثة",
                text: "بيان غير تابع لأي موقع يحلله ولا معتمد أو مموّل منه. جميع العلامات التجارية ومحتويات السياسات مملوكة لأصحابها. لا نتحمل مسؤولية محتوى مواقع الأطراف الثالثة أو ممارساتها."
            },
            {
                title: "حدود المسؤولية",
                text: "يُقدَّم بيان \"كما هو\" دون أي ضمانات. وإلى أقصى حد يسمح به النظام، لا يتحمل بيان ولا القائمون عليه أي مسؤولية عن أي قرار يُتخذ أو إجراء يُتخذ بناءً على المعلومات التي تقدمها الخدمة."
            }
        ],
        questions: "لديك أسئلة حول إخلاء المسؤولية؟",
        contact: "تواصل معنا",
        backLink: "→ العودة إلى الصفحة الرئيسية"
    }
};

const legal = (lang: "en" | "ar"): LegalContent => {
    const c = content[lang];
    const contactHref = lang === "ar" ? "/ar/contact" : "/contact";
    return {
        title: c.title,
        updated: `${c.updated} ${LAST_UPDATED[lang]}`,
        intro: c.intro,
        sections: [
            ...c.sections.map((s) => ({ title: s.title, body: [s.text], link: s.link })),
            { title: c.contact, body: [`${c.questions} [${c.contact}](${contactHref})`] },
        ],
        backLink: c.backLink,
    };
};

const legalContent = { en: legal("en"), ar: legal("ar") };

export default function DisclaimerPage() {
    return <LegalLayout content={legalContent} />;
}
