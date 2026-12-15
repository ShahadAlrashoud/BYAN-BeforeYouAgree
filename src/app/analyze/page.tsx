"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTheme } from "../providers";
import AnalyzeInput from "./AnalyzeInput";
import { useFlags } from "../components/FlagsProvider";
import { ResultsContent } from "../results/ResultsClient";

const content = {
    en: {
        titlePrefix: "Reading the ",
        titleAccent: "fine print",
        failedPrefix: "Analysis ",
        failedAccent: "failed",
        wait: "We're reading the policy and checking every finding against the original text. This usually takes a few seconds.",
        analyzing: "Analyzing...",
        longWait: "Still working. This one is a long policy, so it may take a little longer.",
        readingSite: "Reading",
        stepsLabel: [
            "Reading the fine print",
            "Checking what happens to your data",
            "Finding the clauses that matter",
            "Checking the final details",
        ],
        loading: "Loading...",
        chips: ["Verified quotes only", "0–100 risk score", "Plain language"],
        tryAnother: "Analyze another URL",
        back: "← Back to Homepage",
        missingUrl: "Missing URL. Go back and paste a valid URL.",
        blocked:
            "This site blocks automated tools from reading it directly. Try copying the link to its Terms of Service or Privacy Policy page yourself and paste that instead.",
        connectError: "Could not connect to API.",
        accessRequired:
            "The full analysis needs an access code. Choose Full analysis on the input page and enter the code.",
    },
    ar: {
        titlePrefix: "نقرأ ",
        titleAccent: "التفاصيل الدقيقة",
        failedPrefix: "فشل ",
        failedAccent: "التحليل",
        wait: "نقرأ السياسة ونتحقق من كل نتيجة مقابل النص الأصلي. يستغرق ذلك عادةً بضع ثوانٍ.",
        analyzing: "جارٍ التحليل...",
        longWait: "ما زلنا نعمل. هذه السياسة طويلة، لذا قد يستغرق الأمر وقتًا أطول قليلاً.",
        readingSite: "نقرأ",
        stepsLabel: [
            "نقرأ الشروط بعناية",
            "نتحقق مما يحدث لبياناتك",
            "نبحث عن البنود المهمة",
            "نراجع التفاصيل الأخيرة",
        ],
        loading: "جارٍ التحميل...",
        chips: ["اقتباسات موثّقة فقط", "درجة من 0 إلى 100", "لغة بسيطة"],
        tryAnother: "تحليل رابط آخر",
        back: "→ العودة إلى الصفحة الرئيسية",
        missingUrl: "الرابط مفقود. ارجع والصق رابطًا صالحًا.",
        blocked:
            "يمنع هذا الموقع الأدوات الآلية من قراءته مباشرة. حاول نسخ رابط صفحة شروط الخدمة أو سياسة الخصوصية بنفسك ولصقه هنا بدلاً من ذلك.",
        connectError: "تعذر الاتصال بالخادم.",
        accessRequired:
            "التحليل الكامل يحتاج رمز وصول. اختر التحليل الكامل من صفحة الإدخال وأدخل الرمز.",
    },
};

// Icons for the waiting screen steps (drawn in currentColor, so they follow the theme)
const STEP_ICON_PROPS = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
};
const STEP_ICONS = [
    // reading the fine print: document
    <svg key="doc" {...STEP_ICON_PROPS}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="16" y2="17" /></svg>,
    // checking data: shield
    <svg key="shield" {...STEP_ICON_PROPS}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>,
    // finding clauses: search
    <svg key="search" {...STEP_ICON_PROPS}><circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" /></svg>,
    // final details: check
    <svg key="check" {...STEP_ICON_PROPS}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
];

