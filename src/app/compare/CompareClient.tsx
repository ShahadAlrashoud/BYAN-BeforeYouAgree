"use client";

import type { FormEvent, CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "../providers";
import { useFlags } from "../components/FlagsProvider";
import {
  ComparisonPanel,
  FindingCard,
  RiskScaleBar,
  ScoreCircle,
  formatCheckedDate,
  getRiskTier,
  usePalette,
} from "../results/ResultsClient";
import { displayRiskLabel, isNearHighBoundary, resultAge } from "@/lib/resultDisplay";
import { printReport } from "@/lib/printReport";

// One clause as returned by /api/result/:id (same fields the results page uses)
type Clause = {
  category?: string;
  text?: string;
  plainExplanation?: string;
  riskReason?: string;
  suggestedAction?: string;
  evidence?: string;
  evidenceQuote?: string;
  severity?: "high" | "medium" | "low";
  riskWeight?: number;
  clauseRef?: string;
  verified?: boolean;
  matchType?: string;
  matchScore?: number;
};

// One analysed site, shaped like a /api/result/:id record
type SiteResult = {
  id?: string | number;
  url: string;
  lang?: string;
  riskScore: number;
  riskLevel: string;
  summaryEn?: string;
  summary?: string;
  clauses: Clause[];
  coverage?: { analyzedChars: number; totalChars: number };
  analyzedAt?: string;
  checkedAt?: string;
  createdAt?: string;
  resolvedUrl?: string;
  analysisSource?: string;
  analysisMethod?: string;
  analysisReason?: string;
  isSample?: boolean;
  reusedCached?: boolean;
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
    translating: "Translating...",
    summary: "Summary",
    findingsTitle: "Findings & Evidence",
    findingsNote:
      "Each finding is linked to a word-for-word quote from the policy. Only findings verified against the text count toward the risk score.",
    noSummary: "No summary is available.",
    noFindings: "No risks backed by clear text from the policy were found.",
    keywordNotice:
      "AI analysis was unavailable, so keyword detection was used (limited results). Try again in a moment.",
    analyzedOn: "Analyzed on",
    analyzedSource: "Analyzed source: ",
    openFull: "Open full result",
    coverage: (a: number, b: number) => `Read ${a.toLocaleString("en-US")} of ${b.toLocaleString("en-US")} characters.`,
    enterBoth: "Please enter both website URLs.",
    invalid1: "Please enter a valid URL for the first website.",
    invalid2: "Please enter a valid URL for the second website.",
    different: "Please enter two different website URLs.",
    sampleOnly:
      "These are example names, not real websites, so they cannot be analyzed. Enter the addresses of two real websites instead.",
    failed: "Unable to compare the websites. Please try again.",
    helperUrl: "Enter the website address as shown in your browser's address bar.",
    comparabilityNote: "Policies of different types of services may not be directly comparable.",
    disclaimer:
      "This is an automated summary, not legal advice. It can miss clauses or misread them, and it may be out of date if the policy has changed since the date above. Do not rely on it alone. Read the original Terms and Privacy Policy, and ask a qualified professional when it matters.",
    secureNote: "Automated analysis. Not legal advice.",
    printResults: "Print out results",
    popupBlocked: "Allow pop-ups for this site to save the PDF.",
    helpTitle: "How to read this page",
    helpFooter: "Results are automated and may contain mistakes. Use “Report an incorrect result” in the footer if something looks wrong.",
    replayTour: "Replay tour",
    close: "Close",
    skipTour: "Skip tour",
    next: "Next",
    done: "Done",
    quickTour: "Quick tour",
    tourStep: (n: number, total: number) => `Step ${n} of ${total}`,
    tourScoreTitle: "Comparison overview",
    tourScoreText: "Side-by-side scores, the verdict and the category breakdown. Scores are automated estimates, not legal advice.",
    tourSummaryTitle: "Plain-language summary",
    tourSummaryText: "A short overview of what the first policy says and what stands out.",
    tourFindingsText: "Each finding quotes the policy word for word, so you can check it yourself.",
    ageToday: "This analysis was made today.",
    ageDays: (n: number) => `This analysis is ${n} ${n === 1 ? "day" : "days"} old.`,
    nearHigh: "This result is close to the High Risk boundary.",
    rerunOld: (ttl: number) => `This result is older than ${ttl} days. Policies can change. Re-run the analysis for the latest version.`,
    rerunCached: (date: string) => `This result is from ${date}. Policies can change. Re-run the analysis for the latest version.`,
    dateNotRecorded: "date not recorded",
    rerunBtn: "Re-run analysis",
    rerunning: "Re-running...",

    howTitle: "How to compare",
    howSteps: [
      "Enter the address of the first website.",
      "Enter the address of a second website.",
      "Press “Compare these two sites” to compare their risk categories side by side.",
    ],
    sameTypeTip: "Tip: For the most useful comparison, pick two websites of the same type, such as two online shops or two social media apps. Policies of very different kinds of services are harder to compare directly.",

    sampleTitle: "How a comparison looks",
    sampleNote: "Fictional services, for illustration only.",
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
    translating: "جارٍ الترجمة...",
    summary: "الملخص",
    findingsTitle: "النتائج والأدلة",
    findingsNote:
      "كل نتيجة مرتبطة بنص حرفي من السياسة. فقط النتائج المؤكدة بدليل نصي تُحتسب في درجة المخاطر.",
    noSummary: "لا يتوفر ملخص.",
    noFindings: "لم يتم العثور على مخاطر مدعومة بنص واضح من السياسة.",
    keywordNotice:
      "تعذّر الوصول إلى تحليل الذكاء الاصطناعي، لذلك تم استخدام الكشف بالكلمات المفتاحية (نتائج محدودة). أعد المحاولة بعد قليل.",
    analyzedOn: "تاريخ التحليل",
    analyzedSource: "المصدر الذي تم تحليله: ",
    openFull: "فتح النتيجة الكاملة",
    coverage: (a: number, b: number) => `تمت قراءة ${a.toLocaleString("ar-SA")} من ${b.toLocaleString("ar-SA")} حرفًا.`,
    enterBoth: "يرجى إدخال رابطَي الموقعين.",
    invalid1: "يرجى إدخال رابط صحيح للموقع الأول.",
    invalid2: "يرجى إدخال رابط صحيح للموقع الثاني.",
    different: "يرجى إدخال رابطين مختلفين.",
    sampleOnly:
      "هذان اسمان توضيحيان وليسا موقعين حقيقيين، لذلك لا يمكن تحليلهما. أدخل عنواني موقعين حقيقيين بدلًا من ذلك.",
    failed: "تعذرت مقارنة الموقعين. حاول مرة أخرى.",
    helperUrl: "أدخل عنوان الموقع كما يظهر في شريط عناوين المتصفح.",
    comparabilityNote: "قد لا تكون سياسات أنواع الخدمات المختلفة قابلة للمقارنة بشكل مباشر.",
    disclaimer:
      "هذا ملخص آلي وليس استشارة قانونية. قد يغفل بعض البنود أو يفسرها بشكل غير دقيق، وقد لا يعكس أحدث نسخة إذا تغيّرت السياسة بعد التاريخ أعلاه. لا تعتمد عليه وحده: راجع نص الشروط وسياسة الخصوصية الأصلية، واستشر مختصًا عند الأهمية.",
    secureNote: "تحليل آلي. ليس استشارة قانونية.",
    printResults: "طباعة النتائج",
    popupBlocked: "اسمح بالنوافذ المنبثقة لهذا الموقع لحفظ الملف.",
    helpTitle: "كيف تقرأ هذه الصفحة",
    helpFooter: "النتائج آلية وقد تحتوي على أخطاء. استخدم «الإبلاغ عن نتيجة غير صحيحة» في التذييل إذا بدا شيء غير صحيح.",
    replayTour: "إعادة الجولة",
    close: "إغلاق",
    skipTour: "تخطي الجولة",
    next: "التالي",
    done: "تم",
    quickTour: "جولة سريعة",
    tourStep: (n: number, total: number) => `الخطوة ${n} من ${total}`,
    tourScoreTitle: "نظرة عامة على المقارنة",
    tourScoreText: "درجات جنبًا إلى جنب، والحكم، وتفصيل المخاطر حسب الفئة. الدرجات تقديرات آلية وليست استشارة قانونية.",
    tourSummaryTitle: "ملخص مبسّط",
    tourSummaryText: "نظرة سريعة على ما تقوله سياسة الموقع الأول وأبرز ما فيها.",
    tourFindingsText: "كل نتيجة تقتبس نص السياسة حرفيًا لتتمكن من التحقق بنفسك.",
    ageToday: "أُجري هذا التحليل اليوم.",
    ageDays: (n: number) => `عمر هذا التحليل ${n} يوم.`,
    nearHigh: "هذه النتيجة قريبة من حد الخطورة العالية.",
    rerunOld: (ttl: number) => `عمر هذه النتيجة أكثر من ${ttl} أيام. قد تتغير السياسات. أعد تشغيل التحليل للحصول على أحدث نسخة.`,
    rerunCached: (date: string) => `هذه النتيجة بتاريخ ${date}. قد تتغير السياسات. أعد تشغيل التحليل للحصول على أحدث نسخة.`,
    dateNotRecorded: "التاريخ غير مسجل",
    rerunBtn: "إعادة التحليل",
    rerunning: "جارٍ إعادة التحليل...",

    howTitle: "كيف تقارن",
    howSteps: [
      "أدخل عنوان الموقع الأول.",
      "أدخل عنوان موقع ثانٍ.",
      "اضغط «قارن بين هذين الموقعين» لعرض الدرجات والبنود المهمة جنبًا إلى جنب.",
    ],
    sameTypeTip: "نصيحة: للحصول على أفضل مقارنة، اختر موقعين من النوع نفسه، مثل متجرين إلكترونيين أو تطبيقين للتواصل الاجتماعي. ومن الصعب مقارنة سياسات خدمات مختلفة في طبيعتها بشكل مباشر.",

    sampleTitle: "شكل المقارنة",
    sampleNote: "خدمات وهمية، للتوضيح فقط.",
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
  },
};

