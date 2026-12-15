import LegalLayout from "../components/LegalLayout";
import TermsBackground from "../components/TermsBackground";
import { pageMetadata } from "@/lib/seo";


const content = {
    en: {
        title: "Terms of Use",
        updated: "Last updated: December 8, 2026",
        backLink: "← Back to Homepage",
        intro: `These Terms govern your use of BYAN. By using the service, you agree to them. If you do not agree, please do not use BYAN.`,
        sections: [
            {
                title: "The service",
                body: [
                    `BYAN analyzes the publicly available Terms of Service and Privacy Policies of websites you submit, and provides plain-language summaries, highlighted clauses and a Risk Score from 0 to 100.`
                ]
            },
            {
                title: "Not legal advice",
                body: [
                    `BYAN is an automated tool that provides general information only. Its results, including Risk Scores and summaries, are not legal advice and do not create a lawyer-client relationship.`,
                    `Always read the original documents and consult a qualified professional before making important decisions.`
                ]
            },
            {
                title: "Accuracy and limitations",
                body: [
                    `Automated analysis can contain errors or miss clauses. Policies can change, and we may not find or correctly read every document. We do not guarantee that results are complete, accurate or current.`,
                    `A Risk Score is an estimate based on our analysis. It is not an official rating of any company or website.`
                ]
            },
            {
                title: "No accounts",
                body: [
                    `BYAN does not require an account. You do not need to sign up or sign in to use the service.`
                ]
            },
            {
                title: "Your submissions",
                body: [
                    `You are responsible for the website addresses and text you submit. Only submit material you are allowed to analyze, and do not submit personal information about other people unless you have a legitimate reason to do so.`
                ]
            },
            {
                title: "Public results",
                body: [
                    `Anyone who has a results link can open that result, as described in our Privacy Policy. Do not submit anything you want to keep private.`
                ]
            },
            {
                title: "Feedback",
                body: [
                    `If you vote on a finding or suggest a correction, you allow us to use that feedback to review and improve BYAN.`
                ]
            },
            {
                title: "Acceptable use",
                body: [
                    `You agree not to misuse BYAN. This includes attempting to disrupt or overload the service, bypass its security, scrape or resell its results in bulk without permission, or use it for unlawful purposes.`,
                    `Some features need an access code that we provide. Do not share the codes you have been given, and do not try to obtain codes you have not been given.`
                ]
            },
            {
                title: "Third-party websites and content",
                body: [
                    `The policies we analyze belong to their respective owners. BYAN is not affiliated with the websites you analyze, and we are not responsible for their content or practices.`
                ]
            },
            {
                title: "Intellectual property",
                body: [
                    `BYAN's name, logo, design and software belong to the BYAN team. You may use the results for your personal, educational or professional reference, but you may not copy or redistribute the service itself.`
                ]
            },
            {
                title: "Limitation of liability",
                body: [
                    `To the extent permitted by law, BYAN is provided "as is" and we are not liable for any loss or damage resulting from your use of, or reliance on, the service or its results.`
                ]
            },
            {
                title: "Privacy",
                body: [
                    "Your use of BYAN is also covered by our Privacy Policy, which explains how we handle your data.",
                ],
                link: {
                    url: "/privacy",
                    label: "Read BYAN's Privacy Policy",
                },
            },
            {
                title: "Changes to the service and these Terms",
                body: [
                    `We may update these Terms or change the service at any time. Continued use after changes means you accept the updated Terms.`
                ]
            },
            {
                title: "Governing law",
                body: [`These Terms are governed by the laws of the Kingdom of Saudi Arabia.`]
            },
            {
                title: "Contact us",
                body: [
                    "For questions about these Terms, use [the contact page](/contact).",
                ],
                link: {
                    url: "/contact",
                    label: "Contact us",
                },
            },
        ]
    },
    ar: {
        title: "شروط الاستخدام",
        updated: "آخر تحديث: 8 ديسمبر 2026",
        backLink: "→ العودة إلى الصفحة الرئيسية",
        intro: `تحكم هذه الشروط استخدامك لبيان. باستخدامك للخدمة فإنك توافق عليها. وإذا كنت لا توافق، فيرجى عدم استخدام بيان.`,
        sections: [
            {
                title: "الخدمة",
                body: [
                    `يحلل بيان شروط الخدمة وسياسات الخصوصية المتاحة للعموم للمواقع التي تدخلها، ويقدّم ملخصات بلغة بسيطة وبنودًا مميزة ودرجة مخاطر من 0 إلى 100.`
                ]
            },
            {
                title: "ليس استشارة قانونية",
                body: [
                    `بيان أداة آلية تقدم معلومات عامة فقط. ولا تُعد نتائجه، بما فيها درجات المخاطر والملخصات، استشارة قانونية ولا تنشئ علاقة بين محامٍ وموكّل.`,
                    `يرجى دائمًا قراءة المستندات الأصلية واستشارة مختص مؤهل قبل اتخاذ القرارات المهمة.`
                ]
            },
            {
                title: "الدقة والقيود",
                body: [
                    `قد يحتوي التحليل الآلي على أخطاء أو يغفل بعض البنود. وقد تتغير السياسات، وقد لا نتمكن من العثور على كل مستند أو قراءته بشكل صحيح. ولا نضمن أن النتائج كاملة أو دقيقة أو محدّثة.`,
                    `درجة المخاطر تقدير مبني على تحليلنا، وليست تصنيفًا رسميًا لأي شركة أو موقع.`
                ]
            },
            {
                title: "لا حسابات",
                body: [`لا يتطلب "بيان" إنشاء حساب. ولا تحتاج إلى التسجيل أو تسجيل الدخول لاستخدام الخدمة.`]
            },
            {
                title: "ما تقدمه",
                body: [
                    `أنت مسؤول عن عناوين المواقع والنصوص التي تقدمها. لا تقدّم إلا مواد يحق لك تحليلها، ولا تقدّم معلومات شخصية عن أشخاص آخرين إلا إذا كان لديك سبب مشروع لذلك.`
                ]
            },
            {
                title: "النتائج العامة",
                body: [
                    `يمكن لأي شخص يملك رابط نتيجة أن يفتح تلك النتيجة، وقد تظهر بعض التحليلات في صفحة "الأكثر تحليلًا" كما هو موضح في سياسة الخصوصية. لا تقدّم ما تريد إبقاءه خاصًا.`
                ]
            },
            {
                title: "الملاحظات",
                body: [`إذا صوّتّ على بند أو اقترحت تصحيحًا، فإنك تسمح لنا باستخدام هذه الملاحظات لمراجعة "بيان" وتحسينه.`]
            },
            {
                title: "الاستخدام المقبول",
                body: [
                    `توافق على عدم إساءة استخدام بيان، ويشمل ذلك محاولة تعطيل الخدمة أو إثقالها، أو تجاوز إجراءاتها الأمنية، أو جمع نتائجها بكميات كبيرة أو إعادة بيعها دون إذن، أو استخدامها لأغراض غير مشروعة.`,
                    `بعض الميزات تحتاج إلى رمز وصول نوفره نحن. لا تشارك الرموز التي أُعطيتها، ولا تحاول الحصول على رموز لم تُعطَ لك.`
                ]
            },
            {
                title: "المواقع والمحتوى التابع لأطراف ثالثة",
                body: [
                    `السياسات التي نحللها مملوكة لأصحابها. بيان غير تابع للمواقع التي تحللها، ولسنا مسؤولين عن محتواها أو ممارساتها.`
                ]
            },
            {
                title: "الملكية الفكرية",
                body: [
                    `اسم بيان وشعاره وتصميمه وبرمجياته مملوكة لفريق مشروع "بيان" للتخرج. يمكنك استخدام النتائج للرجوع الشخصي أو التعليمي أو المهني، ولا يجوز نسخ الخدمة نفسها أو إعادة توزيعها.`
                ]
            },
            {
                title: "حدود المسؤولية",
                body: [
                    `بالقدر الذي يسمح به النظام، تُقدَّم خدمة بيان "كما هي"، ولا نتحمل المسؤولية عن أي خسارة أو ضرر ناتج عن استخدامك للخدمة أو نتائجها أو اعتمادك عليها.`
                ]
            },
            {
                title: "الخصوصية",
                body: [`يخضع استخدامك لبيان أيضًا لسياسة الخصوصية الخاصة بنا، التي توضح كيفية تعاملنا مع بياناتك.`],
                link: {
                    url: "/privacy",
                    label: "اقرأ سياسة الخصوصية الخاصة بـ BYAN",
                },
            },
            {
                title: "التعديلات على الخدمة وعلى هذه الشروط",
                body: [`قد نحدّث هذه الشروط أو نغيّر الخدمة في أي وقت. ويعني استمرارك في الاستخدام بعد التعديل قبولك للشروط المحدّثة.`]
            },
            {
                title: "النظام الواجب التطبيق",
                body: [`تخضع هذه الشروط لأنظمة المملكة العربية السعودية.`]
            },
            {
                title: "تواصل معنا",
                body: [`للاستفسار عن هذه الشروط، تواصل معنا عبر [صفحة التواصل](/ar/contact).`],
                link: {
                    url: "/contact",
                    label: "تواصل معنا",
                },
            }
        ]
    }
};


export async function generateMetadata() {
    return pageMetadata("terms");
}


export default function TermsPage() {
    return (
        <div style={{ position: "relative", overflow: "hidden" }}>
            <TermsBackground />
            <div style={{ position: "relative", zIndex: 1 }}>
                <LegalLayout content={content} background />
            </div>
        </div>
    );
}