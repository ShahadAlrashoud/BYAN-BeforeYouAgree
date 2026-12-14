"use client";

import type { CSSProperties } from "react";
import Link from "@/app/components/LocalizedLink";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { useTheme } from "../providers";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// GitHub profiles, in the same order as the team lists in the translations below
const TEAM_GITHUB = [
  "https://github.com/ShahadAlrashoud",
  "https://github.com/gadah0204-oss",
  "https://github.com/Nourah20302030",
];

type Item = { title: string; text: string };

type Content = {
  eyebrow: string;
  heroTitle: string;
  heroIntro: string[];
  heroPoints: string[];
  analyzeCta: string;
  howCta: string;

  problemLabel: string;
  problemTitle: string;
  problems: Item[];

  stepsLabel: string;
  stepsTitle: string;
  steps: string[];
  stepsCta: string;

  principlesLabel: string;
  principlesTitle: string;
  principles: Item[];

  pdplLabel: string;
  pdplTitle: string;
  pdplIntro: string;
  areasTitle: string;
  areas: Item[];
  areasNote: string;
  pdplDisclaimer: string;
  pdplSourceLabel: string;
  pdplSourceUrl: string;

  resultsLabel: string;
  resultsTitle: string;
  levels: Item[];
  limitsTitle: string;
  limits: string[];
  partialTitle: string;
  partialText: string;
  dataTitle: string;
  dataText: string;
  privacyLink: string;
  reportText: string;
  reportLink: string;

  teamLabel: string;
  teamTitle: string;
  teamIntro: string;
  team: string[];

  closingTitle: string;
  closingText: string;
  closingCta: string;
  contactLink: string;
  backLink: string;
};