type T = (typeof translations)["en"];

const COMPARE_TOUR_KEY = "byan_compare_tour_v1";

const SEVERITY_WEIGHT = { high: 15, medium: 8, low: 3 } as const;

// Fictional domains used by the sample pair (see translations.sampleSites)
const SAMPLE_HOSTS = new Set(["example-shop.com", "sample-app.com"]);

const TRANSLATABLE_FIELDS = ["category", "text", "plainExplanation", "riskReason", "suggestedAction"] as const;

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

function summaryOf(result: SiteResult): string {
  return result.summaryEn ?? result.summary ?? "";
}

// Builds a fictional result in the same shape as a real one, so the sample uses the real components
function sampleToResult(site: SampleSite): SiteResult {
  const riskLevel = site.score >= 60 ? "High Risk" : site.score >= 40 ? "Moderate Risk" : "Safe";

  return {
    url: `https://${site.name}`,
    isSample: true,
    riskScore: site.score,
    riskLevel,
    summaryEn: site.summary,
    clauses: site.clauses.map((c) => ({
      category: c.category,
      plainExplanation: c.text,
      evidence: c.quote,
      suggestedAction: c.action,
      severity: c.level,
      riskWeight: SEVERITY_WEIGHT[c.level],
      verified: false,
    })),
  };
}

