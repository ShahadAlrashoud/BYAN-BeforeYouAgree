"use client";

import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";

const content = {
    en: {
        eyebrow: "How It Works",
        title: "From a link to a clear answer",
        subtitle: "Paste the link to a privacy policy or terms page. BYAN reads the fine print and tells you what matters in plain language.",
        stepsTitle: "The process",
        steps: [
            {
                title: "Enter the policy page URL",
                text: "Paste the link to the site's Privacy Policy or Terms of Service page for a more accurate analysis."
            },
            {
                title: "We find the policy",
                text: "If you paste a homepage instead, BYAN scans the site for links to its Terms of Service or Privacy Policy. If none are found, it checks common pages such as /privacy, /terms, and /legal."
            },
            {
                title: "We read the fine print",
                text: "The document's language is detected automatically, and the text is analyzed in Arabic or English to identify clauses that may affect you."
            },
            {
                title: "You get your results",
                text: "A Risk Score from 0 to 100, a plain-language summary, and a list of detected clauses, each with its own risk weight."
            }
        ],
        readTitle: "Reading your results",
        scoreTitle: "The Risk Score",
        scoreText: "Every policy receives a single score from 0 to 100 and is placed in one of three categories. Scores of 0-29 are Low, 30-59 Moderate Risk, and 60-100 High Risk. A higher score means higher risk, and a Low result is not a legal guarantee.",
        tiers: ["Low", "Moderate Risk", "High Risk"],
        clauseTitle: "Clause weights",
        clauseText: "Each detected clause is given a weight showing how much it contributes to the overall risk:",
        weights: [
            { label: "High impact", range: "20" },
            { label: "Moderate impact", range: "10" },
            { label: "Low impact", range: "4" }
        ],
        moreTitle: "More you can do",
        more: [
            { title: "Compare two sites", text: "From any result, enter a second URL to see both scores, clause counts, and categories side by side." },
            { title: "Switch languages", text: "View any result in Arabic or English with one click, regardless of the policy's original language." },
            { title: "Save your results", text: "Signed-in users can save analyses and come back to them later." }
        ],
        relatedTitle: "Related",
        related: [
            { title: "Glossary", text: "Plain definitions of the legal terms you'll see in policies.", href: "/glossary" },
            { title: "FAQ", text: "Answers to common questions about BYAN and how it works.", href: "/faq" }
        ],
        noteText: "BYAN provides automated, informational analysis and is not legal advice.",
        noteLink: "Read the disclaimer",
        cta: "Analyze a website",
        backLink: "← Back to Homepage"
    },
    ar: {
        eyebrow: "كيف يعمل",
        title: "من رابط إلى إجابة واضحة",
        subtitle: "الصق رابط صفحة سياسة الخصوصية أو شروط الخدمة، وسيقرأ بيان التفاصيل الدقيقة ويخبرك بما يهمك بلغة بسيطة.",
        stepsTitle: "الخطوات",
        steps: [
            {
                title: "أدخل رابط صفحة السياسة",
                text: "الصق رابط صفحة سياسة الخصوصية أو شروط الخدمة للحصول على تحليل أدق."
            },
            {
                title: "نعثر على السياسة",
                text: "إذا لصقت رابط الصفحة الرئيسية بدلًا من ذلك، يبحث بيان في الموقع عن روابط شروط الخدمة أو سياسة الخصوصية. وإذا لم يجدها، يتحقق من الصفحات الشائعة مثل ‎/privacy‎ و‎/terms‎ و‎/legal‎."
            },
            {
                title: "نقرأ التفاصيل الدقيقة",
                text: "يتم اكتشاف لغة المستند تلقائيًا، ويُحلَّل النص بالعربية أو الإنجليزية لتحديد البنود التي قد تؤثر عليك."
            },
            {
                title: "احصل على النتائج",
                text: "درجة مخاطر من 0 إلى 100، وملخص بلغة بسيطة، وقائمة بالبنود المكتشفة مع وزن المخاطر لكل منها."
            }
        ],
        readTitle: "قراءة النتائج",
        scoreTitle: "درجة المخاطر",
        scoreText: "تحصل كل سياسة على درجة واحدة من 0 إلى 100، وتُصنَّف ضمن إحدى ثلاث فئات: من 0 إلى 29 منخفض، ومن 30 إلى 59 متوسط الخطورة، ومن 60 إلى 100 عالي الخطورة. وكلما زادت الدرجة زاد الخطر، ونتيجة «منخفض» لا تعني ضماناً قانونياً.",
        tiers: ["منخفض", "متوسط الخطورة", "عالي الخطورة"],
        clauseTitle: "أوزان البنود",
        clauseText: "يُمنح كل بند مكتشف وزنًا يوضح مدى مساهمته في مستوى الخطورة العام:",
        weights: [
            { label: "تأثير مرتفع", range: "20" },
            { label: "تأثير متوسط", range: "10" },
            { label: "تأثير منخفض", range: "4" }
        ],
        moreTitle: "ميزات إضافية",
        more: [
            { title: "قارن بين موقعين", text: "من أي نتيجة، أدخل رابطًا ثانيًا لعرض الدرجات وعدد البنود والفئات جنبًا إلى جنب." },
            { title: "بدّل اللغة", text: "اعرض أي نتيجة بالعربية أو الإنجليزية بنقرة واحدة، بغض النظر عن لغة السياسة الأصلية." },
            { title: "احفظ نتائجك", text: "يمكن للمستخدمين المسجلين حفظ التحليلات والرجوع إليها لاحقًا." }
        ],
        relatedTitle: "صفحات ذات صلة",
        related: [
            { title: "قاموس المصطلحات", text: "تعريفات بسيطة للمصطلحات القانونية التي ستراها في السياسات.", href: "/glossary" },
            { title: "الأسئلة الشائعة", text: "إجابات على الأسئلة الشائعة حول بيان وطريقة عمله.", href: "/faq" }
        ],
        noteText: "يقدّم بيان تحليلًا آليًا لأغراض معلوماتية فقط، ولا يُعد استشارة قانونية.",
        noteLink: "اقرأ إخلاء المسؤولية",
        cta: "حلّل موقعًا",
        backLink: "→ العودة إلى الصفحة الرئيسية"
    }
};

