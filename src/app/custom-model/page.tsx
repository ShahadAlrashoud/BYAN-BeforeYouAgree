"use client";
 
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useTheme } from "../providers";
 
// Figures from the baseline write-up (189 held-out test sentences). "Any-match" counts a prediction as
// correct if it matches any label on the sentence; "strict" needs an exact match.
const content = {
    en: {
        title: "The BYAN custom model",
        intro:
            "The custom model is a classifier that BYAN trained on its own labelled privacy-policy sentences. It sorts each clause of a policy into one of three categories. OpenAI writes the summary and explanations, so the custom analysis reads like the full analysis.",
        howTitle: "How it works in an analysis",
        how: [
            "The analysis finds the clauses in the policy and checks that each quote appears word for word.",
            "The classifier gives each verified clause one category.",
            "OpenAI writes the summary, the plain explanation, the risk reason and the suggested action.",
            "The classifier only chooses the category. It does not write text or decide the severity.",
        ],
        catsTitle: "The three categories",
        cats: [
            ["Data Collection", "What information is collected about you, such as location, activity or devices."],
            ["Third-Party Sharing", "Who receives your information, such as advertisers and partners."],
            ["Data Retention", "How long your information is kept, and the rules that decide it."],
        ],
        trainTitle: "How it was trained",
        train:
            "The model is xlm-roberta-base, fine-tuned on 722 labelled sentences (608 English and 148 Arabic) from privacy policies. Sentences with two labels were removed from training. It trained for 4 epochs with a learning rate of 2e-5 and a batch size of 16, on a Google Colab T4 GPU. Three training runs were made with seeds 42, 1 and 2. The model used in BYAN is the seed 1 run.",
        resultsTitle: "How well it works",
        resultsIntro:
            "All models were scored on the same 189 held-out sentences (152 English, 37 Arabic). Each model was given the same test set, and none of its test sentences appear in training.",
        tableHead: ["Model", "Any-match", "Strict"],
        table: [
            ["Fine-tuned, seed 42", "98.9%", "92.6%"],
            ["Fine-tuned, seed 1 (used in BYAN)", "96.8%", "90.5%"],
            ["Fine-tuned, seed 2", "99.5%", "93.1%"],
            ["Fine-tuned, mean of 3 seeds", "98.4%", "92.1%"],
            ["OpenAI gpt-4o-mini", "95.8%", "89.4%"],
            ["Groq openai/gpt-oss-120b", "93.7%", "87.3%"],
            ["Always \"Data Collection\"", "59.3%", "—"],
        ],
        resultsNotes: [
            "The three fine-tuned runs differ by about 2 percentage points, so small gaps between models should be read with care.",
            "Compared with Groq, the fine-tuned model (seed 42) was significantly better (p = 0.013). Compared with OpenAI, the difference was not significant (p = 0.11).",
            "By language (seed 42): 99.3% English and 97.3% Arabic. OpenAI scored 95.4% English and 97.3% Arabic. Groq scored 92.8% English and 97.3% Arabic.",
        ],
        examplesTitle: "Examples from our tests",
        examples: [
            "A sentence about sharing data with advertisers was labelled Third-Party Sharing with a score of 0.99.",
            "A sentence about how long information is kept was labelled Data Collection with a score of 0.46. A low score means the model is less sure, so treat that category with caution.",
        ],
        limitsTitle: "What it cannot do",
        limits: [
            "The test sentences come from the same kinds of policies as the training data, so results on policies it has never seen may be lower.",
            "The training set is small (722 sentences), which is the likely reason the seeds differ.",
            "The test set is close to its ceiling, so the models are hard to separate. A harder test set would be needed to show a larger difference.",
            "The categories are BYAN's own definitions. They have not been checked against written annotation guidelines.",
            "It only knows three categories. Other kinds of risk are not labelled by the model.",
            "It is not legal advice. Check the original policy before making decisions.",
        ],
        feedbackTitle: "Feedback",
        feedback:
            "Each finding has thumbs up and down buttons. Votes are reviewed by a person before any change to the model, so the model is not trained on unchecked votes.",
        back: "Back to analysis",
        tabV1: "version 1 ",
        tabV2: "version 2 ",
    },
    ar: {
        title: "النموذج المخصص لـ BYAN",
        intro:
            "النموذج المخصص مصنِّف دربته BYAN على جمل مصنَّفة من سياسات الخصوصية. يضع كل بند في السياسة ضمن إحدى ثلاث فئات. ويكتب OpenAI الملخص والشرح، لذلك يبدو التحليل المخصص قريبًا من التحليل الكامل.",
        howTitle: "كيف يعمل في التحليل",
        how: [
            "يجد التحليل البنود في السياسة، ويتحقق من أن كل اقتباس موجود حرفيًا.",
            "يعطي المصنِّف كل بند تم التحقق منه فئة واحدة.",
            "يكتب OpenAI الملخص والشرح المبسّط وسبب الخطورة والإجراء المقترح.",
            "المصنِّف يختار الفئة فقط. لا يكتب النص ولا يحدد درجة الخطورة.",
        ],
        catsTitle: "الفئات الثلاث",
        cats: [
            ["جمع البيانات", "ما المعلومات التي تُجمع عنك، مثل الموقع والنشاط والأجهزة."],
            ["مشاركة مع أطراف ثالثة", "من يستلم معلوماتك، مثل المعلنين والشركاء."],
            ["الاحتفاظ بالبيانات", "المدة التي تُحفظ فيها معلوماتك، والقواعد التي تحدد ذلك."],
        ],
        trainTitle: "كيف تم تدريبه",
        train:
            "النموذج هو xlm-roberta-base، تم ضبطه على 722 جملة مصنَّفة من سياسات الخصوصية (608 إنجليزية و148 عربية). حُذفت الجمل ذات التصنيفين من التدريب. تدرّب لمدة 4 دورات، بمعدل تعلّم 2e-5 وحجم دفعة 16، على وحدة معالجة T4 في Google Colab. أُجريت ثلاث مرات تدريب بالبذور 42 و1 و2. النموذج المستخدم في BYAN هو تشغيل البذرة 1.",
        resultsTitle: "مدى دقته",
        resultsIntro:
            "قيست جميع النماذج على نفس 189 جملة اختبار لم تُستخدم في التدريب (152 إنجليزية و37 عربية).",
        tableHead: ["النموذج", "المطابقة الواسعة", "المطابقة الدقيقة"],
        table: [
            ["مضبوط، البذرة 42", "98.9%", "92.6%"],
            ["مضبوط، البذرة 1 (المستخدم في BYAN)", "96.8%", "90.5%"],
            ["مضبوط، البذرة 2", "99.5%", "93.1%"],
            ["مضبوط، متوسط 3 بذور", "98.4%", "92.1%"],
            ["OpenAI gpt-4o-mini", "95.8%", "89.4%"],
            ["Groq openai/gpt-oss-120b", "93.7%", "87.3%"],
            ["دائمًا «جمع البيانات»", "59.3%", "—"],
        ],
        resultsNotes: [
            "تختلف تشغيلات النموذج الثلاثة بحوالي نقطتين مئويتين، لذلك يجب قراءة الفروق الصغيرة بحذر.",
            "مقارنة بـ Groq، كان النموذج المضبوط (البذرة 42) أفضل بشكل ملحوظ إحصائيًا (p = 0.013). ومقارنة بـ OpenAI لم يكن الفرق ملحوظًا (p = 0.11).",
            "حسب اللغة (البذرة 42): 99.3% إنجليزي و97.3% عربي. سجل OpenAI 95.4% إنجليزي و97.3% عربي. وسجل Groq 92.8% إنجليزي و97.3% عربي.",
        ],
        examplesTitle: "أمثلة من اختباراتنا",
        examples: [
            "جملة عن مشاركة البيانات مع المعلنين صُنِّفت «مشاركة مع أطراف ثالثة» بدرجة 0.99.",
            "جملة عن مدة حفظ المعلومات صُنِّفت «جمع البيانات» بدرجة 0.46. الدرجة المنخفضة تعني أن النموذج أقل تأكدًا، فتعامل مع هذه الفئة بحذر.",
        ],
        limitsTitle: "ما الذي لا يستطيع فعله",
        limits: [
            "جمل الاختبار من نفس أنواع السياسات المستخدمة في التدريب، لذلك قد تكون النتائج أقل على سياسات لم يرها.",
            "مجموعة التدريب صغيرة (722 جملة)، وهذا على الأرجح سبب اختلاف البذور.",
            "مجموعة الاختبار قريبة من سقفها، لذلك يصعب الفصل بين النماذج. يلزم اختبار أصعب لإظهار فرق أكبر.",
            "الفئات تعريفات خاصة بـ BYAN، ولم تُراجع مقابل إرشادات تصنيف مكتوبة.",
            "يعرف ثلاث فئات فقط، ولا يصنف أنواع المخاطر الأخرى.",
            "هذا ليس استشارة قانونية. راجع السياسة الأصلية قبل اتخاذ القرارات.",
        ],
        feedbackTitle: "الملاحظات",
        feedback:
            "لكل نتيجة أزرار إعجاب وعدم إعجاب. يراجع شخص الملاحظات قبل أي تغيير في النموذج، فلا يتدرب النموذج على تصويتات غير مراجعة.",
        back: "العودة إلى التحليل",
        tabV1: "v1",
        tabV2: "v2 (الحالي)",
    },
} as const;
 
