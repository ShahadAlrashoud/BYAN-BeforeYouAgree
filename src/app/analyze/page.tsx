
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTheme } from "../providers";
import TermsBackground from "../components/TermsBackground";
import AnalysisErrorNotice from "../components/AnalysisErrorNotice";

function AnalyzeContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const url = searchParams.get("url");

    const { theme, lang, colors: themeColors } = useTheme();
    const isDark = theme === "dark";
    const isAr = lang === "ar";

    const [error, setError] = useState("");
    const [policyText, setPolicyText] = useState("");
    const [loading, setLoading] = useState(false);
    const [analysisFailed, setAnalysisFailed] = useState(false);

    const [mode, setMode] = useState<"url" | "text">(
        url ? "url" : "text"
    );

    const t = {
        title: isAr ? "تحليل سياسة الخصوصية" : "Privacy Policy Analysis",
        description: isAr
            ? "الصقي نص سياسة الخصوصية أو استخدمي رابط الموقع."
            : "Paste a privacy policy or use a website URL.",
        paste: isAr ? "لصق نص السياسة" : "Paste policy text",
        url: isAr ? "تحليل رابط" : "Analyze URL",
        placeholder: isAr
            ? "الصقي نص سياسة الخصوصية هنا..."
            : "Paste the privacy policy text here...",
        analyze: isAr ? "ابدأ التحليل" : "Start Analysis",
        analyzing: isAr ? "جارٍ التحليل..." : "Analyzing...",
        tooShort: isAr
            ? "النص قصير جدًا. يرجى إدخال نص سياسة خصوصية كافٍ (50 حرفًا على الأقل)."
            : "The text is too short. Please enter at least 50 characters.",
        missingUrl: isAr
            ? "رابط الموقع غير موجود."
            : "Website URL is missing.",
        back: isAr ? "العودة للرئيسية" : "Back to Homepage",
        connectError: isAr
            ? "تعذر الاتصال بالخادم."
            : "Could not connect to server."
    };

    const colors = {
        pageBg: isDark
            ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)"
            : "#ffffff",
        heading: isDark ? "#f1f1f1" : "#1e293b",
        body: isDark ? "#94a3b8" : "#64748b"
    };

    async function startAnalysis() {
        setError("");
        setAnalysisFailed(false);

        if (mode === "text" && policyText.trim().length < 50) {
            setError(t.tooShort);
            return;
        }

        if (mode === "url" && !url) {
            setError(t.missingUrl);
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    mode === "text"
                        ? { text: policyText.trim(), lang }
                        : { url, lang }
                )
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || t.connectError);
            }

            if (!data.id) {
                throw new Error(t.connectError);
            }

            router.push(`/results?id=${data.id}`);

        } catch (err) {
            setAnalysisFailed(true);
            setError(
                err instanceof Error
                    ? err.message
                    : t.connectError
            );
        } finally {
            setLoading(false);
        }
    }

    const buttonStyle = {
        padding: "13px 22px",
        border: "none",
        borderRadius: 12,
        background: themeColors.accent,
        color: themeColors.onAccent,
        fontWeight: 700,
        cursor: loading ? "not-allowed" : "pointer",
        opacity: loading ? 0.7 : 1,
        fontSize: "1rem"
    };

    return (
        <div
            dir={isAr ? "rtl" : "ltr"}
            style={{
                background: colors.pageBg,
                color: colors.heading,
                minHeight: "100vh"
            }}
        >
            <div style={{ position: "relative", overflow: "hidden" }}>
                <TermsBackground />

                <main
                    style={{
                        position: "relative",
                        zIndex: 1,
                        maxWidth: 760,
                        margin: "0 auto",
                        padding: "75px 24px"
                    }}
                >
                    <h1
                        style={{
                            textAlign: "center",
                            fontSize: "clamp(2rem, 4.5vw, 3rem)",
                            fontWeight: 800,
                            marginBottom: 14
                        }}
                    >
                        {t.title}
                    </h1>

                    <p
                        style={{
                            textAlign: "center",
                            color: colors.body,
                            marginBottom: 30
                        }}
                    >
                        {t.description}
                    </p>

                    <section
                        style={{
                            padding: 24,
                            borderRadius: 20,
                            background: themeColors.card,
                            border: `1px solid ${themeColors.border}`,
                            boxShadow: isDark
                                ? "0 10px 30px rgba(0,0,0,0.35)"
                                : "0 10px 30px rgba(15,23,42,0.08)"
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                gap: 10,
                                marginBottom: 22
                            }}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setMode("url");
                                    setError("");
                                    setAnalysisFailed(false);
                                }}
                                style={{
                                    ...buttonStyle,
                                    flex: 1,
                                    background: mode === "url"
                                        ? themeColors.accent
                                        : themeColors.input,
                                    color: mode === "url"
                                        ? themeColors.onAccent
                                        : colors.heading
                                }}
                            >
                                {t.url}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setMode("text");
                                    setError("");
                                    setAnalysisFailed(false);
                                }}
                                style={{
                                    ...buttonStyle,
                                    flex: 1,
                                    background: mode === "text"
                                        ? themeColors.accent
                                        : themeColors.input,
                                    color: mode === "text"
                                        ? themeColors.onAccent
                                        : colors.heading
                                }}
                            >
                                {t.paste}
                            </button>
                        </div>

                        {mode === "url" ? (
                            <div
                                style={{
                                    padding: 15,
                                    borderRadius: 12,
                                    background: themeColors.input,
                                    border: `1px solid ${themeColors.border}`,
                                    direction: "ltr",
                                    textAlign: "left",
                                    wordBreak: "break-all"
                                }}
                            >
                                {url || t.missingUrl}
                            </div>
                        ) : (
                            <>
                                <textarea
                                    value={policyText}
                                    onChange={(e) =>
                                        setPolicyText(e.target.value)
                                    }
                                    placeholder={t.placeholder}
                                    rows={10}
                                    maxLength={100000}
                                    style={{
                                        width: "100%",
                                        boxSizing: "border-box",
                                        padding: 16,
                                        borderRadius: 12,
                                        border: `1px solid ${themeColors.border}`,
                                        background: themeColors.input,
                                        color: colors.heading,
                                        resize: "vertical",
                                        fontSize: "1rem",
                                        lineHeight: 1.7,
                                        fontFamily: "inherit"
                                    }}
                                />

                                <p
                                    style={{
                                        color: colors.body,
                                        fontSize: "0.85rem"
                                    }}
                                >
                                    {policyText.length} / 100000
                                </p>
                            </>
                        )}

                      {analysisFailed ? (
    <>
        <AnalysisErrorNotice
            language={isAr ? "ar" : "en"}
        />
        <p
            role="alert"
            style={{
                color: themeColors.high,
                fontSize: "0.85rem",
                marginTop: 8,
                lineHeight: 1.6
            }}
        >
            {error}
        </p>
    </>
) : error ? (
    <div
        role="alert"
        style={{
            marginTop: 18,
            padding: 14,
            borderRadius: 12,
            border: `1px solid ${themeColors.high}`,
            color: themeColors.high,
            lineHeight: 1.7
        }}
    >
        {error}
    </div>
) : null}

                        <button
                            type="button"
                            onClick={startAnalysis}
                            disabled={loading}
                            style={{
                                ...buttonStyle,
                                width: "100%",
                                marginTop: 20
                            }}
                        >
                            {loading ? t.analyzing : t.analyze}
                        </button>
                    </section>

                    <div style={{ textAlign: "center", marginTop: 28 }}>
                        <Link
                            href="/"
                            style={{
                                color: themeColors.accentText,
                                fontWeight: 700,
                                textDecoration: "none"
                            }}
                        >
                            {t.back}
                        </Link>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default function AnalyzePage() {
    return (
        <Suspense
            fallback={
                <p style={{ textAlign: "center", padding: 48 }}>
                    Loading...
                </p>
            }
        >
            <AnalyzeContent />
        </Suspense>
    );
}
