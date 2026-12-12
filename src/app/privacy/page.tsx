import LegalLayout from "../components/LegalLayout";
import { pageMetadata } from "@/lib/seo";


const content = {
    en: {
        title: "Privacy Policy",
        updated: "Last updated: December 8, 2026",
        backLink: "← Back to Homepage",
        intro: `This policy explains what personal data BYAN ("we", "us") handles when you use our website, which analyzes Terms of Service and Privacy Policies, and what rights you have under Saudi Arabia's Personal Data Protection Law (PDPL). BYAN does not require an account, so you can use it without giving us your name or creating a profile.`,
        sections: [
            {
                title: "Information we collect",
                body: [
                    { label: "Website addresses you submit:", text: "the address of a website you ask us to analyze. We fetch the public pages of that site to find its Terms and Privacy Policy." },
                    { label: "Screenshots you upload:", text: "if you upload screenshots of a policy, text is read from them in your browser. Only the extracted text is sent to us for analysis, and we do not store the screenshots." },
                    { label: "Analysis results:", text: "each result is stored under a unique link so it can be opened again. A result includes the website address, the date, the Risk Score, a summary, and the clauses we flagged, with short quotes from the policy." },
                    { label: "Public links:", text: "only the browser that ran an analysis can open its result. Anyone else who has the link sees a \u201cnot found\u201d message." },
                    { label: "Feedback on findings:", text: "if you vote on a finding (helpful or not helpful, with an optional suggested category), we store your vote, the analysis it refers to, and a hash of your IP address made with a secret key that only our server holds, so each visitor can vote once per finding." },
                    { label: "Contact messages:", text: "if you use the contact form, we receive your name, email address, topic and message by email, and we send a confirmation email to the address you gave. These messages are not stored in BYAN's database." },
                    { label: "Technical data:", text: "your IP address, which we use only in hashed form to limit how often the service can be used, and the standard request logs kept by our hosting provider, which can contain IP addresses that are not hashed." },
                    { label: "Access codes:", text: "some features need an access code that we provide. If you enter one, your browser stores a cookie that proves the code was accepted. The cookie does not contain the code itself." }
                ]
            },
         {
    title: "How we use your information",
    body: [
        {
            list: [
                `To analyze the websites or policy text you submit and to show you the results.`,
                `To keep the service secure, prevent abuse, and apply our daily, per-minute and per-hour usage limits.`,
                `To answer your messages sent through the contact form.`,
                `To review votes on findings and improve the accuracy of our analysis.`,
                `We do not sell your personal data, and we do not use it for advertising.`
            ]
        }
    ]
},
            {
                title: "Legal basis",
                body: [
                    `We process personal data based on your consent. You give consent when you submit a website address, upload screenshots, vote on a finding, or send us a message. You can withdraw consent at any time by emailing us as described in section 8, and you can ask us to delete stored data there too. Withdrawal does not affect processing that happened before it.`,
                    `We also process limited technical data, such as hashed IP addresses, where this is needed to operate, secure and protect the service from abuse. We keep this processing to what that purpose requires.`,
                    `Where the law requires us to keep or disclose data, we do so on the basis of that legal obligation.`
                ],
                link: {
                    url: "https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf",
                    label: "Read the PDPL (English, PDF) on the SDAIA website"
                }
            },
            {
                title: "Who we share data with",
                body: [
                    `We use the following service providers. Each processes data on our behalf and only for the purposes described in section 2:`,
                    {
                        list: [
                            { label: "Vercel:", text: "hosts the website and keeps server request logs. It may process data outside Saudi Arabia." },
                            { label: "Neon:", text: "stores analysis results, votes and limited usage records in a database hosted in the United States (AWS US East, N. Virginia)." },
                            { label: "Groq:", text: "receives the policy text to generate the AI analysis, outside Saudi Arabia." },
                            { label: "OpenAI:", text: "processes the policy text for analyses requested with an access code, outside Saudi Arabia." },
                            { label: "Resend:", text: "sends contact-form messages and confirmation emails. It may process them outside Saudi Arabia." },
                            { label: "Hugging Face:", text: "hosts the classifier used when the custom analysis option is selected. It receives individual sentences from the policy, not your identity, and may process them outside Saudi Arabia." }
                        ]
                    },
                    `When we analyze a website, our servers request its public pages. The website operator can see those requests.`,
                    `Our database is hosted in the United States, and several other providers listed above also process data outside Saudi Arabia. We are reviewing the safeguards the PDPL requires for these transfers and will update this section when they are in place. Until then, do not submit personal information you do not want processed outside Saudi Arabia.`,
                    `We may disclose information when required by law or by a competent authority. We do not share personal data with advertisers, data brokers or analytics companies.`
                ]
            },
            {
                title: "Data retention",
                body: [
                    {
                        list: [
                            { label: "Analysis results:", text: "remain available until you ask us to delete them. We do not delete them automatically." },
                            { label: "Votes on findings:", text: "kept for as long as needed to review and improve the analysis." },
                            { label: "Usage-limit records (hashed IP addresses):", text: "kept for 2 days. Analysis event logs, which contain no personal data, are kept for about 60 days." },
                            { label: "Contact messages:", text: "sent to our team by email and not stored in BYAN's database. They stay in the team's email account until we delete them." },
                            { label: "Access-code cookies:", text: "expire after 30 days. Reviewer cookies expire after 8 hours." }
                        ]
                    }
                ]
            },
            {
                title: "Cookies and local storage",
                body: [
                    `BYAN does not use advertising cookies or third-party analytics.`,
                    `Your browser stores a few preferences on your device: the light or dark theme, the language, the text size, whether you have seen the tutorial, and your vote on a finding. This data stays on your device, and you can clear it in your browser settings.`,
                    `Access-code and reviewer cookies are secure, HTTP-only cookies that keep that access active. They are used only for the features they support.`,
                    `A results cookie is also set when you run an analysis. It is a random, secure, HTTP-only cookie. The server keeps only a hashed copy of it, so only your browser can open the results it made. It expires after 30 days.`
                ]
            },
            {
                title: "Data security",
                body: [
                    `We store IP addresses in our own database only as keyed hashes, and we use secure connections (HTTPS) for the service. We apply other reasonable technical and organizational measures to protect your data. No system is completely secure, so we cannot guarantee absolute security.`
                ]
            },
            {
                title: "Your rights",
                body: [
                    `Under the PDPL you have the right to be informed about how your data is processed, to access your data, to request its correction, completion or update, to request its destruction when it is no longer needed, and to withdraw your consent.`,
                    `To exercise these rights, email [contact@byan.website](mailto:contact@byan.website) with "Data request" in the subject. If you want a specific analysis deleted, include its results link.`,
                    `If you believe your data has not been handled properly, please contact us first. You may also complain to the competent authority, the Saudi Data and Artificial Intelligence Authority (SDAIA).`
                ]
            },
            {
                title: "Minors",
                body: [
                    `BYAN is not directed at anyone under 18 years old, and we do not knowingly collect personal data from them.`
                ]
            },
            {
                title: "Automated analysis",
                body: [
                    `Analysis results are generated automatically using AI and rule-based checks. They may be incomplete or inaccurate. A Risk Score describes the wording of a policy, not a company's actual practices, and BYAN does not make decisions about you.`
                ]
            },
            {
                title: "Changes to this policy",
                body: [`We may update this policy from time to time. The "Last updated" date above shows the latest version.`]
            },
            {
                title: "Contact us",
                body: [
                    `The data controller is the BYAN team. For privacy questions or requests, email [contact@byan.website](mailto:contact@byan.website).`
                ],
                link: {
                    url: "/contact",
                    label: "Contact us"
                }
            }
        ]
    },
    ar: {
        title: "سياسة الخصوصية",
        updated: "آخر تحديث: 8 ديسمبر 2026",
        backLink: "→ العودة إلى الصفحة الرئيسية",
        intro: `توضح هذه السياسة البيانات الشخصية التي يعالجها "بيان" ("نحن") عند استخدامك موقعنا الذي يحلل شروط الخدمة وسياسات الخصوصية، والحقوق المتاحة لك بموجب نظام حماية البيانات الشخصية (PDPL) في المملكة العربية السعودية. لا يتطلب "بيان" إنشاء حساب، فلا تحتاج إلى تقديم اسمك أو إنشاء ملف شخصي لاستخدامه.`,
        sections: [
            {
                title: "المعلومات التي نجمعها",
                body: [
                    { label: "روابط المواقع التي تقدمها:", text: "عنوان الموقع الذي تطلب تحليله. نجلب الصفحات العامة من ذلك الموقع للعثور على شروط الخدمة وسياسة الخصوصية فيه." },
                    { label: "لقطات الشاشة التي ترفعها:", text: "إذا رفعت لقطات شاشة لسياسة ما، يُقرأ النص منها في متصفحك. ولا يُرسل إلينا سوى النص المستخرج لتحليله، ولا نحفظ لقطات الشاشة." },
                    { label: "نتائج التحليل:", text: "تُحفظ كل نتيجة برابط فريد حتى تتمكن من فتحها لاحقًا. وتتضمن النتيجة عنوان الموقع وتاريخ التحليل ودرجة المخاطر وملخصًا والبنود التي وضعناها عليها مع اقتباسات قصيرة من السياسة." },
                    { label: "الروابط العامة:", text: "لا يمكن فتح النتيجة إلا من المتصفح الذي أجرى التحليل. ويرى أي شخص آخر يملك الرابط رسالة «لم يُعثر على النتيجة»." },
                    { label: "ملاحظاتك على البنود:", text: "إذا صوّتّ على بند (مفيد أو غير مفيد، مع فئة مقترحة اختيارية)، نحفظ تصويتك والتحليل الذي يتعلق به، وتجزئة لعنوان بروتوكول الإنترنت (IP) الخاص بك باستخدام مفتاح سري لا يملكه إلا خادمنا، حتى يصوّت كل زائر مرة واحدة على كل بند." },
                    { label: "رسائل التواصل:", text: "إذا استخدمت نموذج التواصل، نستلم اسمك وبريدك الإلكتروني وموضوع الرسالة ونصها عبر البريد الإلكتروني، ونرسل رسالة تأكيد إلى البريد الذي أدخلته. ولا تُحفظ هذه الرسائل في قاعدة بيانات بيان." },
                    { label: "البيانات التقنية:", text: "عنوان بروتوكول الإنترنت (IP) الخاص بك، ونستخدمه بصيغة مُجزّأة فقط للحد من عدد مرات استخدام الخدمة، وسجلات الطلبات المعتادة التي يحتفظ بها مزوّد الاستضافة، وقد تتضمن هذه السجلات عناوين IP غير مُجزّأة." },
                    { label: "رموز الوصول:", text: "بعض الميزات تحتاج إلى رمز وصول نوفره نحن. إذا أدخلته، يحفظ متصفحك ملف تعريف (Cookie) يثبت قبول الرمز، ولا يحتوي على الرمز نفسه." }
                ]
            },
     {
    title: "كيف نستخدم معلوماتك",
    body: [
        {
            list: [
                `لتحليل المواقع أو نص السياسات الذي تقدمه، ولعرض النتائج لك.`,
                `للحفاظ على أمان الخدمة ومنع إساءة الاستخدام وتطبيق حدودنا اليومية والدقيقة والساعية للاستخدام.`,
                `للرد على رسائلك المرسلة عبر نموذج التواصل.`,
                `لمراجعة التصويت على البنود وتحسين دقة التحليل.`,
                `نحن لا نبيع بياناتك الشخصية، ولا نستخدمها للإعلان.`
            ]
        }
    ]
},
            {
                title: "الأساس النظامي",
                body: [
                    `نعالج بياناتك الشخصية استنادًا إلى موافقتك. وتمنح الموافقة عند تقديم عنوان موقع، أو رفع لقطات شاشة، أو التصويت على بند، أو إرسال رسالة إلينا. ويمكنك سحب موافقتك في أي وقت عبر مراسلتنا كما هو موضح في القسم 8، ويمكنك طلب حذف البيانات المحفوظة هناك أيضًا. ولا يؤثر السحب في المعالجة التي تمت قبله.`,
                    `كما نعالج بيانات تقنية محدودة، مثل عناوين بروتوكول الإنترنت المُجزّأة، عندما يكون ذلك لازمًا لتشغيل الخدمة وتأمينها وحمايتها من إساءة الاستخدام، ونقصر هذه المعالجة على ما يقتضيه هذا الغرض.`,
                    `وحيث يوجب النظام حفظ البيانات أو الإفصاح عنها، نفعل ذلك استنادًا إلى هذا الالتزام النظامي.`
                ],
                link: {
                    url: "https://sdaia.gov.sa/ar/SDAIA/about/Documents/PersonalData.pdf",
                    label: "اطلع على النظام (PDF) في موقع سدايا"
                }
            },
            {
                title: "مع من نشارك البيانات",
                body: [
                    `نستعين بمزوّدي الخدمة التالية، ويعالج كل منهم البيانات نيابةً عنا وللأغراض الموضحة في القسم 2 فقط:`,
                    {
                        list: [
                            { label: "Vercel:", text: "تستضيف الموقع وتحتفظ بسجلات طلبات الخادم، وقد تعالج البيانات خارج المملكة العربية السعودية." },
                            { label: "Neon:", text: "تخزن نتائج التحليل والتصويتات وسجلات الاستخدام المحدودة في قاعدة بيانات مستضافة في الولايات المتحدة (شرق الولايات المتحدة، ولاية فرجينيا الشمالية)." },
                            { label: "Groq:", text: "تستقبل نص السياسة لتوليد تحليل الذكاء الاصطناعي، وتعالجه خارج المملكة العربية السعودية." },
                            { label: "OpenAI:", text: "تعالج نص السياسة للتحليلات المطلوبة برمز وصول، وذلك خارج المملكة العربية السعودية." },
                            { label: "Resend:", text: "ترسل رسائل نموذج التواصل ورسائل التأكيد، وقد تعالجها خارج المملكة العربية السعودية." },
                            { label: "Hugging Face:", text: "تستضيف المصنِّف المستخدم عند اختيار خيار التحليل المخصص، وتتلقى جُمَلًا فردية من السياسة لا هويتك، وقد تعالجها خارج المملكة العربية السعودية." }
                        ]
                    },
                    `عند تحليل موقع، تطلب خوادمنا صفحاته العامة، ويمكن لمشغّل الموقع رؤية تلك الطلبات.`,
                    `قاعدة بياناتنا مستضافة في الولايات المتحدة، ويعالج مزوّدو الخدمة الآخرون المذكورون أعلاه البيانات خارج المملكة العربية السعودية. ونراجع الضمانات التي يشترطها النظام لهذه النقلات، وسنحدّث هذا القسم عند توفرها. وإلى ذلك الحين، لا ترسل معلومات شخصية لا تريد أن تُعالج خارج المملكة إلى "بيان".`,
                    `قد نفصح عن المعلومات عندما يقتضي النظام ذلك أو تطلبه جهة مختصة. ولا نشارك البيانات الشخصية مع جهات إعلانية أو وسطاء بيانات أو شركات تحليلات.`
                ]
            },
            {
                title: "الاحتفاظ بالبيانات",
                body: [
                    {
                        list: [
                            { label: "نتائج التحليل:", text: "تبقى متاحة حتى تطلب حذفها. ولا نحذفها تلقائيًا." },
                            { label: "التصويتات على البنود:", text: "تُحفظ للمدة اللازمة لمراجعة التحليل وتحسينه." },
                            { label: "سجلات حدود الاستخدام (عناوين بروتوكول الإنترنت المُجزّأة):", text: "تُحفظ لمدة يومين. وتُحفظ سجلات أحداث التحليل، التي لا تحتوي على بيانات شخصية، لمدة 60 يومًا تقريبًا." },
                            { label: "رسائل التواصل:", text: "تُرسل إلى فريقنا بالبريد الإلكتروني، ولا تُحفظ في قاعدة بيانات بيان، وتبقى في صندوق بريد الفريق حتى نحذفها." },
                            { label: "ملفات تعريف رموز الوصول:", text: "تنتهي صلاحيتها بعد 30 يومًا. وملفات تعريف المراجعين تنتهي بعد 8 ساعات." }
                        ]
                    }
                ]
            },
            {
                title: "ملفات تعريف الارتباط والتخزين المحلي",
                body: [
                    `لا يستخدم "بيان" ملفات تعريف إعلانية ولا أدوات تحليلات من أطراف ثالثة.`,
                    `يحفظ متصفحك بعض التفضيلات على جهازك: السمة الفاتحة أو الداكنة، واللغة، وحجم النص، وما إذا كنت قد شاهدت الدليل التعريفي، وتصويتك على أي بند. تبقى هذه البيانات على جهازك، ويمكنك مسحها من إعدادات متصفحك.`,
                    `ملفات تعريف رموز الوصول وملفات تعريف المراجعين آمنة وغير متاحة للنصوص البرمجية في المتصفح، وتُستخدم فقط لإبقاء الوصول الذي تدعمه هذه الميزات فعّالًا.`,
                    `ويُحفظ ملف تعريف للنتائج عند تشغيل تحليل: ملف عشوائي آمن وغير متاح للنصوص البرمجية، ولا يحتفظ الخادم منه إلا بنسخة مُجزّأة مرتبطة بنتائجك، لذلك لا يمكن فتح النتيجة إلا من متصفحك. تنتهي صلاحيته بعد 30 يومًا.`
                ]
            },
            {
                title: "أمن البيانات",
                body: [
                    `نحفظ عناوين بروتوكول الإنترنت في قاعدة بياناتنا بصيغة تجزئة مع مفتاح سري فقط، ونستخدم اتصالًا آمنًا (HTTPS) للخدمة. ونطبّق إجراءات تقنية وتنظيمية معقولة أخرى لحماية بياناتك. ولا يوجد نظام آمن بالكامل، لذلك لا يمكننا ضمان أمان مطلق.`
                ]
            },
            {
                title: "حقوقك",
                body: [
                    `بموجب نظام حماية البيانات الشخصية، يحق لك العلم بكيفية معالجة بياناتك، والاطلاع عليها، وطلب تصحيحها أو استكمالها أو تحديثها، وطلب إتلافها عندما تنتفي الحاجة إليها، وسحب موافقتك.`,
                    `لممارسة هذه الحقوق، راسلنا على [contact@byan.website](mailto:contact@byan.website) بعنوان "طلب بيانات". وإذا أردت حذف تحليل محدد، فأرفق رابط نتيجته.`,
                    `إذا رأيت أن بياناتك لم تُعالج على الوجه الصحيح، فيرجى التواصل معنا أولًا. ويمكنك أيضًا تقديم شكوى إلى الجهة المختصة، وهي الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).`
                ]
            },
            {
                title: "القاصرون",
                body: [
                    `بيان غير موجّه لمن هم دون سن 18 عامًا، ولا نجمع بياناتهم الشخصية عن علم. وإذا رأيت أن شخصًا دون 18 عامًا أرسل إلينا بيانات شخصية، فراسلنا وسنحذفها.`
                ]
            },
            {
                title: "التحليل الآلي",
                body: [
                    `تُنتج نتائج التحليل تلقائيًا باستخدام الذكاء الاصطناعي وفحوصات قائمة على القواعد. وقد تكون غير مكتملة أو غير دقيقة. ودرجة المخاطر تصف صياغة السياسة، لا الممارسات الفعلية لأي جهة، و"بيان" لا يتخذ قرارات بشأنك.`
                ]
            },
            {
                title: "التعديلات على هذه السياسة",
                body: [`قد نحدّث هذه السياسة من وقت لآخر، ويوضح تاريخ "آخر تحديث" أعلاه أحدث نسخة.`]
            },
            {
                title: "تواصل معنا",
                body: [
                    `مسؤول معالجة البيانات هو فريق مشروع "بيان" للتخرج. للاستفسارات أو الطلبات المتعلقة بالخصوصية، راسلنا على [contact@byan.website](mailto:contact@byan.website).`
                ],
                link: {
                    url: "/contact",
                    label: "تواصل معنا",
                }
            }
        ]
    }
};


export async function generateMetadata() {
    return pageMetadata("privacy");
}


export default function PrivacyPage() {
    return <LegalLayout content={content} />;
}