// Merges translated text into the original clauses by position; scores and evidence always stay original
function mergeClauses(original: Clause[], translated: Clause[]): Clause[] {
  return original.map((orig, i) => {
    const tr = translated[i] || {};
    const merged: Clause = { ...orig };
    for (const key of TRANSLATABLE_FIELDS) {
      const value = tr[key];
      if (typeof value === "string" && value.trim()) merged[key] = value;
    }
    return merged;
  });
}

// Follows the site-wide language like the results page does: a result analysed in one language
// is translated on demand when the visitor switches language.
function useDisplayResult(result: SiteResult, lang: "en" | "ar") {
  const originalLang = result.lang === "ar" ? "ar" : "en";
  const needsTranslation = !result.isSample && lang !== originalLang;
  const [translated, setTranslated] = useState<{ lang: string; summary: string; clauses: Clause[] } | null>(null);
  const translatedLang = translated?.lang;

  useEffect(() => {
    if (!needsTranslation || translatedLang === lang) return;

    let cancelled = false;

    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        summaryEn: summaryOf(result),
        clauses: result.clauses,
        targetLang: lang,
      }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Translation failed.");
        return data;
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data.clauses)) {
          setTranslated({
            lang,
            summary: typeof data.summaryEn === "string" ? data.summaryEn : summaryOf(result),
            clauses: data.clauses,
          });
        }
      })
      .catch(() => {
        /* keep showing the original text */
      });

    return () => {
      cancelled = true;
    };
  }, [needsTranslation, lang, result, translatedLang]);

  const usable = needsTranslation && translated && translated.lang === lang ? translated : null;

  return {
    summary: usable ? usable.summary : summaryOf(result),
    clauses: usable ? mergeClauses(result.clauses, usable.clauses) : result.clauses,
    translating: needsTranslation && !usable,
  };
}