const content: Record<"en" | "ar", Content> = {
  en: {
    eyebrow: "About",
    heroTitle: "Before You Agree, Understand.",
    heroIntro: [
      "Digital agreements shape what happens to your personal data. But understanding what you're agreeing to shouldn't require reading pages of legal language.",
      "BYAN helps you examine Terms of Service and Privacy Policies through AI-assisted analysis, plain-language explanations, and references to the original clauses.",
    ],
    heroPoints: ["AI-assisted policy analysis", "Original clauses alongside explanations", "Arabic and English support"],
    analyzeCta: "Analyze a policy",
    howCta: "How BYAN works",

    problemLabel: "The problem",
    problemTitle: "The problem isn't just the length.",
    problems: [
      { title: "Buried information", text: "Important details are scattered across lengthy documents, making them difficult to locate." },
      { title: "Unfamiliar language", text: "Legal and technical terminology makes it difficult to understand the practical implications of an agreement." },
      { title: "Uninformed decisions", text: "Users may agree without knowing how their information is collected, processed, or shared." },
    ],

    stepsLabel: "The approach",
    stepsTitle: "From policy text to informed decisions.",
    steps: ["Submit a policy.", "Examine AI-generated findings.", "Verify findings against original clauses.", "Make an informed decision."],
    stepsCta: "See the full How It Works page",

    principlesLabel: "Principles",
    principlesTitle: "Built around understanding.",
    principles: [
      { title: "Clarity", text: "Translate complex policy language into accessible explanations while preserving the meaning of the original text." },
      { title: "Transparency", text: "Connect each finding to its source clause so users can examine the original wording." },
      { title: "User empowerment", text: "Provide information that helps users ask better questions and make their own decisions." },
    ],

    pdplLabel: "Saudi context",
    pdplTitle: "Understanding privacy in the Saudi context.",
    pdplIntro:
      "BYAN's analysis is informed by selected requirements and principles of Saudi Arabia's Personal Data Protection Law (PDPL). It highlights relevant policy disclosures to help users examine how services describe their handling of personal data.",
    areasTitle: "Privacy areas examined",
    areas: [
      { title: "Consent", text: "Whether the policy explains what you are agreeing to." },
      { title: "Purpose limitation", text: "Whether data is used only for the purposes stated." },
      { title: "Data minimization", text: "Whether the data collected fits what the service needs." },
      { title: "Data retention", text: "How long data is kept, and when it is deleted." },
      { title: "Data subject rights", text: "Whether you can access, correct, or delete your data." },
      { title: "Cross-border transfers", text: "Whether data is shared or stored outside the Kingdom." },
    ],
    areasNote: "These are areas BYAN looks for in policy wording. They are not six equal legal requirements.",
    pdplDisclaimer:
      "A highlighted practice is not automatically a violation. BYAN is an informational tool, not an official PDPL assessment, legal opinion, or certification of compliance.",
    pdplSourceLabel: "Read the PDPL on the official SDAIA website",
    pdplSourceUrl: "https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf",

    resultsLabel: "Results",
    resultsTitle: "AI can highlight concerns. You make the decision.",
    levels: [
      { title: "Low Risk", text: "No significant concerns were flagged in the analyzed text. This does not establish that the policy is free of privacy concerns." },
      { title: "Moderate Risk", text: "Findings indicate areas that deserve closer examination." },
      { title: "High Risk", text: "Potentially significant privacy concerns were identified and should be reviewed." },
    ],
    limitsTitle: "The limits of automated analysis.",
    limits: [
      "AI analysis can miss or misinterpret relevant clauses.",
      "Risk levels are prioritization indicators, not legal judgments.",
      "A low-risk result does not establish legal compliance.",
      "Policies can change, so consult the original service policy.",
    ],
    partialTitle: "Partial analysis",
    partialText: "If BYAN analyzed only part of a document, the result is incomplete and is not a full review.",
    dataTitle: "About the text you submit",
    dataText:
      "Submitted policy text is used to produce your analysis. To learn how it is stored, retained, and shared, read our Privacy Policy.",
    privacyLink: "Read the Privacy Policy",
    reportText: "Found a result that looks wrong?",
    reportLink: "Report an incorrect result",

    teamLabel: "The team",
    teamTitle: "Built with a shared purpose.",
    teamIntro:
      "BYAN was developed as a university graduation project by a team of students exploring how artificial intelligence can make complex digital information more accessible. The project brings together software development, information systems, and privacy-focused analysis to address a problem people encounter every day.",
    team: ["Shahad Alrashoud", "Gadah Almutairi", "Nourah Almudbil"],

    closingTitle: "Before you agree, understand first.",
    closingText: "Start by reviewing a Privacy Policy or Terms of Service, and make your decision with a clearer understanding.",
    closingCta: "Start your analysis",
    contactLink: "Contact us",
    backLink: "← Back to Homepage",
  },

  ar: {
    eyebrow: "عن بيان",
    heroTitle: "قبل أن توافق، افهم.",
    heroIntro: [
      "تحدد الاتفاقيات الرقمية ما يحدث لبياناتك الشخصية. لكن فهم ما توافق عليه لا ينبغي أن يتطلب قراءة صفحات من اللغة القانونية.",
      "يساعدك بيان على فحص شروط الخدمة وسياسات الخصوصية من خلال تحليل بمساعدة الذكاء الاصطناعي، وشروح بلغة بسيطة، وإحالات إلى البنود الأصلية.",
    ],
    heroPoints: ["تحليل بمساعدة الذكاء الاصطناعي", "البند الأصلي بجانب الشرح", "دعم العربية والإنجليزية"],
    analyzeCta: "حلّل سياسة",
    howCta: "كيف يعمل بيان",

    problemLabel: "المشكلة",
    problemTitle: "المشكلة ليست الطول فقط.",
    problems: [
      { title: "معلومات مدفونة", text: "تتفرق التفاصيل المهمة في وثائق طويلة، فيصعب العثور عليها." },
      { title: "لغة غير مألوفة", text: "تجعل المصطلحات القانونية والتقنية من الصعب فهم الأثر العملي للاتفاقية." },
      { title: "قرارات دون علم", text: "قد يوافق المستخدمون دون أن يعرفوا كيف تُجمع معلوماتهم أو تُعالج أو تُشارك." },
    ],

    stepsLabel: "المنهج",
    stepsTitle: "من نص السياسة إلى قرار واعٍ.",
    steps: ["أدخل السياسة.", "افحص النتائج التي أنشأها الذكاء الاصطناعي.", "تحقق من النتائج عبر البنود الأصلية.", "اتخذ قرارًا واعيًا."],
    stepsCta: "تفاصيل كيف يعمل بيان",

    principlesLabel: "المبادئ",
    principlesTitle: "مبني على الفهم.",
    principles: [
      { title: "الوضوح", text: "تحويل لغة السياسات المعقدة إلى شروح مفهومة مع الحفاظ على معنى النص الأصلي." },
      { title: "الشفافية", text: "ربط كل نتيجة ببند مصدرها حتى يتمكن المستخدم من فحص الصياغة الأصلية." },
      { title: "تمكين المستخدم", text: "تقديم معلومات تساعدك على طرح أسئلة أفضل واتخاذ قراراتك بنفسك." },
    ],

    pdplLabel: "السياق السعودي",
    pdplTitle: "الخصوصية في السياق السعودي.",
    pdplIntro:
      "يستند تحليل بيان إلى متطلبات ومبادئ مختارة من نظام حماية البيانات الشخصية في المملكة العربية السعودية (PDPL)، ويُبرز الإفصاحات ذات الصلة لمساعدة المستخدمين على فحص طريقة وصف الخدمات لتعاملها مع بياناتهم الشخصية.",
    areasTitle: "مجالات الخصوصية التي يتم فحصها",
    areas: [
      { title: "الموافقة", text: "ما إذا كانت السياسة توضح ما الذي توافق عليه." },
      { title: "تحديد الغرض", text: "ما إذا كانت البيانات تُستخدم للأغراض المعلنة فقط." },
      { title: "تقليل البيانات", text: "ما إذا كانت البيانات المجمّعة تتناسب مع ما تحتاجه الخدمة." },
      { title: "مدة الاحتفاظ", text: "المدة التي تُحفظ فيها البيانات، ومتى تُحذف." },
      { title: "حقوق صاحب البيانات", text: "ما إذا كان بإمكانك الاطلاع على بياناتك أو تصحيحها أو حذفها." },
      { title: "النقل عبر الحدود", text: "ما إذا كانت البيانات تُشارك أو تُخزَّن خارج المملكة." },
    ],
    areasNote: "هذه مجالات يبحث عنها بيان في صياغة السياسات، وليست ستة متطلبات قانونية متساوية.",
    pdplDisclaimer:
      "الممارسة المُبرَزة ليست مخالفة تلقائيًا. بيان أداة معلوماتية، وليس تقييمًا رسميًا لنظام حماية البيانات الشخصية، ولا رأيًا قانونيًا، ولا شهادة بالامتثال.",
    pdplSourceLabel: "اقرأ نظام حماية البيانات الشخصية على الموقع الرسمي للهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)",
    pdplSourceUrl: "https://sdaia.gov.sa/ar/SDAIA/about/Documents/PersonalData.pdf",

    resultsLabel: "النتائج",
    resultsTitle: "يمكن للذكاء الاصطناعي أن يُبرز المخاوف. القرار لك.",
    levels: [
      { title: "خطر منخفض", text: "لم تُرصد مخاوف جوهرية في النص المحلَّل. هذا لا يثبت أن السياسة خالية من مخاوف الخصوصية." },
      { title: "خطر متوسط", text: "تشير النتائج إلى مجالات تستحق فحصًا أدق." },
      { title: "خطر مرتفع", text: "رُصدت مخاوف خصوصية قد تكون مهمة، وينبغي مراجعتها." },
    ],
    limitsTitle: "حدود التحليل الآلي.",
    limits: [
      "قد يفوّت التحليل بالذكاء الاصطناعي بنودًا ذات صلة أو يسيء تفسيرها.",
      "مستويات الخطر مؤشرات لترتيب الأولويات، وليست أحكامًا قانونية.",
      "نتيجة الخطر المنخفض لا تثبت الامتثال القانوني.",
      "قد تتغير السياسات، لذا راجع السياسة الأصلية للخدمة.",
    ],
    partialTitle: "تحليل جزئي",
    partialText: "إذا حلّل بيان جزءًا فقط من الوثيقة، فالنتيجة غير مكتملة ولا تُعد مراجعة كاملة.",
    dataTitle: "عن النص الذي تُرسله",
    dataText:
      "يُستخدم نص السياسة الذي تُرسله لإنتاج التحليل. لمعرفة طريقة تخزينه والاحتفاظ به ومشاركته، اقرأ سياسة الخصوصية لدينا.",
    privacyLink: "اقرأ سياسة الخصوصية",
    reportText: "وجدت نتيجة تبدو غير صحيحة؟",
    reportLink: "أبلغ عن نتيجة غير صحيحة",

    teamLabel: "الفريق",
    teamTitle: "بُني بهدف مشترك.",
    teamIntro:
      "طُوّر بيان مشروعًا لمرحلة التخرج الجامعية على يد فريق من طلبة نظم المعلومات، يستكشفون كيف يمكن للذكاء الاصطناعي أن يجعل المعلومات الرقمية المعقدة أكثر وضوحًا. ويجمع المشروع بين تطوير البرمجيات ونظم المعلومات والتحليل المعني بالخصوصية، لمعالجة مشكلة يواجهها الناس كل يوم.",
    team: ["Shahad Alrashoud", "Gadah Almutairi", "Nourah Almudbil"],

    closingTitle: "قبل أن توافق، افهم أولًا.",
    closingText: "ابدأ بمراجعة سياسة خصوصية أو شروط خدمة، واتخذ قرارك بفهم أوضح.",
    closingCta: "ابدأ تحليلك",
    contactLink: "تواصل معنا",
    backLink: "→ العودة إلى الصفحة الرئيسية",
  },
};