const RISK_COLORS = [
    { ring: "#86d9a4", bg: "#eafcf1", text: "#4a8f68" },
    { ring: "#f2c96b", bg: "#fdf6e3", text: "#a17f2d" },
    { ring: "#f19a9a", bg: "#fdecec", text: "#c06a6a" }
];
const WEIGHT_COLORS = ["#c06a6a", "#a17f2d", "#4a8f68"];
const TIER_SHARE = [30, 30, 40]; // visual width of each risk band on the 0–100 scale

export default function HowItWorksPage() {
    const { theme, lang, colors: themeColors } = useTheme();
    const isDark = theme === "dark";
    const isAr = lang === "ar";
    const t = content[lang];
    const align = isAr ? "right" : "left";

    const colors = {
        bg: isDark ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)" : "#ffffff",
        altBg: isDark ? "#0f172a" : "#f8fafc",
        heading: isDark ? "#f1f1f1" : "#1e293b",
        body: isDark ? "#94a3b8" : "#64748b",
        line: isDark ? "#1e293b" : "#e2e8f0",
        card: isDark ? "#111827" : "#ffffff",
        track: isDark ? "#1e293b" : "#e2e8f0"
    };

    const sectionLabel = {
        margin: "0 0 24px",
        color: themeColors.accentText,
        fontSize: "0.85rem",
        fontWeight: 700,
        letterSpacing: isAr ? 0 : "0.12em",
        textTransform: "uppercase" as const,
        textAlign: align as "left" | "right"
    };

    const cardStyle = {
        background: colors.card,
        border: `1px solid ${colors.line}`,
        borderRadius: 14,
        padding: "20px 22px",
        textAlign: align as "left" | "right"
    };

    const num = (n: number) => (isAr ? n.toLocaleString("ar-SA") : n);

    // First step is the lightest, last step is the full accent color
    const MIN_STRENGTH = 35;
    const stepStrength = (i: number, total: number) =>
        total <= 1 ? 100 : Math.round(MIN_STRENGTH + (i / (total - 1)) * (100 - MIN_STRENGTH));

    return (
        <main
            dir={isAr ? "rtl" : "ltr"}
            style={{ minHeight: "100vh", background: colors.bg, fontFamily: "Segoe UI, Arial, sans-serif", color: colors.heading }}
        >
            {/* Hero */}
            <section style={{ maxWidth: 760, margin: "0 auto", padding: "72px 24px 48px", textAlign: align }}>
                <span
                    style={{
                        display: "inline-block",
                        marginBottom: 16,
                        padding: "6px 14px",
                        borderRadius: 999,
                        background: themeColors.accentSoft,
                        color: themeColors.accentText,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        letterSpacing: isAr ? 0 : "0.1em",
                        textTransform: "uppercase"
                    }}
                >
                    {t.eyebrow}
                </span>
                <h1 style={{ margin: "0 0 16px", fontSize: "clamp(2rem, 5vw, 2.6rem)", fontWeight: 800, lineHeight: 1.2 }}>
                    {t.title}
                </h1>
                <p style={{ margin: 0, color: colors.body, fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 620 }}>{t.subtitle}</p>
            </section>

            {/* Steps (original design) */}
            <section style={{ maxWidth: 760, margin: "0 auto", padding: "16px 24px 56px" }}>
                <h2 style={sectionLabel}>{t.stepsTitle}</h2>
                {t.steps.map((step, i) => {
                    const isLast = i === t.steps.length - 1;
                    const strength = stepStrength(i, t.steps.length);
                    const nextStrength = stepStrength(i + 1, t.steps.length);
                    const isStrong = strength >= 70;

                    return (
                        <div key={i} style={{ display: "flex", gap: 20 }}>
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                                <div
                                    style={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: "50%",
                                        background: `color-mix(in srgb, ${themeColors.accent} ${strength}%, transparent)`,
                                        color: isStrong ? themeColors.onAccent : themeColors.accentText,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontWeight: 800,
                                        fontSize: "1.1rem",
                                        boxShadow: `0 0 0 6px ${themeColors.accentSoft}`
                                    }}
                                >
                                    {num(i + 1)}
                                </div>
                                {!isLast && (
                                    <div
                                        style={{
                                            flex: 1,
                                            width: 2,
                                            margin: "8px 0",
                                            background: `linear-gradient(180deg, color-mix(in srgb, ${themeColors.accent} ${strength}%, transparent), color-mix(in srgb, ${themeColors.accent} ${nextStrength}%, transparent))`
                                        }}
                                    />
                                )}
                            </div>
                            <div style={{ paddingBottom: isLast ? 0 : 32, textAlign: align }}>
                                <h3 style={{ margin: "8px 0 8px", fontSize: "1.15rem", fontWeight: 700 }}>{step.title}</h3>
                                <p style={{ margin: 0, color: colors.body, lineHeight: 1.8 }}>{step.text}</p>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* Reading results */}
            <section style={{ background: colors.altBg, padding: "64px 24px", borderTop: `1px solid ${colors.line}`, borderBottom: `1px solid ${colors.line}` }}>
                <div style={{ maxWidth: 760, margin: "0 auto", textAlign: align }}>
                    <h2 style={sectionLabel}>{t.readTitle}</h2>

                    {/* Risk score scale */}
                    <h3 style={{ margin: "0 0 8px", fontSize: "1.1rem" }}>{t.scoreTitle}</h3>
                    <p style={{ margin: "0 0 28px", color: colors.body, lineHeight: 1.7 }}>{t.scoreText}</p>

                    <div dir="ltr" style={{ position: "relative", marginBottom: 56 }}>
                        <div style={{ display: "flex", height: 12, borderRadius: 999, overflow: "hidden" }}>
                            {t.tiers.map((_, i) => (
                                <div key={i} style={{ flex: TIER_SHARE[i], background: RISK_COLORS[i].ring }} />
                            ))}
                        </div>

                        <div style={{ position: "relative", height: 22, marginTop: 8 }}>
                            {[0, 30, 60, 100].map((tick) => (
                                <span
                                    key={tick}
                                    style={{
                                        position: "absolute",
                                        left: `${tick}%`,
                                        transform: tick === 0 ? "none" : tick === 100 ? "translateX(-100%)" : "translateX(-50%)",
                                        fontSize: "0.75rem",
                                        color: colors.body,
                                        fontVariantNumeric: "tabular-nums"
                                    }}
                                >
                                    {tick}
                                </span>
                            ))}
                        </div>

                        <div style={{ display: "flex", marginTop: 10 }}>
                            {t.tiers.map((label, i) => (
                                <div
                                    key={label}
                                    style={{
                                        flex: TIER_SHARE[i],
                                        textAlign: "center",
                                        padding: "10px 6px",
                                        borderRadius: 10,
                                        background: RISK_COLORS[i].bg,
                                        color: RISK_COLORS[i].text,
                                        fontWeight: 700,
                                        fontSize: "0.9rem",
                                        margin: "0 3px",
                                        border: `1.5px solid ${RISK_COLORS[i].ring}`
                                    }}
                                >
                                    {label}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Clause weights */}
                    <h3 style={{ margin: "0 0 8px", fontSize: "1.1rem" }}>{t.clauseTitle}</h3>
                    <p style={{ margin: "0 0 20px", color: colors.body, lineHeight: 1.7 }}>{t.clauseText}</p>
                    <div style={{ ...cardStyle, padding: 0, overflow: "hidden" }}>
                        {t.weights.map((w, i) => {
                            const value = Number(w.range);
                            return (
                                <div
                                    key={w.label}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: isAr ? "60px 1fr 180px" : "180px 1fr 60px",
                                        alignItems: "center",
                                        gap: 16,
                                        padding: "14px 18px",
                                        borderTop: i === 0 ? "none" : `1px solid ${colors.line}`
                                    }}
                                >
                                    <span style={{ color: WEIGHT_COLORS[i], fontWeight: 600, order: isAr ? 3 : 1 }}>{w.label}</span>
                                    <div style={{ height: 8, borderRadius: 999, background: colors.track, overflow: "hidden", order: 2 }}>
                                        <div
                                            style={{
                                                width: `${(value / 20) * 100}%`,
                                                height: "100%",
                                                borderRadius: 999,
                                                background: WEIGHT_COLORS[i]
                                            }}
                                        />
                                    </div>
                                    <span dir="ltr" style={{ color: colors.body, fontWeight: 700, fontVariantNumeric: "tabular-nums", textAlign: isAr ? "left" : "right", order: isAr ? 1 : 3 }}>
                                        {w.range}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* More */}
            <section style={{ maxWidth: 760, margin: "0 auto", padding: "64px 24px 0" }}>
                <h2 style={sectionLabel}>{t.moreTitle}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
                    {t.more.map((m) => (
                        <div key={m.title} style={cardStyle}>
                            <div style={{ width: 28, height: 3, borderRadius: 2, background: themeColors.accent, marginBottom: 14 }} />
                            <h3 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 700 }}>{m.title}</h3>
                            <p style={{ margin: 0, color: colors.body, fontSize: "0.9rem", lineHeight: 1.7 }}>{m.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Related */}
            <section style={{ maxWidth: 760, margin: "0 auto", padding: "56px 24px 0" }}>
                <h2 style={sectionLabel}>{t.relatedTitle}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
                    {t.related.map((r) => (
                        <Link
                            key={r.href}
                            href={r.href}
                            style={{ ...cardStyle, display: "block", textDecoration: "none", color: colors.heading }}
                        >
                            <h3 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 700, color: themeColors.accentText }}>{r.title}</h3>
                            <p style={{ margin: 0, color: colors.body, fontSize: "0.9rem", lineHeight: 1.7 }}>{r.text}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Footer actions */}
            <section style={{ maxWidth: 760, margin: "0 auto", padding: "56px 24px 72px", textAlign: "center" }}>
                <p style={{ margin: "0 0 32px", color: colors.body, fontSize: "0.88rem", textAlign: align }}>
                    {t.noteText}{" "}
                    <Link href="/disclaimer" style={{ color: themeColors.accentText, fontWeight: 600, textDecoration: "none" }}>
                        {t.noteLink}
                    </Link>
                </p>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                    <Link
                        href="/"
                        style={{
                            display: "inline-block",
                            padding: "13px 32px",
                            borderRadius: 10,
                            background: themeColors.accent,
                            color: themeColors.onAccent,
                            fontWeight: 700,
                            textDecoration: "none"
                        }}
                    >
                        {t.cta}
                    </Link>
                    <Link href="/" style={{ color: themeColors.accentText, fontWeight: 600, textDecoration: "none" }}>
                        {t.backLink}
                    </Link>
                </div>
            </section>
        </main>
    );
}