function SiteSection({
  result,
  label,
  lang,
  t,
  isFirst,
  index,
  rerunning,
  rerunError,
  onRerun,
}: {
  result: SiteResult;
  label: string;
  lang: "en" | "ar";
  t: T;
  isFirst: boolean;
  index: 0 | 1;
  rerunning: boolean;
  rerunError: string;
  onRerun: (index: 0 | 1) => void;
}) {
  const p = usePalette();
  const flags = useFlags();
  const isArabic = lang === "ar";
  const tier = getRiskTier(result.riskLevel);
  const colors = p.risk[tier];
  const { summary, clauses, translating } = useDisplayResult(result, lang);
  const analyzedRaw = result.analyzedAt || result.checkedAt || result.createdAt;
  const checkedDate = result.isSample ? "" : formatCheckedDate(analyzedRaw, isArabic);
  const checkedIso = (() => {
    const d = analyzedRaw ? new Date(analyzedRaw) : null;
    return d && !Number.isNaN(d.getTime()) ? d.toISOString() : undefined;
  })();

  // Same age, boundary, coverage and re-run rules as the results page (display only)
  const age =
    flags.newHome && !result.isSample
      ? resultAge({ analyzedAt: analyzedRaw, ttlDays: flags.cacheTtlDays })
      : null;
  const nearHigh = flags.newHome && !result.isSample && isNearHighBoundary(result.riskScore, result.riskLevel);
  const coverage =
    flags.newHome && result.coverage &&
    Number.isFinite(Number(result.coverage.analyzedChars)) &&
    Number.isFinite(Number(result.coverage.totalChars))
      ? result.coverage
      : null;
  const canRerunUrl = !result.isSample && /^https?:\/\//i.test(String(result.url));
  const showRerun =
    canRerunUrl && (flags.newHome ? Boolean(age?.canRerun) : Boolean(result.reusedCached));
  const ageText = !age?.known
    ? ""
    : age.days === 0
      ? t.ageToday
      : t.ageDays(age.days);
  const sourceUrl = result.resolvedUrl || result.url;
  const sectionTitle = { margin: "0 0 6px", color: p.heading, fontSize: "1.05rem", fontWeight: 700 } as const;
  const noticeStyle = {
    margin: "0 0 16px",
    padding: "10px 12px",
    background: p.risk.moderate.bg,
    color: p.risk.moderate.text,
    borderRadius: 10,
    fontSize: "0.82rem",
  } as const;

  return (
    <section
      aria-label={label}
      style={{
        marginBottom: 44,
        paddingTop: 28,
        borderTop: `1px solid ${p.line}`,
        textAlign: isArabic ? "right" : "left",
      }}
    >
      <p
        style={{
          margin: "0 0 4px",
          color: p.accentText,
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: isArabic ? "0" : "0.06em",
          textTransform: isArabic ? "none" : "uppercase",
        }}
      >
        {label}
      </p>
      <h2 dir="ltr" style={{ margin: "0 0 10px", color: p.heading, fontSize: "1.5rem", fontWeight: 800, wordBreak: "break-all", textAlign: isArabic ? "right" : "left" }}>
        {getHostname(result.url)}
      </h2>

      {checkedDate && (
        <p style={{ margin: "0 0 8px", color: p.heading, fontWeight: 700, fontSize: "0.9rem" }}>
          {t.analyzedOn}: <time dateTime={checkedIso}>{checkedDate}</time>
          {ageText && <> · {ageText}</>}
        </p>
      )}
      {coverage && (
        <p style={{ margin: "0 0 8px", color: p.muted, fontSize: "0.85rem" }}>
          {t.coverage(Number(coverage.analyzedChars), Number(coverage.totalChars))}
        </p>
      )}
      {nearHigh && (
        <p role="note" style={{ ...noticeStyle, margin: "0 0 8px" }}>{t.nearHigh}</p>
      )}

      {showRerun && (
        <div data-print-hide style={{ ...noticeStyle, margin: "8px 0 16px" }}>
          <p style={{ margin: "0 0 10px" }}>
            {flags.newHome
              ? t.rerunOld(flags.cacheTtlDays)
              : t.rerunCached(checkedDate || t.dateNotRecorded)}
          </p>
          <button
            type="button"
            onClick={() => onRerun(index)}
            disabled={rerunning}
            style={{ ...pillButtonStyle(p), cursor: rerunning ? "wait" : "pointer" }}
          >
            {rerunning ? t.rerunning : t.rerunBtn}
          </button>
          {rerunError && <p role="alert" style={{ margin: "10px 0 0" }}>{rerunError}</p>}
        </div>
      )}

      {/* Score: same scale or circle as the results page */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 28 }}>
        {flags.newHome ? (
          <RiskScaleBar
            score={result.riskScore}
            tier={tier}
            levelText={displayRiskLabel(result.riskLevel, lang)}
            isArabic={isArabic}
          />
        ) : (
          <>
            <ScoreCircle score={result.riskScore} tier={tier} isArabic={isArabic} />
            <span
              style={{
                marginTop: 16,
                padding: "6px 18px",
                borderRadius: 999,
                background: colors.bg,
                color: colors.text,
                border: `1.5px solid ${colors.ring}`,
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              {displayRiskLabel(result.riskLevel, lang)}
            </span>
          </>
        )}
      </div>

      {/* Summary: same box as the results page */}
      <div
        id={isFirst ? "tour-summary" : undefined}
        style={{
          background: colors.bg,
          border: `1px solid ${colors.ring}`,
          borderRadius: 16,
          padding: "20px 22px",
          marginBottom: 32,
        }}
      >
        <h3
          style={{
            margin: "0 0 10px",
            color: colors.text,
            fontSize: "0.8rem",
            fontWeight: 800,
            letterSpacing: isArabic ? "0" : "0.06em",
            textTransform: isArabic ? "none" : "uppercase",
          }}
        >
          {t.summary}
        </h3>
        <p style={{ margin: 0, color: p.text, lineHeight: 1.8, fontSize: "1.02rem" }}>
          {summary || t.noSummary}
        </p>
        {translating && (
          <p role="status" style={{ margin: "10px 0 0", color: p.accentText, fontSize: "0.82rem", fontWeight: 600 }}>
            {t.translating}
          </p>
        )}
      </div>

      {/* Findings: same cards as the results page (original quote, meaning, action, feedback) */}
      <div id={isFirst ? "tour-findings" : undefined}>
        <h3 style={sectionTitle}>{t.findingsTitle}</h3>
        <p style={{ margin: "0 0 16px", color: p.body, fontSize: "0.85rem", lineHeight: 1.6 }}>{t.findingsNote}</p>

        {sourceUrl && (
          <p style={{ margin: "0 0 16px", color: p.body, fontSize: "0.9rem" }}>
            {t.analyzedSource}
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", wordBreak: "break-all" }}>
              {sourceUrl}
            </a>
          </p>
        )}
        {(result.analysisMethod === "keyword" || (result.analysisSource === "keyword" && !result.analysisMethod)) ? (
          <p role="status" style={noticeStyle}>{t.keywordNotice}</p>
        ) : null}

        {clauses.length === 0 ? (
          <p style={{ color: p.body }}>{t.noFindings}</p>
        ) : (
          clauses.map((c, idx) => (
            <FindingCard key={idx} index={idx} finding={c} isArabic={isArabic} analysisId={result.isSample ? undefined : result.id} />
          ))
        )}
      </div>

      {!result.isSample && result.id && (
        <p data-print-hide style={{ margin: "18px 0 0" }}>
          <Link
            href={`/results?id=${result.id}`}
            style={{ color: p.accentText, fontWeight: 700, fontSize: "0.9rem", textDecoration: "underline" }}
          >
            {t.openFull} {isArabic ? "←" : "→"}
          </Link>
        </p>
      )}
    </section>
  );
}

// Same button look as the results page's pill buttons
function pillButtonStyle(p: ReturnType<typeof usePalette>): CSSProperties {
  return {
    padding: "7px 16px",
    borderRadius: 999,
    border: "none",
    background: p.accentSoft,
    color: p.accentText,
    fontWeight: 700,
    fontSize: "0.82rem",
  };
}

export default function ComparePage() {
  const [url1, setUrl1] = useState("");
  const [url2, setUrl2] = useState("");
  const [result1, setResult1] = useState<SiteResult | null>(null);
  const [result2, setResult2] = useState<SiteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [rerunning, setRerunning] = useState<0 | 1 | null>(null);
  const [rerunError, setRerunError] = useState<{ index: 0 | 1; message: string } | null>(null);

  // Help panel and tour (same behaviour as the results page)
  const [helpOpen, setHelpOpen] = useState(false);
  const [tourStep, setTourStep] = useState(-1); // -1 = not running

  const reportRef = useRef<HTMLElement>(null);

  const { theme, lang, colors: themeColors, setLang } = useTheme();
  const isDark = theme === "dark";
  const isAr = lang === "ar";
  const displayLang: "en" | "ar" = isAr ? "ar" : "en";
  const t = translations[displayLang];
  const p = usePalette();

  // The "?" button (HelpButton) toggles this page's help panel, as on the results page
  useEffect(() => {
    function onToggle() {
      setHelpOpen((v) => !v);
    }
    window.addEventListener("byan:toggle-results-help", onToggle);
    return () => window.removeEventListener("byan:toggle-results-help", onToggle);
  }, []);

  // Esc closes the help panel and the tour
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setHelpOpen(false);
      if (tourStep >= 0) endTour();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tourStep]);

  // Scroll the section the tour is pointing at into view
  useEffect(() => {
    if (tourStep < 0) return;
    const ids = ["tour-score", "tour-summary", "tour-findings"];
    const el = document.getElementById(ids[tourStep]);
    if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [tourStep]);

  // Clear the status message after a few seconds
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  function endTour() {
    setTourStep(-1);
    try {
      localStorage.setItem(COMPARE_TOUR_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }

  function startTourOnce() {
    try {
      if (!localStorage.getItem(COMPARE_TOUR_KEY)) setTourStep(0);
    } catch {
      /* storage unavailable: skip the tour */
    }
  }

  function replayTour() {
    setHelpOpen(false);
    setTourStep(0);
  }

  // Page colors. Light values come from the shared tokens in globals.css
  const colors = {
    background: "transparent",
    card: isDark ? "#111827" : "var(--surface)",
    heading: isDark ? "#f1f5f9" : "#1e293b",
    text: isDark ? "#cbd5e1" : "#475569",
    muted: isDark ? "#94a3b8" : "#5b6b80",
    border: isDark ? "#334155" : "var(--border)",
    input: isDark ? "#0f172a" : "var(--input)",
  };

  const page: CSSProperties = {
    minHeight: "100vh",
    background: "transparent",
    color: colors.text,
    padding: "56px 20px 80px",
    direction: isAr ? "rtl" : "ltr",
    textAlign: isAr ? "right" : "left",
  };

  // Same width as the results page so a comparison reads the same way
  const container: CSSProperties = {
    maxWidth: 760,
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
    // No outline override: the global :focus-visible ring keeps keyboard focus visible
    boxSizing: "border-box",
  };

  async function fetchResultRecord(id: string | number, fallbackUrl: string): Promise<SiteResult> {
    const res = await fetch(`/api/result/${id}`);
    const full = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(full.error || t.failed);
    }

    // Keep the whole record: the findings need the quote, meaning and action fields, not just the category and text
    return {
      ...full,
      id: full.id ?? id,
      url: full.url || fallbackUrl,
      clauses: Array.isArray(full.clauses) ? full.clauses : [],
    } as SiteResult;
  }

  async function analyzeWebsite(url: string): Promise<SiteResult> {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, lang: displayLang }),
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

    return fetchResultRecord(data.id, url);
  }

  async function handleCompare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setNotice("");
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
      startTourOnce();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.failed);
    } finally {
      setLoading(false);
    }
  }

  // Re-runs one site's analysis, the same way the results page does, and replaces only that site
  async function handleRerun(index: 0 | 1) {
    const current = index === 0 ? result1 : result2;
    if (!current || rerunning !== null) return;

    setRerunning(index);
    setRerunError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: current.url, lang: displayLang, rerun: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.id) {
        throw new Error(String(data.error || t.failed).replace(/^BLOCKED:\s*/, ""));
      }
      const fresh = await fetchResultRecord(data.id, current.url);
      if (index === 0) setResult1(fresh);
      else setResult2(fresh);
    } catch (err) {
      setRerunError({ index, message: err instanceof Error ? err.message : t.failed });
    } finally {
      setRerunning(null);
    }
  }

  function handleSavePdf() {
    if (!result1 || !result2) return;
    const host1 = getHostname(result1.url).replace(/[^a-z0-9.-]/gi, "_") || "site1";
    const host2 = getHostname(result2.url).replace(/[^a-z0-9.-]/gi, "_") || "site2";
    const day = new Date().toISOString().slice(0, 10);
    const ok = printReport({
      element: reportRef.current,
      fileTitle: `BYAN-compare-${host1}-vs-${host2}-${day}`,
      isArabic: isAr,
      dir: isAr ? "rtl" : "ltr",
      isDark,
    });
    if (!ok) setNotice(t.popupBlocked);
  }

  const hasRealResults = Boolean(result1 && result2);
  // Until a real comparison runs, the sample uses exactly the same layout
  const shown: [SiteResult, SiteResult] = result1 && result2
    ? [result1, result2]
    : [sampleToResult(t.sampleSites[0]), sampleToResult(t.sampleSites[1])];

  const tourSteps = [
    { id: "tour-score", title: t.tourScoreTitle, text: t.tourScoreText },
    { id: "tour-summary", title: t.tourSummaryTitle, text: t.tourSummaryText },
    { id: "tour-findings", title: t.findingsTitle, text: t.tourFindingsText },
  ];

  return (
    <div style={page}>
      <div style={container}>
        <header style={{ textAlign: "center", marginBottom: 36 }}>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 40px)",
              fontWeight: 700,
              letterSpacing: 0,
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

        {notice && (
          <p role="status" style={{ textAlign: "center", color: p.accentText, fontSize: "0.85rem", fontWeight: 600 }}>
            {notice}
          </p>
        )}

        {!loading && (
          <>
            {!hasRealResults && (
              <div style={{ marginBottom: 24 }}>
                <h2 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 800, color: colors.heading }}>
                  {t.sampleTitle}
                </h2>
                <p style={{ margin: 0, fontSize: 13, color: colors.muted }}>{t.sampleNote}</p>
              </div>
            )}

            {hasRealResults && (
              <p style={{ margin: "0 0 12px", fontSize: 13, color: colors.muted }}>{t.comparabilityNote}</p>
            )}

            {/* The report: everything in this section is what "Print out results" copies */}
            <section ref={reportRef} aria-label={hasRealResults ? t.title : t.sampleTitle}>
              {hasRealResults && (
                <p style={{ margin: "0 0 24px", padding: "12px 14px", borderRadius: 10, background: p.altBg, color: p.body, fontSize: "0.82rem", lineHeight: 1.7 }}>
                  {t.disclaimer}
                </p>
              )}

              {/* Comparison overview: scores, verdict, stats and category breakdown (same panel as the results page) */}
              <div id="tour-score" style={{ marginBottom: 8 }}>
                <ComparisonPanel
                  current={shown[0]}
                  other={shown[1]}
                  isArabic={isAr}
                  onClear={undefined}
                  labelA={t.first}
                  labelB={t.second}
                />
              </div>

              {/* One full analysis per site, in the same layout as the results page */}
              <SiteSection
                result={shown[0]}
                label={t.first}
                lang={displayLang}
                t={t}
                isFirst
                index={0}
                rerunning={rerunning === 0}
                rerunError={rerunError?.index === 0 ? rerunError.message : ""}
                onRerun={handleRerun}
              />
              <SiteSection
                result={shown[1]}
                label={t.second}
                lang={displayLang}
                t={t}
                isFirst={false}
                index={1}
                rerunning={rerunning === 1}
                rerunError={rerunError?.index === 1 ? rerunError.message : ""}
                onRerun={handleRerun}
              />
            </section>

            {/* Same action row as the results page: language, print, and how the analysis works */}
            {hasRealResults && (
              <div data-print-hide style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, margin: "8px 0 24px" }}>
                <button
                  type="button"
                  onClick={() => setLang(isAr ? "en" : "ar")}
                  lang={isAr ? "en" : "ar"}
                  style={{ ...pillButtonStyle(p), cursor: "pointer" }}
                >
                  {isAr ? "View in English" : "عرض بالعربية"}
                </button>
                <button
                  type="button"
                  onClick={handleSavePdf}
                  style={{ ...pillButtonStyle(p), cursor: "pointer" }}
                >
                  {t.printResults}
                </button>
              </div>
            )}

            {helpOpen && (
              <div
                id="byan-help-panel"
                role="region"
                aria-label={t.helpTitle}
                data-print-hide
                style={{
                  margin: "16px auto 0",
                  maxWidth: 520,
                  padding: "16px 18px",
                  background: p.card,
                  border: `1px solid ${p.border}`,
                  borderRadius: 14,
                  textAlign: isAr ? "right" : "left",
                  boxShadow: p.shadow,
                }}
              >
                <h2 style={{ margin: "0 0 8px", color: p.heading, fontSize: "1.05rem", fontWeight: 700 }}>
                  {t.helpTitle}
                </h2>
                <ul style={{ margin: "0 0 12px", paddingInlineStart: 18, color: p.text, fontSize: "0.88rem", lineHeight: 1.7 }}>
                  {tourSteps.map((s) => (
                    <li key={s.id}>
                      <strong>{s.title}:</strong> {s.text}
                    </li>
                  ))}
                  <li>{t.helpFooter}</li>
                </ul>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button type="button" onClick={replayTour} style={pillButtonStyle(p)}>
                    {t.replayTour}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHelpOpen(false)}
                    style={{ ...pillButtonStyle(p), background: "transparent", border: `1px solid ${p.border}` }}
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            )}
          </>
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

      {/* One-time tour card (same as the results page) */}
      {tourStep >= 0 && hasRealResults && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.quickTour}
          style={{
            position: "fixed",
            insetInline: 16,
            bottom: 16,
            zIndex: 50,
            maxWidth: 420,
            marginInline: "auto",
            padding: "16px 18px",
            background: isDark ? "#0f172a" : "#ffffff",
            border: `2px solid ${p.accent}`,
            borderRadius: 14,
            boxShadow: "0 12px 32px rgba(0,0,0,0.25)",
            textAlign: isAr ? "right" : "left",
          }}
        >
          <p style={{ margin: "0 0 4px", color: p.body, fontSize: "0.75rem", fontWeight: 700 }}>
            {t.tourStep(tourStep + 1, tourSteps.length)}
          </p>
          <h2 style={{ margin: "0 0 6px", color: p.heading, fontSize: "1rem", fontWeight: 800 }}>
            {tourSteps[tourStep].title}
          </h2>
          <p style={{ margin: "0 0 14px", color: p.text, fontSize: "0.88rem", lineHeight: 1.6 }}>
            {tourSteps[tourStep].text}
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "space-between", flexWrap: "wrap" }}>
            <button type="button" onClick={endTour} style={{ ...pillButtonStyle(p), background: "transparent", border: `1px solid ${p.border}` }}>
              {t.skipTour}
            </button>
            <button
              type="button"
              autoFocus
              onClick={() => (tourStep >= tourSteps.length - 1 ? endTour() : setTourStep(tourStep + 1))}
              style={{ ...pillButtonStyle(p), background: p.accent, color: p.onAccent }}
            >
              {tourStep >= tourSteps.length - 1 ? t.done : t.next}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