export default function AboutPage() {
  const { theme, lang, colors: themeColors } = useTheme();
  const isDark = theme === "dark";
  const isAr = lang === "ar";
  const t = content[isAr ? "ar" : "en"];
  const align = isAr ? "right" : "left";
  const accent = themeColors.accent;
  const num = (n: number) => (isAr ? n.toLocaleString("ar-SA") : String(n).padStart(2, "0"));
  // Headings use the display serif in English; Arabic keeps the Plex face for its glyphs
  const displayFont = isAr ? undefined : "var(--font-display), serif";

  const c = {
    heading: isDark ? "#f1f5f9" : "#0f172a",
    body: isDark ? "#aab6c7" : "#4b5563",
    line: isDark ? "rgba(148, 163, 184, 0.18)" : "#e5e7eb",
    paper: isDark ? "rgba(255, 255, 255, 0.03)" : "#fcfbf7",
    paperLine: isDark ? "rgba(148, 163, 184, 0.24)" : "#e4dfd2",
    warnBg: isDark ? "rgba(245, 158, 11, 0.08)" : "#fffbeb",
    warnBar: "#d97706",
    warnTitle: isDark ? "#fcd34d" : "#92400e",
  };

  const bodyText: CSSProperties = { margin: 0, color: c.body, fontSize: "0.97rem", lineHeight: 1.85, textAlign: align };
  const itemTitle: CSSProperties = { margin: "0 0 8px", color: c.heading, fontSize: "1.02rem", fontWeight: 700, textAlign: align };
  const linkStyle: CSSProperties = { color: themeColors.accentText, fontWeight: 600, textDecoration: "none" };
  const pill: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    padding: "13px 24px",
    fontWeight: 700,
    textDecoration: "none",
  };
  const kicker: CSSProperties = {
    margin: "0 0 10px",
    fontSize: "0.78rem",
    fontWeight: 700,
    letterSpacing: isAr ? 0 : "0.14em",
    textTransform: isAr ? "none" : "uppercase",
    color: themeColors.accentText,
  };
  // Thin divider between major sections
  const section: CSSProperties = { borderTop: `1px solid ${c.line}`, padding: "64px 0 0", marginTop: 64 };

  // Numbered section heading with editorial metadata
  const sectionHead = (n: number, label: string, title: string, id: string) => (
    <header style={{ marginBottom: 32 }}>
      <p style={kicker}>
        <span dir="ltr">{num(n)}</span>
        {" · "}
        {label}
      </p>
      <h2
        id={id}
        style={{
          margin: 0,
          color: c.heading,
          fontFamily: displayFont,
          fontSize: "clamp(1.6rem, 3.6vw, 2.25rem)",
          fontWeight: 700,
          lineHeight: 1.25,
          textAlign: align,
        }}
      >
        {title}
      </h2>
    </header>
  );

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      className={plex.className}
      style={{ minHeight: "100vh", background: isDark ? "#0a0e1a" : "#ffffff", overflowX: "hidden" }}
    >
      <div style={{ maxWidth: 920, margin: "0 auto", padding: "72px 24px 112px" }}>
        {/* Hero: headline, introduction, attributes, primary and secondary actions */}
        <header>
          <p style={kicker}>{t.eyebrow}</p>
          <h1
            style={{
              margin: "0 0 28px",
              color: c.heading,
              fontFamily: displayFont,
              fontSize: "clamp(2.2rem, 6vw, 3.6rem)",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: isAr ? 0 : "-0.01em",
              textAlign: align,
              maxWidth: 760,
            }}
          >
            {t.heroTitle}
          </h1>
          <div style={{ maxWidth: 660 }}>
            {t.heroIntro.map((p) => (
              <p key={p} style={{ ...bodyText, color: c.heading, fontSize: "1.08rem", lineHeight: 1.9, margin: "0 0 14px" }}>
                {p}
              </p>
            ))}
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "flex", flexWrap: "wrap", gap: "10px 28px" }}>
            {t.heroPoints.map((point) => (
              <li key={point} style={{ display: "flex", alignItems: "center", gap: 10, color: c.heading, fontSize: "0.92rem", fontWeight: 600 }}>
                <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: accent, flex: "0 0 auto" }} />
                {point}
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", marginTop: 36 }}>
            <Link href="/analyze" style={{ ...pill, background: accent, color: themeColors.onAccent }}>
              {t.analyzeCta}
            </Link>
            <Link href="/how-it-works" style={{ ...linkStyle, fontSize: "0.95rem" }}>
              {t.howCta} →
            </Link>
          </div>
        </header>

        {/* 01 · The problem */}
        <section aria-labelledby="problem" style={section}>
          {sectionHead(1, t.problemLabel, t.problemTitle, "problem")}
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 32,
            }}
          >
            {t.problems.map((item, i) => (
              <li key={item.title} style={{ borderTop: `2px solid ${accent}`, paddingTop: 18 }}>
                <span aria-hidden="true" style={{ display: "block", marginBottom: 10, color: themeColors.accentText, fontSize: "0.8rem", fontWeight: 700 }}>
                  <span dir="ltr">{num(i + 1)}</span>
                </span>
                <h3 style={itemTitle}>{item.title}</h3>
                <p style={bodyText}>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 02 · From policy text to informed decisions (summary only; details live on How It Works) */}
        <section aria-labelledby="approach" style={section}>
          {sectionHead(2, t.stepsLabel, t.stepsTitle, "approach")}
          <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: `1px solid ${c.line}` }}>
            {t.steps.map((step, i) => (
              <li
                key={step}
                style={{ display: "flex", alignItems: "baseline", gap: 20, padding: "16px 0", borderBottom: `1px solid ${c.line}` }}
              >
                <span aria-hidden="true" style={{ minWidth: 28, color: accent, fontWeight: 800, fontSize: "0.95rem" }}>
                  <span dir="ltr">{num(i + 1)}</span>
                </span>
                <span style={{ color: c.heading, fontSize: "1.02rem", fontWeight: 600, textAlign: align }}>{step}</span>
              </li>
            ))}
          </ol>
          <p style={{ margin: "20px 0 0" }}>
            <Link href="/how-it-works" style={linkStyle}>
              {t.stepsCta} →
            </Link>
          </p>
        </section>

        {/* 03 · Principles, as numbered editorial sections */}
        <section aria-labelledby="principles" style={section}>
          {sectionHead(3, t.principlesLabel, t.principlesTitle, "principles")}
          <div style={{ display: "grid", gap: 36 }}>
            {t.principles.map((p, i) => (
              <div key={p.title} style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                <span
                  aria-hidden="true"
                  style={{
                    flex: "0 0 auto",
                    minWidth: 56,
                    color: accent,
                    fontFamily: displayFont,
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  <span dir="ltr">{num(i + 1)}</span>
                </span>
                <div>
                  <h3 style={{ ...itemTitle, fontSize: "1.1rem", margin: "0 0 6px" }}>{p.title}</h3>
                  <p style={bodyText}>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 · Saudi privacy context, styled as a reference document */}
        <section aria-labelledby="pdpl" style={section}>
          {sectionHead(4, t.pdplLabel, t.pdplTitle, "pdpl")}
          <p style={{ ...bodyText, maxWidth: 680, marginBottom: 28 }}>{t.pdplIntro}</p>

          <div
            style={{
              background: c.paper,
              border: `1px solid ${c.paperLine}`,
              borderRadius: 6,
              padding: "clamp(20px, 4vw, 34px)",
              boxShadow: isDark ? "none" : "0 1px 2px rgba(15, 23, 42, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 8,
                paddingBottom: 12,
                borderBottom: `2px solid ${c.heading}`,
                color: c.heading,
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: isAr ? 0 : "0.1em",
                textTransform: isAr ? "none" : "uppercase",
              }}
            >
              <span>{t.areasTitle}</span>
              <span dir="ltr">PDPL</span>
            </div>

            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {t.areas.map((area, i) => (
                <li
                  key={area.title}
                  style={{
                    display: "flex",
                    gap: 18,
                    alignItems: "baseline",
                    padding: "16px 0",
                    borderBottom: i === t.areas.length - 1 ? "none" : `1px solid ${c.paperLine}`,
                  }}
                >
                  <span aria-hidden="true" style={{ minWidth: 28, color: c.body, fontSize: "0.82rem", fontWeight: 700 }}>
                    <span dir="ltr">{num(i + 1)}</span>
                  </span>
                  <div>
                    <p style={{ margin: "0 0 4px", color: c.heading, fontWeight: 700, fontSize: "0.98rem", textAlign: align }}>{area.title}</p>
                    <p style={{ ...bodyText, fontSize: "0.92rem" }}>{area.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p style={{ margin: "18px 0 0", color: c.body, fontSize: "0.85rem", lineHeight: 1.7, textAlign: align }}>{t.areasNote}</p>
          </div>

          {/* Required clarification, shown prominently */}
          <p
            style={{
              margin: "24px 0 0",
              padding: "16px 18px",
              borderInlineStart: `4px solid ${accent}`,
              background: themeColors.accentSoft,
              color: c.heading,
              fontSize: "0.95rem",
              lineHeight: 1.8,
              textAlign: align,
            }}
          >
            {t.pdplDisclaimer}
          </p>

          <p style={{ margin: "20px 0 0" }}>
            <a href={t.pdplSourceUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>
              {t.pdplSourceLabel} ↗
            </a>
          </p>
        </section>

        {/* 05 · Results, limits and what to do about them */}
        <section aria-labelledby="results" style={section}>
          {sectionHead(5, t.resultsLabel, t.resultsTitle, "results")}

          <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: `1px solid ${c.line}` }}>
            {t.levels.map((level, i) => {
              const color = [themeColors.low, themeColors.medium, themeColors.high][i];
              return (
                <li
                  key={level.title}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(150px, 180px) 1fr",
                    gap: 16,
                    alignItems: "baseline",
                    padding: "18px 0",
                    borderBottom: `1px solid ${c.line}`,
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color, fontWeight: 700, fontSize: "0.98rem" }}>
                    <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: "50%", background: color, flex: "0 0 auto" }} />
                    {level.title}
                  </span>
                  <p style={{ ...bodyText, fontSize: "0.94rem" }}>{level.text}</p>
                </li>
              );
            })}
          </ul>

          {/* Limits */}
          <h3 style={{ margin: "48px 0 16px", color: c.heading, fontFamily: displayFont, fontSize: "1.3rem", fontWeight: 700, textAlign: align }}>
            {t.limitsTitle}
          </h3>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 12 }}>
            {t.limits.map((limit) => (
              <li key={limit} style={{ display: "flex", gap: 14, alignItems: "baseline", ...bodyText, fontSize: "0.95rem" }}>
                <span aria-hidden="true" style={{ color: accent, fontWeight: 800 }}>
                  —
                </span>
                <span>{limit}</span>
              </li>
            ))}
          </ul>

          {/* Partial analysis: deliberately noticeable */}
          <div
            role="note"
            style={{
              marginTop: 32,
              padding: "18px 20px",
              borderRadius: 10,
              background: c.warnBg,
              borderInlineStart: `5px solid ${c.warnBar}`,
              textAlign: align,
            }}
          >
            <p style={{ margin: "0 0 6px", color: c.warnTitle, fontWeight: 800, fontSize: "0.98rem" }}>
              <span aria-hidden="true">⚠ </span>
              {t.partialTitle}
            </p>
            <p style={{ margin: 0, color: c.heading, fontSize: "0.95rem", lineHeight: 1.8 }}>{t.partialText}</p>
          </div>

          {/* What happens to submitted text, and reporting */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32, marginTop: 40 }}>
            <div>
              <h3 style={{ ...itemTitle, margin: "0 0 8px" }}>{t.dataTitle}</h3>
              <p style={{ ...bodyText, fontSize: "0.94rem" }}>{t.dataText}</p>
              <p style={{ margin: "10px 0 0" }}>
                <Link href="/privacy" style={linkStyle}>
                  {t.privacyLink} →
                </Link>
              </p>
            </div>
            <div>
              <h3 style={{ ...itemTitle, margin: "0 0 8px" }}>{t.reportText}</h3>
              <p style={{ margin: "10px 0 0" }}>
                <Link href="/contact?topic=incorrect-result" style={linkStyle}>
                  {t.reportLink} →
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* 06 · The people behind it: names and GitHub only, no responsibilities claimed */}
        <section aria-labelledby="team" style={section}>
          {sectionHead(6, t.teamLabel, t.teamTitle, "team")}
          <p style={{ ...bodyText, maxWidth: 680, marginBottom: 32 }}>{t.teamIntro}</p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 28 }}>
            {t.team.map((name, i) => (
              <li key={TEAM_GITHUB[i]} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span
                  aria-hidden="true"
                  style={{
                    flex: "0 0 auto",
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    border: `1.5px solid ${accent}`,
                    color: accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: displayFont,
                    fontSize: "1.25rem",
                    fontWeight: 700,
                  }}
                >
                  {name.charAt(0)}
                </span>
                <div>
                  <p style={{ margin: "0 0 2px", color: c.heading, fontWeight: 700, fontSize: "1rem" }}>{name}</p>
                  <a
                    href={TEAM_GITHUB[i]}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...linkStyle, fontSize: "0.88rem" }}
                  >
                    GitHub ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Closing */}
        <section aria-labelledby="closing" style={{ ...section, paddingTop: 72 }}>
          <h2
            id="closing"
            style={{
              margin: "0 0 14px",
              color: c.heading,
              fontFamily: displayFont,
              fontSize: "clamp(1.8rem, 4.5vw, 2.6rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              textAlign: align,
            }}
          >
            {t.closingTitle}
          </h2>
          <p style={{ ...bodyText, maxWidth: 560, fontSize: "1.02rem" }}>{t.closingText}</p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: 28 }}>
            <Link href="/analyze" style={{ ...pill, background: accent, color: themeColors.onAccent }}>
              {t.closingCta}
            </Link>
            <Link href="/contact" style={linkStyle}>
              {t.contactLink}
            </Link>
          </div>
          <p style={{ margin: "48px 0 0" }}>
            <Link href="/" style={{ color: c.body, fontWeight: 600, textDecoration: "none" }}>
              {t.backLink}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
