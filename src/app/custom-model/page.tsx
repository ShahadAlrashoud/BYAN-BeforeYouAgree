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
        tabV1: "v1 (current)",
        tabV2: "v2 (updated)",
        v2Pending: "The updated model description will go here. It has not been written yet.",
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
        tabV1: "v1 (الحالي)",
        tabV2: "v2 (المحدّث)",
        v2Pending: "سيظهر وصف النموذج المحدّث هنا. لم يُكتب بعد.",
    },
} as const;

export default function CustomModelPage() {
    const { lang, colors } = useTheme();
    const isAr = lang === "ar";
    const c = content[lang === "ar" ? "ar" : "en"];
    const [version, setVersion] = useState<"v1" | "v2">("v1");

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
                <h1 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 800 }}>{c.title}</h1>
                <p style={{ margin: 0, color: colors.muted }}>{c.intro}</p>
            </header>

            <div role="tablist" style={{ display: "flex", gap: 8 }}>
                {(["v1", "v2"] as const).map((v) => (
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

            {version === "v2" && (
                <section style={card}>
                    <p style={{ margin: 0 }}>{c.v2Pending}</p>
                </section>
            )}

            {version === "v1" && (<>
            <section style={card}>
                <h2 style={h2}>{c.howTitle}</h2>
                <ol style={listStyle}>
                    {c.how.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ol>
            </section>

            <section style={card}>
                <h2 style={h2}>{c.catsTitle}</h2>
                <ul style={plainList}>
                    {c.cats.map(([name, desc]) => (
                        <li key={name}>
                            <strong>{name}</strong>: {desc}
                        </li>
                    ))}
                </ul>
            </section>

            <section style={card}>
                <h2 style={h2}>{c.trainTitle}</h2>
                <p style={{ margin: 0 }}>{c.train}</p>
            </section>

            <section style={card}>
                <h2 style={h2}>{c.resultsTitle}</h2>
                <p style={{ margin: 0 }}>{c.resultsIntro}</p>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                        <thead>
                            <tr>
                                {c.tableHead.map((h) => (
                                    <th key={h} style={{ ...cell, fontWeight: 700 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {c.table.map(([model, any, strict]) => (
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
                    {c.resultsNotes.map((item) => (
                        <li key={item} style={muted}>
                            {item}
                        </li>
                    ))}
                </ul>
            </section>

            <section style={card}>
                <h2 style={h2}>{c.examplesTitle}</h2>
                <ul style={listStyle}>
                    {c.examples.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            <section style={card}>
                <h2 style={h2}>{c.limitsTitle}</h2>
                <ul style={listStyle}>
                    {c.limits.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            <section style={card}>
                <h2 style={h2}>{c.feedbackTitle}</h2>
                <p style={{ margin: 0 }}>{c.feedback}</p>
            </section>

            </>)}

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
                {c.back}
            </Link>
        </main>
    );
}