// Version 2: the model described in the final report. Same keys as `content`, so both versions render the same way.
const v2Content = {
    en: {
        title: "The BYAN custom model",
        intro:
            "The updated model is trained on about 7,100 labelled sentences in Arabic and English. It sets a category only for the categories that passed our accuracy test in every healthy training run. For every other clause, the AI's category is kept.",
        howTitle: "How it works in an analysis",
        how: [
            "The AI finds the clauses in the policy. Each quote must match the policy text exactly, after HTML codes are decoded. Close matches are rejected.",
            "The classifier reads each verified clause and gives it a category and a confidence score.",
            "If the category is one of the approved ones for that language and the confidence is at least 70%, the classifier's category is used. Otherwise the AI's category is kept.",
            "Each finding records which method chose its category, so you can see it on the result.",
            "OpenAI writes the summary, the explanations and the suggested actions. Groq translates the text.",
        ],
        catsTitle: "Categories the classifier can set",
        cats: [
            ["Arabic", "Data collection; data security; user choice and control."],
            ["English", "International data transfers; tracking and advertising."],
        ],
        trainTitle: "How it was trained",
        train:
            "The model is xlm-roberta-base, fine-tuned for 4 epochs with a learning rate of 2e-5, a batch size of 16, and a maximum length of 256 tokens. Arabic sentences come from the Saudi Privacy Policy Dataset (human-annotated, MIT license). English sentences come from the OPPT dataset, whose labels were produced by three AI models agreeing (CC BY-NC 4.0). Categories with fewer than 100 training examples were not trained. Sentences that appeared in both training and test sets were removed from the test set.",
        resultsTitle: "How well it works",
        resultsIntro:
            "Each category had to reach at least 85% precision and 85% recall on a held-out test set of 1,140 sentences, with the threshold fixed at 70%. The bar was set before the results were read. Results differ between training runs, so a category is used only if it passed in every healthy run.",
        tableHead: ["Category", "Arabic", "English"],
        table: [
            ["Data collection", "Used", "Not used"],
            ["Data security", "Used", "Not used"],
            ["User choice and control", "Used", "Not used"],
            ["International data transfers", "Not used", "Used"],
            ["Tracking and advertising", "Not used", "Used"],
            ["Data retention", "Not used", "Not used"],
            ["Third-party sharing", "Not used", "Not used"],
            ["Data access and deletion", "Not used", "Not used"],
            ["Other", "Not used", "Not used"],
            ["Breach notification", "Not used", "Not applicable"],
        ],
        resultsNotes: [
            "'Used' means the category passed in every healthy training run. 'Not used' means the AI's category is kept.",
            "Some passing categories rest on small test sets of 15 to 40 sentences, so a few mistakes could change the result.",
            "We have not yet compared the classifier with the AI on the same human-checked test set, so we make no claim that it is more accurate.",
        ],
        examplesTitle: "What the result shows",
        examples: [
            "On a live Mobily Pay analysis, the classifier scored each finding, but kept the AI's category, because none of its categories were in the approved list for English.",
            "The scores are shown for transparency. A score below 70% always keeps the AI's category.",
        ],
        limitsTitle: "What it cannot do",
        limits: [
            "English labels were produced by AI models, so English results show agreement with those labels, not with human judgment.",
            "Arabic test sentences were split by sentence, not by policy. Some company wording may appear in both training and test sets.",
            "Only a few categories are trusted in each language. Most findings keep the AI's category.",
            "Some categories, such as selling personal data and sensitive data, have too few examples to train yet.",
            "It is not legal advice. Check the original policy before making decisions.",
        ],
        feedbackTitle: "Feedback",
        feedback:
            "Each finding has thumbs up and down buttons. A person reviews every vote before it can be used. The model is not trained on unchecked votes, and any retrained model must pass the same accuracy test before it is used.",
        back: "Back to analysis",
        tabV1: "version 1 ",
        tabV2: "version 2 ",
    },
    ar: {
        title: "النموذج المخصص لـ BYAN",
        intro:
            "النموذج المحدّث مدرَّب على نحو 7,100 جملة مصنَّفة بالعربية والإنجليزية. يحدد فئة فقط للفئات التي اجتازت اختبار الدقة في كل تشغيل تدريب سليم. ولكل بند آخر تُحتفظ فئة الذكاء الاصطناعي.",
        howTitle: "كيف يعمل في التحليل",
        how: [
            "يجد الذكاء الاصطناعي البنود في السياسة. يجب أن يطابق كل اقتباس نص السياسة تمامًا بعد فك رموز HTML. المطابقات القريبة تُرفض.",
            "يقرأ المصنِّف كل بند تم التحقق منه ويعطيه فئة ودرجة ثقة.",
            "إذا كانت الفئة من الفئات المعتمدة لتلك اللغة وكانت الثقة 70% أو أكثر، تُستخدم فئة المصنِّف. وإلا تُحتفظ بفئة الذكاء الاصطناعي.",
            "يسجل كل نتيجة الطريقة التي اختارت فئتها، فيمكنك رؤيتها في النتيجة.",
            "يكتب OpenAI الملخص والشروحات والإجراءات المقترحة. ويترجم Groq النص.",
        ],
        catsTitle: "الفئات التي يمكن للمصنِّف تحديدها",
        cats: [
            ["العربية", "جمع البيانات؛ أمن البيانات؛ اختيار المستخدم والتحكم."],
            ["الإنجليزية", "نقل البيانات الدولي؛ التتبع والإعلان."],
        ],
        trainTitle: "كيف تم تدريبه",
        train:
            "النموذج هو xlm-roberta-base، ضُبط لمدة 4 دورات بمعدل تعلّم 2e-5 وحجم دفعة 16 وطول أقصى 256 رمزًا. جمل العربية من مجموعة سياسات الخصوصية السعودية (مصنّفة يدويًا، ترخيص MIT). جمل الإنجليزية من مجموعة OPPT، وصُنِّفت بموافقة ثلاثة نماذج ذكاء اصطناعي (ترخيص CC BY-NC 4.0). لم تُدرَّب الفئات التي لديها أقل من 100 مثال. وأُزيلت من مجموعة الاختبار الجمل التي ظهرت في التدريب والاختبار معًا.",
        resultsTitle: "مدى دقته",
        resultsIntro:
            "كان على كل فئة أن تحقق دقة 85% على الأقل واستدعاء 85% على الأقل في مجموعة اختبار من 1,140 جملة، مع عتبة ثابتة 70%. حُدد هذا المعيار قبل قراءة النتائج. تختلف النتائج بين تشغيلات التدريب، لذلك لا تُستخدم فئة إلا إذا اجتازت في كل تشغيل سليم.",
        tableHead: ["الفئة", "العربية", "الإنجليزية"],
        table: [
            ["جمع البيانات", "مستخدمة", "غير مستخدمة"],
            ["أمن البيانات", "مستخدمة", "غير مستخدمة"],
            ["اختيار المستخدم والتحكم", "مستخدمة", "غير مستخدمة"],
            ["نقل البيانات الدولي", "غير مستخدمة", "مستخدمة"],
            ["التتبع والإعلان", "غير مستخدمة", "مستخدمة"],
            ["الاحتفاظ بالبيانات", "غير مستخدمة", "غير مستخدمة"],
            ["المشاركة مع أطراف ثالثة", "غير مستخدمة", "غير مستخدمة"],
            ["الوصول إلى البيانات وحذفها", "غير مستخدمة", "غير مستخدمة"],
            ["أخرى", "غير مستخدمة", "غير مستخدمة"],
            ["إشعار بتسرب البيانات", "غير مستخدمة", "لا ينطبق"],
        ],
        resultsNotes: [
            "«مستخدمة» تعني أن الفئة اجتازت في كل تشغيل تدريب سليم. «غير مستخدمة» تعني أن فئة الذكاء الاصطناعي تُحتفظ.",
            "بعض الفئات الناجحة تستند إلى مجموعات اختبار صغيرة من 15 إلى 40 جملة، لذلك قد يغيّر خطأ قليل النتيجة.",
            "لم نقارن المصنِّف بالذكاء الاصطناعي على مجموعة اختبار واحدة مراجَعة يدويًا، لذلك لا ندّعي أنه أدق.",
        ],
        examplesTitle: "ماذا تُظهر النتيجة",
        examples: [
            "في تحليل مباشر لـ Mobily Pay، سجّل المصنِّف درجة لكل نتيجة، لكنه أبقى فئة الذكاء الاصطناعي، لأن أيًّا من فئاته لم يكن ضمن القائمة المعتمدة للإنجليزية.",
            "تُعرض الدرجات للشفافية. الدرجة أقل من 70% تُبقي فئة الذكاء الاصطناعي دائمًا.",
        ],
        limitsTitle: "ما الذي لا يستطيع فعله",
        limits: [
            "صُنِّفت الجمل الإنجليزية بواسطة نماذج ذكاء اصطناعي، لذلك تُظهر نتائج الإنجليزية التوافق مع تلك التصنيفات، لا مع حكم بشري.",
            "قُسمت جمل الاختبار العربية حسب الجملة، لا حسب السياسة. وقد تظهر صياغة الشركة نفسها في التدريب والاختبار معًا.",
            "لا تُعتمد إلا بضع فئات في كل لغة. ومعظم النتائج تُبقي فئة الذكاء الاصطناعي.",
            "بعض الفئات، مثل بيع البيانات الشخصية والبيانات الحساسة، لديها أمثلة قليلة جدًا للتدريب حتى الآن.",
            "هذا ليس استشارة قانونية. راجع السياسة الأصلية قبل اتخاذ القرارات.",
        ],
        feedbackTitle: "الملاحظات",
        feedback:
            "لكل نتيجة أزرار إعجاب وعدم إعجاب. يراجع شخص كل تصويت قبل استخدامه. لا يتدرب النموذج على تصويتات غير مراجعة، وأي نموذج يُعاد تدريبه يجب أن يجتاز الاختبار نفسه قبل استخدامه.",
        back: "العودة إلى التحليل",
        tabV1: "v1",
        tabV2: "v2 (الحالي)",
    },
} as const;
 
