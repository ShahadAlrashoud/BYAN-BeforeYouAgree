"use client";

import HeroLogo from "@/app/components/HeroLogo";
import type { FormEvent, CSSProperties } from "react";
import { useState } from "react";
import { useTheme } from "../providers";

type WebsiteResult = {
  url: string;
  websiteName?: string;
  riskScore?: number;
  overallRiskScore?: number;
  summary?: string;
  coverage?: { analyzedChars: number; totalChars: number };
  clauses?: {
    category?: string;
    text?: string;
    risk?: number | string;
    riskScore?: number | string;
  }[];
};

type SampleSite = {
  name: string;
  score: number;
  summary: string;
  clauses: {
    category: string;
    text: string;
    quote: string;
    action: string;
    level: "high" | "medium" | "low";
  }[];
};

const translations = {
  en: {
    title: "Compare Websites",
    subtitle:
      "Compare the Terms of Service and Privacy Policies of two websites.",
    first: "First website",
    second: "Second website",
    placeholder1: "e.g. example-shop.com",
    placeholder2: "e.g. sample-app.com",
    submit: "Compare these two sites",
    loading: "Analyzing both websites...",
    score: "Risk score",
    summary: "Summary",
    differences: "Policy findings",
    noSummary: "No summary is available.",
    noClauses: "No clause details were returned.",
    risk: "Risk",
    low: "Low Risk",
    medium: "Moderate Risk",
    high: "High Risk",
    enterBoth: "Please enter both website URLs.",
    invalid1: "Please enter a valid URL for the first website.",
    invalid2: "Please enter a valid URL for the second website.",
    different: "Please enter two different website URLs.",
    sampleOnly:
      "These are example names, not real websites, so they cannot be analyzed. Enter the addresses of two real websites instead.",
    failed: "Unable to compare the websites. Please try again.",
    helperUrl: "Enter the website address as shown in your browser's address bar.",
    comparabilityNote: "Policies of different types of services may not be directly comparable.",
    coverage: (a: number, b: number) => `Read ${a.toLocaleString("en-US")} of ${b.toLocaleString("en-US")} characters.`,
    resultLabel: "Website",
    secureNote: "Automated analysis. Not legal advice.",

    howTitle: "How to compare",
    howSteps: [
      "Enter the address of the first website.",
      "Enter the address of a second website.",
      "Press “Compare these two sites” to compare their risk categories side by side.",
    ],
    sameTypeTip: "Tip: For the most useful comparison, pick two websites of the same type, such as two online shops or two social media apps. Policies of very different kinds of services are harder to compare directly.",

    sampleLabel: "Format example only",
    sampleTitle: "Sample comparison",
    sampleSummary: "Summary",
    sampleQuote: "Original text (example)",
    sampleMeans: "What it means",
    sampleAction: "What you can do",
    sampleNote:
      "Format example only unless its weights are shown. Key differences are generated from detected clauses and may not capture the full policy. Illustrative example with fictional services.",
    sampleSites: [
      {
        name: "example-shop.com",
        score: 28,
        summary: "This example service shares data only with the providers it needs to complete a purchase, and nothing renews automatically.",
        clauses: [
          { category: "Data sharing", text: "Your data goes only to payment and delivery providers.", quote: "We share your details only with payment and delivery providers.", action: "Nothing urgent. Check again if you change your payment or delivery provider.", level: "low" },
          { category: "Renewal", text: "Nothing renews automatically.", quote: "Purchases are one-time and do not renew automatically.", action: "No action needed. Keep the order confirmation in case you need it.", level: "low" },
          { category: "Disputes", text: "Disagreements go to the local courts.", quote: "Any dispute is decided by the courts in the local area.", action: "Keep receipts and messages in case you need to take a dispute to court.", level: "medium" },
        ],
      },
      {
        name: "sample-app.com",
        score: 74,
        summary: "This example service shares data with advertising partners, renews subscriptions automatically and sends disputes to private arbitration.",
        clauses: [
          { category: "Data sharing", text: "Your data may reach companies that advertise to you.", quote: "We may share your data with advertising partners.", action: "Look for an opt-out from advertising sharing in the account settings.", level: "high" },
          { category: "Renewal", text: "The subscription renews on its own each period.", quote: "Your subscription renews automatically at the end of each period.", action: "Set a reminder before the renewal date and cancel if you no longer need it.", level: "medium" },
          { category: "Disputes", text: "Disputes are settled privately, not in court.", quote: "All disputes must go to private arbitration.", action: "Read the arbitration clause and check whether you can opt out within a set time.", level: "high" },
        ],
      },
    ] as SampleSite[],
    sampleDiffTitle: "Key differences in this sample",
    sampleDiffs: [
      "Data sharing: the second service shares more widely.",
      "Disputes: the first uses local courts, the second uses arbitration.",
      "Renewal: only the second renews automatically.",
    ],
  },
  ar: {
    title: "مقارنة المواقع",
    subtitle: "قارن بين شروط الخدمة وسياسات الخصوصية لموقعين.",
    first: "الموقع الأول",
    second: "الموقع الثاني",
    placeholder1: "مثال: example-shop.com",
    placeholder2: "مثال: sample-app.com",
    submit: "قارن بين هذين الموقعين",
    loading: "جارٍ تحليل الموقعين...",
    score: "درجة المخاطر",
    summary: "الملخص",
    differences: "نتائج تحليل السياسات",
    noSummary: "لا يتوفر ملخص.",
    noClauses: "لم يتم إرجاع تفاصيل البنود.",
    risk: "المخاطر",
    low: "منخفض", 
    medium: "مخاطر متوسطة",
    high: "عالي الخطورة", 
    enterBoth: "يرجى إدخال رابطَي الموقعين.",
    invalid1: "يرجى إدخال رابط صحيح للموقع الأول.",
    invalid2: "يرجى إدخال رابط صحيح للموقع الثاني.",
    different: "يرجى إدخال رابطين مختلفين.",
    sampleOnly:
      "هذان اسمان توضيحيان وليسا موقعين حقيقيين، لذلك لا يمكن تحليلهما. أدخل عنواني موقعين حقيقيين بدلًا من ذلك.", 
    failed: "تعذرت مقارنة الموقعين. حاول مرة أخرى.",
    helperUrl: "أدخل عنوان الموقع كما يظهر في شريط عناوين المتصفح.", 
    comparabilityNote: "قد لا تكون سياسات أنواع الخدمات المختلفة قابلة للمقارنة بشكل مباشر.", 
    coverage: (a: number, b: number) => `تمت قراءة ${a.toLocaleString("ar-SA")} من ${b.toLocaleString("ar-SA")} حرفًا.`, 
    resultLabel: "الموقع",
    secureNote: "تحليل آلي. ليس استشارة قانونية.", 

    howTitle: "كيف تقارن",
    howSteps: [
      "أدخل عنوان الموقع الأول.",
      "أدخل عنوان موقع ثانٍ.",
      "اضغط «قارن بين هذين الموقعين» لعرض الدرجات والبنود المهمة جنبًا إلى جنب.",
    ],
    sameTypeTip: "نصيحة: للحصول على أفضل مقارنة، اختر موقعين من النوع نفسه، مثل متجرين إلكترونيين أو تطبيقين للتواصل الاجتماعي. ومن الصعب مقارنة سياسات خدمات مختلفة في طبيعتها بشكل مباشر.",

    sampleLabel: "نموذج توضيحي فقط", 
    sampleTitle: "مقارنة نموذجية",
    sampleSummary: "الملخص",
    sampleQuote: "النص الأصلي (مثال)",
    sampleMeans: "ماذا يعني",
    sampleAction: "الإجراء المقترح",
    sampleNote:
      "نموذج توضيحي فقط ما دُونت أوزانه. تُنشأ الفروق الجوهرية من البنود المكتشفة وقد لا تشمل السياسة بأكملها. مثال توضيحي لخدمات وهمية، وليست نتائج عن مواقع حقيقية.", 
    sampleSites: [
      {
        name: "example-shop.com",
        score: 28,
        summary: "تشارك هذه الخدمة التوضيحية البيانات فقط مع المزودين اللازمين لإتمام الشراء، ولا يتجدد أي شيء تلقائيًا.",
        clauses: [
          { category: "مشاركة البيانات", text: "تصل بياناتك فقط إلى مزودي الدفع والتوصيل.", quote: "نشارك بياناتك فقط مع مزودي الدفع والتوصيل.", action: "لا يلزم إجراء عاجل. راجع الأمر إن غيّرت مزود الدفع أو التوصيل.", level: "low" },
          { category: "التجديد", text: "لا يتجدد أي شيء تلقائيًا.", quote: "المشتريات لمرة واحدة ولا تتجدد تلقائيًا.", action: "لا يلزم إجراء. احتفظ بتأكيد الطلب في حال احتجته.", level: "low" },
          { category: "النزاعات", text: "تُحال الخلافات إلى المحاكم المحلية.", quote: "تُفصل أي نزاع أمام المحاكم في المنطقة المحلية.", action: "احتفظ بالإيصالات والرسائل في حال احتجت إلى رفع نزاع أمام المحكمة.", level: "medium" },
        ],
      },
      {
        name: "sample-app.com",
        score: 74,
        summary: "تشارك هذه الخدمة التوضيحية البيانات مع شركاء إعلانيين، وتجدد الاشتراكات تلقائيًا، وتحيل النزاعات إلى تحكيم خاص.",
        clauses: [
          { category: "مشاركة البيانات", text: "قد تصل بياناتك إلى شركات تعلن لك.", quote: "قد نشارك بياناتك مع شركاء إعلانيين.", action: "ابحث في إعدادات الحساب عن خيار إيقاف مشاركة البيانات للإعلانات.", level: "high" },
          { category: "التجديد", text: "يتجدد الاشتراك تلقائيًا في كل فترة.", quote: "يتجدد اشتراكك تلقائيًا في نهاية كل فترة.", action: "ضع تذكيرًا قبل موعد التجديد، وألغِ الاشتراك إن لم تعد بحاجة إليه.", level: "medium" },
          { category: "النزاعات", text: "تُحسم النزاعات بشكل خاص لا أمام المحاكم.", quote: "يجب إحالة جميع النزاعات إلى تحكيم خاص.", action: "اقرأ بند التحكيم وتحقق من إمكانية الانسحاب منه خلال مدة محددة.", level: "high" },
        ],
      },
    ] as SampleSite[],
    sampleDiffTitle: "أبرز الفروق في هذا النموذج",
    sampleDiffs: [
      "مشاركة البيانات: الخدمة الثانية تشارك بيانات أكثر.",
      "النزاعات: الأولى تعتمد المحاكم المحلية، والثانية تعتمد التحكيم.",
      "التجديد: الثانية فقط تتجدد تلقائيًا.",
    ],
  },
};