// Cycles through the steps every few seconds, with an icon on top, the step text and three moving dots.
function LoadingSteps({ labels, color, soft }: { labels: string[]; color: string; soft: string }) {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => setIndex((n) => (n + 1) % labels.length), 2800);
        return () => clearInterval(timer);
    }, [labels.length]);

    return (
        <div
            aria-hidden="true"
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, minHeight: 110 }}
        >
            <div
                key={index}
                style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: soft,
                    color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: "byan-step-in 0.4s ease-out",
                }}
            >
                {STEP_ICONS[index % STEP_ICONS.length]}
            </div>
            <p style={{ margin: 0, fontWeight: 600, fontSize: "0.95rem", textAlign: "center", color }}>
                {labels[index]}
                <span dir="ltr" style={{ display: "inline-block", minWidth: "1.4em", textAlign: "left" }}>
                    <span className="byan-loading-dot">.</span>
                    <span className="byan-loading-dot">.</span>
                    <span className="byan-loading-dot">.</span>
                </span>
            </p>
        </div>
    );
}

// Marker stored in `error` when the analysis itself failed (no risk result available)
const ANALYSIS_FAILED = "__ANALYSIS_FAILED__";

function AnalysisFailedBlock({
    isAr,
    colors
}: {
    isAr: boolean;
    colors: ReturnType<typeof useTheme>["colors"];
}) {
    const reasons = isAr
        ? [
              "تعذّر الوصول إلى صفحة سياسة الخصوصية.",
              "عدم توفر نص السياسة أو تعذّر استخراجه.",
              "قيود يفرضها الموقع على الوصول إلى محتواه.",
              "مشكلة مؤقتة في استجابة الموقع."
          ]
        : [
              "The privacy policy page could not be reached.",
              "The policy text is unavailable or could not be extracted.",
              "The website restricts access to its content.",
              "A temporary issue with the website's response."
          ];

    return (
           <div
            style={{
                marginBottom: 22,
                padding: 20,
                borderRadius: 12,
                border: "1px solid #f59e0b",
                borderInlineStart: "4px solid #f59e0b",
                background: "rgba(245, 158, 11, 0.14)",
                color: colors.text,
                lineHeight: 1.8,
                textAlign: isAr ? "right" : "left"
            }}
        >
                     <h2
                style={{
                    margin: "0 0 6px",
                    fontSize: "1.2rem",
                    fontWeight: 800,
                    color: colors.heading,
                    display: "flex",
                    alignItems: "center",
                    gap: 8
                }}
            >
                <span aria-hidden="true" style={{ color: "#d97706", fontSize: "1.3rem" }}>⚠</span>
                {isAr ? "تعذّر إكمال التحليل" : "Unable to Complete Analysis"}
            </h2>

            <p style={{ margin: "0 0 10px" }}>
                {isAr ? "لم نتمكن من إكمال تحليل هذا الموقع." : "We couldn't complete the analysis of this website."}
            </p>
            <p style={{ margin: "0 0 4px", fontWeight: 700 }}>
                {isAr ? "قد يكون السبب أحد الأمور التالية:" : "This may be due to one of the following:"}
            </p>
            <ul style={{ margin: "0 0 16px", paddingInlineStart: 22 }}>
                {reasons.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <h3 style={{ margin: "0 0 4px", fontSize: "1rem", fontWeight: 800, color: colors.heading }}>
                {isAr ? "ملاحظة مهمة" : "Important Note"}
            </h3>
            <p style={{ margin: "0 0 10px" }}>
                {isAr
                    ? "تعذّر التحليل لا يعني أن الموقع آمن أو غير آمن، وإنما يعني أن النظام لم يتمكن من الحصول على معلومات كافية لإكمال الفحص."
                    : "A failed analysis does not mean the website is safe or unsafe. It means the system could not obtain enough information to complete the check."}
            </p>
        
        </div>
    );
}

function Spinner({ track, ring }: { track: string; ring: string }) {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    return (
        <svg width={76} height={76} viewBox="0 0 76 76" aria-hidden="true">
            <circle cx="38" cy="38" r={radius} fill="none" stroke={track} strokeWidth="7" />
            <circle
                cx="38"
                cy="38"
                r={radius}
                fill="none"
                stroke={ring}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${circumference * 0.28} ${circumference}`}
            >
                <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 38 38"
                    to="360 38 38"
                    dur="1s"
                    repeatCount="indefinite"
                />
            </circle>
        </svg>
    );
}

function AnalyzeContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const url = searchParams.get("url");
    // Once the analysis is saved, the same page shows its results (?id=...)
    const id = searchParams.get("id");
    // Only the custom model is offered; older links with tier=free or tier=full run it too.
    const tier = "custom";
    const [error, setError] = useState("");
    const [isLongWait, setIsLongWait] = useState(false);

    // After 12 seconds of waiting, say that this is a long policy (only while analyzing, not on error)
    useEffect(() => {
        if (error) return;
        const timer = setTimeout(() => setIsLongWait(true), 12000);
        return () => clearTimeout(timer);
    }, [error]);

    // The site's domain name, shown above the card so the user can see which site is being read
    const siteDomain = (() => {
        if (!url) return "";
        try {
            return new URL(url).hostname.replace(/^www\./, "");
        } catch {
            return "";
        }
    })();
    const { theme, lang, colors: themeColors } = useTheme();
    const isDark = theme === "dark";
    const isAr = lang === "ar";
    const t = content[lang];
    // NEW_HOME: with no ?url=, show the input page (link / screenshots / pasted text) instead of "Missing URL"
    const { newHome } = useFlags();

    // Same neutral tokens as the homepage
    const colors = {
        pageBg: "transparent",
        heading: isDark ? "#f1f1f1" : "#1e293b",
        body: isDark ? "#94a3b8" : "#64748b"
    };

    // Guard so only ONE analysis request is sent per URL
    // (blocks Strict Mode's double run and re-runs when `lang` loads from the theme provider)
    const startedForRef = useRef<string | null>(null);

    useEffect(() => {
        if (!url) {
            if (!newHome) setError(t.missingUrl);
            return;
        }

        if (startedForRef.current === url) return;
        startedForRef.current = url;

        async function runAnalysis() {
            try {
                const response = await fetch("/api/analyze", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ url, lang, tier })
                });

                const text = await response.text();

                let data;
                try {
                    data = JSON.parse(text);
                } catch {
                    throw new Error(`Server returned: ${text}`);
                }

                if (!response.ok) {
                    const message = data.error || "Analysis failed.";
                    if (data.code === "access_required") setError(t.accessRequired);
                    else if (data.code === "busy" || response.status === 400) setError(message);
                    else setError(ANALYSIS_FAILED);
                    return;
                }

                router.replace(`/analyze?id=${data.id}`);
            } catch (err) {
                console.error("Analysis error:", err);
                setError(err instanceof Error ? err.message : t.connectError);
            }
        }

        runAnalysis();
        // Only re-run when the URL itself changes
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url]);

    // All hooks above run on every render, so these early returns are safe
    if (id) return <ResultsContent />;
    if (newHome && !url) return <AnalyzeInput />;

    const accentButton = {
        display: "inline-block",
        border: "none",
        borderRadius: 12,
        padding: "13px 26px",
        background: themeColors.accent,
        color: themeColors.onAccent,
        fontWeight: 700,
        fontSize: "0.95rem",
        textDecoration: "none",
        boxShadow: `0 0 0 6px ${themeColors.accentSoft}`
    };

    return (
        <div
            dir={isAr ? "rtl" : "ltr"}
            style={{ background: colors.pageBg, color: colors.heading }}
        >
            <div style={{ position: "relative", overflow: "hidden", width: "100%" }}>

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        maxWidth: 760,
                        margin: "0 auto",
                        width: "100%",
                        padding: "80px 24px 72px",
                        textAlign: "center"
                    }}
                >
                    <h1
                        style={{
                            fontSize: "clamp(2rem, 4.5vw, 3rem)",
                            fontWeight: 800,
                            margin: "0 0 16px",
                            lineHeight: 1.15
                        }}
                    >
                        {error ? t.failedPrefix : t.titlePrefix}
                        <span style={{ color: error ? themeColors.high : themeColors.accent }}>
                            {error ? t.failedAccent : t.titleAccent}
                        </span>
                    </h1>

                    {!error && (
                        <p
                            style={{
                                fontSize: "1.05rem",
                                color: colors.body,
                                margin: "0 auto 32px",
                                maxWidth: 520,
                                lineHeight: 1.6
                            }}
                        >
                            {t.wait}
                        </p>
                    )}

                    {!error && siteDomain && (
                        <p
                            dir="ltr"
                            style={{ margin: "0 0 14px", fontSize: "0.95rem", color: colors.body }}
                        >
                            {t.readingSite}{" "}
                            <strong style={{ color: themeColors.accentText }}>{siteDomain}</strong>
                        </p>
                    )}

                    {/* Card — same style as the homepage input card */}
                    <div
                        style={{
                            maxWidth: 580,
                            margin: error ? "24px auto 0" : "0 auto",
                            padding: 24,
                            borderRadius: 20,
                            background: themeColors.card,
                            border: `1px solid ${themeColors.border}`,
                            boxShadow: isDark
                                ? "0 10px 30px rgba(0,0,0,0.35)"
                                : "0 10px 30px rgba(15,23,42,0.08)"
                        }}
                    >
                        {!error ? (
                            <div role="status" aria-live="polite">
                                <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                                    <Spinner track={themeColors.accentSoft} ring={themeColors.accent} />
                                </div>
                                <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                                    {t.analyzing}
                                </span>
                                {isLongWait && (
                                    <p style={{ margin: "0 0 14px", fontSize: "0.88rem", color: colors.body }}>
                                        {t.longWait}
                                    </p>
                                )}
                                <div style={{ margin: "0 0 18px" }}>
                                    <LoadingSteps
                                        labels={t.stepsLabel}
                                        color={themeColors.accentText}
                                        soft={themeColors.accentSoft}
                                    />
                                </div>
                                {url && (
                                    <div
                                        dir="ltr"
                                        style={{
                                            padding: "14px 16px",
                                            borderRadius: 12,
                                            border: `1px solid ${themeColors.border}`,
                                            background: themeColors.input,
                                            color: themeColors.heading,
                                            fontSize: "0.9rem",
                                            wordBreak: "break-all",
                                            textAlign: "left"
                                        }}
                                    >
                                        {url}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div role="alert">
                                {error === ANALYSIS_FAILED ? (
                                    <AnalysisFailedBlock isAr={isAr} colors={themeColors} />
                                ) : (
                                    <div
                                        style={{
                                            borderRadius: 12,
                                            border: `1px solid ${themeColors.high}`,
                                            background: "var(--risk-high-soft)",
                                            padding: "14px 16px",
                                            color: themeColors.high,
                                            fontSize: "0.92rem",
                                            lineHeight: 1.7,
                                            textAlign: isAr ? "right" : "left",
                                            marginBottom: 22
                                        }}
                                    >
                                        {error}
                                    </div>
                                )}
                                <Link href="/" style={accentButton}>
                                    {t.tryAnother}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Chips — same as homepage trust chips */}
                    {!error && (
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: 10,
                                marginTop: 22
                            }}
                        >
                            {t.chips.map((chip) => (
                                <span
                                    key={chip}
                                    style={{
                                        padding: "6px 14px",
                                        borderRadius: 999,
                                        fontSize: "0.8rem",
                                        fontWeight: 600,
                                        background: themeColors.accentSoft,
                                        color: themeColors.accentText
                                    }}
                                >
                                    ✓ {chip}
                                </span>
                            ))}
                        </div>
                    )}

                    <div style={{ marginTop: 28 }}>
                        <Link
                            href="/"
                            style={{
                                color: themeColors.accentText,
                                fontWeight: 700,
                                fontSize: "0.9rem",
                                textDecoration: "none"
                            }}
                        >
                            {t.back}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Shown while the URL parameters load; translated like the rest of the page
function LoadingFallback() {
    const { lang, colors } = useTheme();
    const isAr = lang === "ar";
    return (
        <p
            role="status"
            dir={isAr ? "rtl" : "ltr"}
            style={{ textAlign: "center", padding: "48px", color: colors.muted, fontSize: "0.95rem" }}
        >
            {isAr ? content.ar.loading : content.en.loading}
        </p>
    );
}

export default function AnalyzePage() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <AnalyzeContent />
        </Suspense>
    );
}