export default function CustomModelPage() {
    const { lang, colors } = useTheme();
    const isAr = lang === "ar";
    const c = content[lang === "ar" ? "ar" : "en"];
    const [version, setVersion] = useState<"v1" | "v2">("v2");
    // The body below reads from d, which is the selected version's text
    const d = version === "v2" ? v2Content[lang === "ar" ? "ar" : "en"] : c;
 
    const wrap: CSSProperties = {
        maxWidth: 760,
        margin: "0 auto",
        padding: "32px 16px 64px",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        color: colors.heading,
        textAlign: isAr ? "right" : "left",
        lineHeight: 1.7,
    };
 
    const box: CSSProperties = {
        padding: 28,
        borderRadius: 16,
        background: colors.card,
        border: `1px solid ${colors.border}`,
        display: "flex",
        flexDirection: "column",
        gap: 28,
    };
    const block: CSSProperties = { display: "flex", flexDirection: "column", gap: 10 };
    const card: CSSProperties = {
        padding: 20,
        borderRadius: 16,
        background: colors.card,
        border: `1px solid ${colors.border}`,
        display: "flex",
        flexDirection: "column",
        gap: 10,
    };
 
    const h2: CSSProperties = { margin: 0, fontSize: "1.15rem", fontWeight: 700 };
    const muted: CSSProperties = { margin: 0, color: colors.muted, fontSize: "0.9rem" };
    const listStyle: CSSProperties = { margin: 0, paddingInlineStart: 20, display: "flex", flexDirection: "column", gap: 6 };
    const plainList: CSSProperties = { ...listStyle, listStyle: "none", paddingInlineStart: 0 };
    const cell: CSSProperties = { padding: "8px 10px", borderBottom: `1px solid ${colors.border}`, textAlign: isAr ? "right" : "left" };
 
    return (
        <main dir={isAr ? "rtl" : "ltr"} style={wrap}>
            <header style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <h1 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 700 }}>{c.title}</h1>
                <p style={{ margin: 0, color: colors.muted }}>{d.intro}</p>
            </header>
 
            <div role="tablist" style={{ display: "flex", gap: 8 }}>
                {(["v2", "v1"] as const).map((v) => (
                    <button
                        key={v}
                        type="button"
                        role="tab"
                        aria-selected={version === v}
                        onClick={() => setVersion(v)}
                        style={{
                            padding: "8px 16px",
                            borderRadius: 10,
                            cursor: "pointer",
                            fontWeight: 700,
                            border: `1px solid ${colors.border}`,
                            background: version === v ? colors.accent : "transparent",
                            color: version === v ? colors.onAccent : colors.heading,
                        }}
                    >
                        {v === "v1" ? c.tabV1 : c.tabV2}
                    </button>
                ))}
            </div>
 
            <div style={box}>
            <section style={block}>
                <h2 style={h2}>{d.howTitle}</h2>
                <ol style={listStyle}>
                    {d.how.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ol>
            </section>
 
            <section style={block}>
                <h2 style={h2}>{d.catsTitle}</h2>
                <ul style={plainList}>
                    {d.cats.map(([name, desc]) => (
                        <li key={name}>
                            <strong>{name}</strong>: {desc}
                        </li>
                    ))}
                </ul>
            </section>
 
            <section style={block}>
                <h2 style={h2}>{d.trainTitle}</h2>
                <p style={{ margin: 0 }}>{d.train}</p>
            </section>
 
            <section style={block}>
                <h2 style={h2}>{d.resultsTitle}</h2>
                <p style={{ margin: 0 }}>{d.resultsIntro}</p>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                        <thead>
                            <tr>
                                {d.tableHead.map((h) => (
                                    <th key={h} style={{ ...cell, fontWeight: 700 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {d.table.map(([model, any, strict]) => (
                                <tr key={model}>
                                    <td style={cell}>{model}</td>
                                    <td style={cell}>{any}</td>
                                    <td style={cell}>{strict}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <ul style={listStyle}>
                    {d.resultsNotes.map((item) => (
                        <li key={item} style={muted}>
                            {item}
                        </li>
                    ))}
                </ul>
            </section>
 
            <section style={block}>
                <h2 style={h2}>{d.examplesTitle}</h2>
                <ul style={listStyle}>
                    {d.examples.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>
 
            <section style={block}>
                <h2 style={h2}>{d.limitsTitle}</h2>
                <ul style={listStyle}>
                    {d.limits.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>
 
            <section style={block}>
                <h2 style={h2}>{d.feedbackTitle}</h2>
                <p style={{ margin: 0 }}>{d.feedback}</p>
            </section>
 
            </div>

            <Link
                href="/analyze"
                style={{
                    alignSelf: isAr ? "flex-end" : "flex-start",
                    padding: "12px 20px",
                    borderRadius: 12,
                    background: colors.accent,
                    color: colors.onAccent,
                    fontWeight: 700,
                    textDecoration: "none",
                }}
            >
                {d.back}
            </Link>
        </main>
    );
}
 