type T = (typeof translations)["en"];

function normalizeUrl(value: string): string | null {
  let input = value.trim();

  if (!input) return null;

  if (!/^https?:\/\//i.test(input)) {
    input = `https://${input}`;
  }

  try {
    const parsed = new URL(input);

    if (
      !["http:", "https:"].includes(parsed.protocol) ||
      !parsed.hostname.includes(".") ||
      parsed.hostname.startsWith(".") ||
      parsed.hostname.endsWith(".")
    ) {
      return null;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getScore(result: WebsiteResult): number | null {
  const raw: unknown = result.overallRiskScore ?? result.riskScore;

  if (raw === undefined || raw === null || raw === "") {
    return null;
  }

  const score = Number(raw);

  return Number.isFinite(score) && score >= 0 && score <= 100 ? score : null;
}

// Light-mode amber is darkened for readable contrast; dark mode keeps the brighter tones.
function levelColors(isDark: boolean) {
  return {
    high: isDark ? "#f08a8a" : "#b83a3a",
    medium: isDark ? "#e0b44a" : "#8a5f0a",
    low: isDark ? "#5ccf94" : "#1a6e45",
  };
}

function getRiskLevel(score: number, t: T, isDark: boolean) {
  const c = levelColors(isDark);

  if (score >= 70) {
    return { key: "high" as const, label: t.high, color: c.high, background: "#feecec", symbol: "▲" };
  }

  if (score >= 40) {
    return { key: "medium" as const, label: t.medium, color: c.medium, background: "#fff5d9", symbol: "●" };
  }

  return { key: "low" as const, label: t.low, color: c.low, background: "#e6f7ee", symbol: "✓" };
}

// Fictional domains used by the sample pair (see translations.sampleSites)
const SAMPLE_HOSTS = new Set(["example-shop.com", "sample-app.com"]);

function getClauseScore(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export default function ComparePage() {
  const [url1, setUrl1] = useState("");
  const [url2, setUrl2] = useState("");
  const [result1, setResult1] = useState<WebsiteResult | null>(null);
  const [result2, setResult2] = useState<WebsiteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { theme, lang, colors: themeColors } = useTheme();
  const isDark = theme === "dark";
  const isAr = lang === "ar";
  const t = translations[isAr ? "ar" : "en"];
  const lvl = levelColors(isDark);

  // Page-specific neutral tokens (accents come from themeColors)
  const colors = {
    background: isDark ? "#0b1120" : "#f8fafc",
    card: isDark ? "#111827" : "#ffffff",
    heading: isDark ? "#f1f5f9" : "#1e293b",
    text: isDark ? "#cbd5e1" : "#475569",
    muted: isDark ? "#94a3b8" : "#5b6b80",
    border: isDark ? "#334155" : "#e2e8f0",
    input: isDark ? "#0f172a" : "#ffffff",
  };

  const page: CSSProperties = {
    minHeight: "100vh",
    background: colors.background,
    color: colors.text,
    padding: "56px 20px 80px",
    direction: isAr ? "rtl" : "ltr",
    textAlign: isAr ? "right" : "left",
  };

  const container: CSSProperties = {
    maxWidth: 1040,
    margin: "0 auto",
  };

  const card: CSSProperties = {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: 18,
    padding: 26,
    boxShadow: isDark
      ? "0 6px 24px rgba(0,0,0,0.25)"
      : "0 6px 24px rgba(15,23,42,0.06)",
  };

  const inputStyle: CSSProperties = {
    width: "100%",
    marginTop: 8,
    padding: "13px 14px",
    borderRadius: 10,
    border: `1px solid ${colors.border}`,
    background: colors.input,
    color: colors.heading,
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  };

  async function analyzeWebsite(url: string): Promise<WebsiteResult> {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, lang }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        String(data.error || data.message || t.failed).replace(
          /^BLOCKED:\s*/,
          ""
        )
      );
    }

    const res = await fetch(`/api/result/${data.id}`);
    const full = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(full.error || t.failed);
    }

    return {
      url: full.url || url,
      riskScore: full.riskScore,
      summary: full.summaryEn ?? full.summary,
      coverage: full.coverage,
      clauses: (full.clauses ?? []).map(
        (c: { category?: string; text?: string; riskWeight?: number }) => ({
          category: c.category,
          text: c.text,
          risk: c.riskWeight,
        })
      ),
    };
  }

  async function handleCompare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setResult1(null);
    setResult2(null);

    if (!url1.trim() || !url2.trim()) {
      setError(t.enterBoth);
      return;
    }

    const normalized1 = normalizeUrl(url1);
    const normalized2 = normalizeUrl(url2);

    if (!normalized1) {
      setError(t.invalid1);
      return;
    }

    if (!normalized2) {
      setError(t.invalid2);
      return;
    }

    if (getHostname(normalized1) === getHostname(normalized2)) {
      setError(t.different);
      return;
    }

    // The sample pair uses fictional domains that do not resolve; show the built-in sample instead of calling the analyzer.
    if (SAMPLE_HOSTS.has(getHostname(normalized1)) || SAMPLE_HOSTS.has(getHostname(normalized2))) {
      setError(t.sampleOnly);
      return;
    }

    setLoading(true);

    try {
      const [first, second] = await Promise.all([
        analyzeWebsite(normalized1),
        analyzeWebsite(normalized2),
      ]);

      setResult1(first);
      setResult2(second);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.failed);
    } finally {
      setLoading(false);
    }
  }

  function renderResult(result: WebsiteResult, index: number) {
    const score = getScore(result);
    const level = score !== null ? getRiskLevel(score, t, isDark) : null;
    const clauses = result.clauses ?? [];

    return (
      <article key={index} style={card}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: themeColors.accentText,
            marginBottom: 8,
          }}
        >
          {t.resultLabel} {isAr ? (index + 1).toLocaleString("ar-SA") : index + 1}
        </div>

        <h2
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: colors.heading,
            margin: "0 0 18px",
            wordBreak: "break-word",
          }}
        >
          {result.websiteName || getHostname(result.url)}
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          {level && (
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 99,
                background: isDark ? "transparent" : level.background,
                border: `1px solid ${level.color}`,
                color: level.color,
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              <span aria-hidden="true">{level.symbol} </span>
              {level.label}
            </span>
          )}
          {result.coverage && (
            <p style={{ margin: 0, fontSize: 12, color: colors.muted }}>
              {t.coverage(result.coverage.analyzedChars, result.coverage.totalChars)}
            </p>
          )}
        </div>

        <h3
          style={{
            fontSize: 15,
            fontWeight: 750,
            color: colors.heading,
            margin: "0 0 8px",
          }}
        >
          {t.summary}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.8, margin: "0 0 22px" }}>
          {result.summary?.trim() || t.noSummary}
        </p>

        <h3
          style={{
            fontSize: 15,
            fontWeight: 750,
            color: colors.heading,
            margin: "0 0 10px",
          }}
        >
          {t.differences}
        </h3>

        {clauses.length === 0 ? (
          <p style={{ fontSize: 13, color: colors.muted, margin: 0 }}>
            {t.noClauses}
          </p>
        ) : (
          <div style={{ display: "grid", gap: 10 }}>
            {clauses.map((clause, i) => {
              const clauseScore = getClauseScore(
                clause.riskScore ?? clause.risk
              );

              const clauseRisk =
                clauseScore === null || !Number.isFinite(clauseScore)
                  ? null
                  : clauseScore >= 15
                  ? { color: lvl.high, label: t.high, symbol: "▲" }
                  : clauseScore >= 8
                  ? { color: lvl.medium, label: t.medium, symbol: "●" }
                  : { color: lvl.low, label: t.low, symbol: "✓" };

              return (
                <div
                  key={i}
                  style={{
                    border: `1px solid ${colors.border}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 6,
                      flexWrap: "wrap",
                    }}
                  >
                    <strong style={{ fontSize: 13, color: colors.heading }}>
                      {clause.category || "—"}
                    </strong>

                    {clauseRisk && (
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: clauseRisk.color,
                        }}
                      >
                        <span aria-hidden="true">{clauseRisk.symbol} </span>
                        {t.risk}: {clauseRisk.label}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
                    {clause.text || "—"}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </article>
    );
  }

  const levelLabel = { high: t.high, medium: t.medium, low: t.low };
  const levelSymbol = { high: "▲", medium: "●", low: "✓" };

  return (
    <div style={page}>
      <div style={container}>
        <header style={{ textAlign: "center", marginBottom: 36 }}>
          <HeroLogo />
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 40px)",
              fontWeight: 850,
              letterSpacing: isAr ? 0 : "-0.7px",
              lineHeight: 1.25,
              margin: "0 0 14px",
              color: colors.heading,
            }}
          >
            {t.title}
          </h1>

          <p
            style={{
              color: colors.muted,
              fontSize: 15,
              lineHeight: 1.8,
              maxWidth: 620,
              margin: "0 auto",
            }}
          >
            {t.subtitle}
          </p>
        </header>

        {/* How to compare */}
        <section
          aria-labelledby="how-to-compare"
          style={{ ...card, marginBottom: 24, padding: 22 }}
        >
          <h2
            id="how-to-compare"
            style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 800, color: colors.heading }}
          >
            {t.howTitle}
          </h2>
          <ol style={{ margin: "0 0 14px", paddingInlineStart: 22, fontSize: 14, lineHeight: 1.9 }}>
            {t.howSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p style={{ margin: "14px 0 0", fontSize: 14, lineHeight: 1.7, color: colors.muted }}>
            {t.sameTypeTip}
          </p>
        </section>

        <form onSubmit={handleCompare} style={{ ...card, marginBottom: 30 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: 22,
            }}
          >
            <div>
              <label
                htmlFor="compare-url-1"
                style={{ fontSize: 14, fontWeight: 700 }}
              >
                {t.first}
              </label>
              <input
                id="compare-url-1"
                type="text"
                inputMode="url"
                autoComplete="url"
                value={url1}
                onChange={(event) => setUrl1(event.target.value)}
                placeholder={t.placeholder1}
                style={inputStyle}
                disabled={loading}
                dir="ltr"
              />
            </div>

            <div>
              <label
                htmlFor="compare-url-2"
                style={{ fontSize: 14, fontWeight: 700 }}
              >
                {t.second}
              </label>
              <input
                id="compare-url-2"
                type="text"
                inputMode="url"
                autoComplete="url"
                value={url2}
                onChange={(event) => setUrl2(event.target.value)}
                placeholder={t.placeholder2}
                style={inputStyle}
                disabled={loading}
                dir="ltr"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                color: isDark ? "#fca5a5" : "#b91c1c",
                background: isDark ? "#351b28" : "#fef2f2",
                border: `1px solid ${isDark ? "#7f1d35" : "#fecaca"}`,
                borderRadius: 10,
                padding: "12px 14px",
                fontSize: 13,
                lineHeight: 1.6,
                marginTop: 20,
              }}
            >
              {error}
            </div>
          )}
          <p style={{ marginTop: 14, fontSize: 13, color: colors.muted }}>{t.helperUrl}</p>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: 24,
              padding: "15px 20px",
              border: "none",
              borderRadius: 11,
              background: themeColors.accent,
              color: themeColors.onAccent,
              opacity: loading ? 0.6 : 1,
              fontSize: 15,
              fontWeight: 750,
              cursor: loading ? "wait" : "pointer",
              boxShadow: `0 0 0 5px ${themeColors.accentSoft}`,
              transition: "opacity 0.2s ease",
            }}
          >
            {loading ? t.loading : t.submit}
          </button>
        </form>

        {loading && (
          <p
            role="status"
            style={{
              textAlign: "center",
              color: colors.muted,
              padding: 20,
              fontSize: 14,
            }}
          >
            {t.loading}
          </p>
        )}

        {result1 && result2 ? (
          <>
            <p style={{ marginTop: 18, fontSize: 13, color: colors.muted }}>{t.comparabilityNote}</p>
            <section aria-label={t.differences}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
                gap: 22,
                alignItems: "start",
              }}
            >
              {renderResult(result1, 0)}
              {renderResult(result2, 1)}
            </div>
          </section>
          </>
        ) : (
          !loading && (
            /* Static sample comparison (shown until a real comparison runs) */
            <section aria-labelledby="sample-compare">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                  marginBottom: 6,
                }}
              >
                <h2
                  id="sample-compare"
                  style={{ margin: 0, fontSize: 18, fontWeight: 800, color: colors.heading }}
                >
                  {t.sampleTitle}
                </h2>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 800,
                    background: themeColors.accentSoft,
                    color: themeColors.accentText,
                    border: `1px solid ${themeColors.accent}`,
                  }}
                >
                  {t.sampleLabel}
                </span>
              </div>
              <p style={{ margin: "0 0 16px", fontSize: 13, color: colors.muted }}>
                {t.sampleNote}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
                  gap: 22,
                  alignItems: "start",
                  marginBottom: 18,
                }}
              >
                {t.sampleSites.map((site, i) => {
                  const lv = getRiskLevel(site.score, t, isDark);
                  return (
                    <article key={site.name} style={card}>
                      <h3
                        dir="ltr"
                        style={{
                          margin: "0 0 12px",
                          fontSize: 18,
                          fontWeight: 800,
                          color: colors.heading,
                          textAlign: isAr ? "right" : "left",
                        }}
                      >
                        {site.name}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
                        <span
                          style={{
                            padding: "5px 12px",
                            borderRadius: 99,
                            border: `1px solid ${lv.color}`,
                            color: lv.color,
                            fontWeight: 700,
                            fontSize: 13,
                          }}
                        >
                          <span aria-hidden="true">{lv.symbol} </span>
                          {lv.label}
                        </span>
                      </div>
                      <div style={{ position: "relative", height: 8, borderRadius: 999, marginBottom: 16, background: "linear-gradient(to right, #22c55e, #f59e0b, #ef4444)" }}>
                        <span
                          aria-hidden="true"
                          style={{ position: "absolute", top: "50%", insetInlineStart: `${site.score}%`, marginInlineStart: -9, marginTop: -9, width: 18, height: 18, borderRadius: "50%", background: "#ffffff", border: `3px solid ${lv.color}` }}
                        />
                      </div>
                      <div style={{ borderRadius: 12, border: `1px solid ${colors.border}`, borderInlineStart: `4px solid ${lv.color}`, background: themeColors.accentSoft, padding: "12px 14px", marginBottom: 16 }}>
                        <span style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: themeColors.accentText, marginBottom: 4 }}>{t.sampleSummary}</span>
                        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: colors.heading }}>{site.summary}</p>
                      </div>
                      <div style={{ display: "grid", gap: 16 }}>
                        {site.clauses.map((c) => (
                          <div
                            key={c.category}
                            style={{
                              borderTop: `1px solid ${colors.border}`,
                              borderBottom: `1px solid ${colors.border}`,
                              borderInlineStart: `4px solid ${lvl[c.level]}`,
                              borderRadius: 14,
                              padding: "14px 16px",
                              background: themeColors.card,
                            }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                              <strong style={{ fontSize: 14, color: colors.heading }}>{c.category}</strong>
                              <span style={{ fontSize: 12, fontWeight: 700, color: lvl[c.level] }}>
                                <span aria-hidden="true">{levelSymbol[c.level]} </span>
                                {t.risk}: {levelLabel[c.level]}
                              </span>
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                              <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: colors.muted, marginBottom: 4 }}>{t.sampleQuote}</span>
                                <blockquote
                                  dir="auto"
                                  style={{ margin: 0, padding: "10px 12px", borderRadius: 10, border: `1px solid ${colors.border}`, background: isDark ? "rgba(255,255,255,0.04)" : "#f8fafc", color: colors.heading, fontSize: 13, lineHeight: 1.6, fontStyle: "italic" }}
                                >
                                  “{c.quote}”
                                </blockquote>
                              </div>
                              <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: colors.muted, marginBottom: 4 }}>{t.sampleMeans}</span>
                                <p style={{ margin: "0 0 12px", fontSize: 13, lineHeight: 1.7, color: colors.heading }}>{c.text}</p>
                                <div style={{ background: themeColors.accentSoft, borderRadius: 10, padding: "10px 12px" }}>
                                  <span style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: themeColors.accentText, marginBottom: 4 }}>{t.sampleAction}</span>
                                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: colors.heading, fontWeight: 500 }}>{c.action}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>

              <div style={{ ...card, padding: 20 }}>
                <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 800, color: colors.heading }}>
                  {t.sampleDiffTitle}
                </h3>
                <ul style={{ margin: 0, paddingInlineStart: 20, fontSize: 14, lineHeight: 1.9 }}>
                  {t.sampleDiffs.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </section>
          )
        )}

        <p
          style={{
            textAlign: "center",
            color: colors.muted,
            fontSize: 12,
            lineHeight: 1.8,
            margin: "32px auto 0",
            maxWidth: 650,
          }}
        >
          {t.secureNote}
        </p>
      </div>
    </div>
  );
}