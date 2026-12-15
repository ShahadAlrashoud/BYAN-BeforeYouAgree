"use client";

// The /analyze input page (NEW_HOME): choose the analysis type, then give BYAN a policy.
//   Link         -> goes to /analyze?url=...&tier=..., which runs the analysis and shows progress
//   Screenshots  -> ImageAnalyzer (reads text in the browser, then posts it with the chosen tier)
//   Paste text   -> posts the text to /api/analyze with the chosen tier
// The daily allowance and the access check are enforced by /api/analyze for all three.
import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";
import ImageAnalyzer from "../components/ImageAnalyzer";
import type { Tier } from "../components/AnalysisTierPicker";
import { inputStrings } from "./inputStrings";

type Tab = "url" | "files" | "text";

// Step labels for this page.
const stepLabels = {
    en: { type: "Analysis type", source: "Policy source", start: "Start the analysis" },
    ar: { type: "نوع التحليل", source: "مصدر السياسة", start: "ابدأ التحليل" },
} as const;

type Colors = ReturnType<typeof useTheme>["colors"];

function StepTitle({ n, children, colors }: { n: number; children: ReactNode; colors: Colors }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span
                style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: colors.accent,
                    color: colors.onAccent,
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}
            >
                {n}
            </span>
            <h2 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700, color: colors.heading }}>{children}</h2>
        </div>
    );
}

export default function AnalyzeInput() {
    const router = useRouter();
    const { theme, lang, colors } = useTheme();
    const isDark = theme === "dark";
    const isAr = lang === "ar";
    const t = inputStrings[isAr ? "ar" : "en"];
    const steps = stepLabels[isAr ? "ar" : "en"];

    const [tab, setTab] = useState<Tab>("url");
    // One analysis option for everyone: the custom model (see analyze/route.js).
    const tier: Tier = "custom";
    const [url, setUrl] = useState("");
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [limited, setLimited] = useState(false);

    const heading = isDark ? "#f1f1f1" : "#1e293b";
    const body = isDark ? "#94a3b8" : "#64748b";

    // Step 3 is enabled once the active source has what it needs.
    const ctaReady = tab === "url" ? url.trim().length > 0 : text.trim().length >= 50;

    function submitUrl(e: FormEvent) {
        e.preventDefault();
        if (!url.trim()) {
            setError(t.urlError);
            return;
        }
        setError("");
        router.push(`/analyze?url=${encodeURIComponent(url.trim())}&lang=${lang}&tier=${tier}`);
    }

    async function submitText(e: FormEvent) {
        e.preventDefault();
        if (busy) return;
        if (text.trim().length < 50) {
            setError(t.textError);
            return;
        }
        setError("");
        setLimited(false);
        setBusy(true);
        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
body: JSON.stringify({ text: text.trim(), lang, tier, source: "text" }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data?.id) {
                if (data?.reason === "daily_allowance") setLimited(true);
                else if (data?.code === "access_required") setError(t.accessRequired);
                else setError(String(data?.error || t.failed));
                return;
            }
            router.push(`/analyze?id=${data.id}`);
        } catch {
            setError(t.failed);
        } finally {
            setBusy(false);
        }
    }

    const panel: CSSProperties = {
        background: colors.card,
        border: `1px solid ${colors.border}`,
        borderRadius: "var(--radius)",
        padding: 24,
        boxShadow: "var(--shadow)",
    };

    const field: CSSProperties = {
        width: "100%",
        boxSizing: "border-box",
        padding: "14px 16px",
        fontSize: "1rem",
        fontFamily: "inherit",
        borderRadius: 12,
        border: `1px solid ${colors.border}`,
        background: colors.input,
        color: colors.heading,
        textAlign: isAr ? "right" : "left",
        // No outline override: the global :focus-visible ring keeps keyboard focus visible
    };

    const primary: CSSProperties = {
        width: "100%",
        border: "none",
        borderRadius: 12,
        padding: "14px 26px",
        background: colors.accent,
        color: colors.onAccent,
        fontWeight: 700,
        fontSize: "0.98rem",
        fontFamily: "inherit",
        cursor: busy ? "wait" : "pointer",
        opacity: busy ? 0.7 : 1,
    };

    const tabs: [Tab, string][] = [
        ["url", t.tabUrl],
        ["files", t.tabFiles],
        ["text", t.tabText],
    ];

    return (
        <div
            dir={isAr ? "rtl" : "ltr"}
            style={{
                background: isDark ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)" : "var(--bg)",
                color: heading,
                minHeight: "100%",
            }}
        >
            <div style={{ maxWidth: 680, margin: "0 auto", padding: "56px 24px 72px" }}>
                {/* Hero */}
                <header style={{ textAlign: "center", marginBottom: 36 }}>
                    <h1
                        style={{
                            margin: "0 0 12px",
                            fontSize: "clamp(1.9rem, 4.2vw, 2.6rem)",
                            fontWeight: 700,
                            lineHeight: 1.15,
                        }}
                    >
                        {t.title}
                    </h1>
                </header>

                {/* Step 1: analysis type */}
                {/* Step 2: policy source */}
                <section style={panel}>
                    <StepTitle n={1} colors={colors}>
                        {steps.source}
                    </StepTitle>

                    <div
                        role="tablist"
                        style={{
                            display: "flex",
                            gap: 4,
                            padding: 4,
                            borderRadius: 14,
                            background: colors.input,
                            border: `1px solid ${colors.border}`,
                            marginBottom: 20,
                        }}
                    >
                        {tabs.map(([id, label]) => {
                            const active = tab === id;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => {
                                        setTab(id);
                                        setError("");
                                    }}
                                    style={{
                                        flex: 1,
                                        padding: "10px 12px",
                                        borderRadius: 10,
                                        border: "none",
                                        cursor: "pointer",
                                        fontFamily: "inherit",
                                        fontWeight: 700,
                                        fontSize: "0.9rem",
                                        background: active ? colors.accent : "transparent",
                                        color: active ? colors.onAccent : colors.muted,
                                        transition: "background 0.15s, color 0.15s",
                                    }}
                                >
                                    {label}
                                </button>
                            );
                        })}
                    </div>

                    <p style={{ margin: "0 0 16px", fontSize: "0.88rem", lineHeight: 1.6, color: body }}>{t.tabHints[tab]}</p>

                    {tab === "url" && (
                        <form id="analyze-url-form" onSubmit={submitUrl} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            <label htmlFor="analyze-url" style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                                {t.urlLabel}
                            </label>
                            <input
                                id="analyze-url"
                                type="text"
                                inputMode="url"
                                autoComplete="url"
                                dir="ltr"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder={t.urlPlaceholder}
                                style={field}
                            />
                        </form>
                    )}

                    {tab === "files" && <ImageAnalyzer showIntro={false} tier={tier} />}

                    {tab === "text" && (
                        <form id="analyze-text-form" onSubmit={submitText} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                            <label htmlFor="analyze-text" style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                                {t.textLabel}
                            </label>
                            <textarea
                                id="analyze-text"
                                rows={9}
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder={t.textPlaceholder}
                                style={{ ...field, resize: "vertical", lineHeight: 1.6 }}
                            />
                            <span
                                style={{
                                    fontSize: "0.8rem",
                                    color: text.trim().length >= 50 ? colors.low : colors.muted,
                                    textAlign: isAr ? "left" : "right",
                                }}
                            >
                                {text.trim().length} / 50
                            </span>
                        </form>
                    )}

                    {error && (
                        <p role="alert" style={{ margin: "16px 0 0", color: colors.high, fontSize: "0.9rem" }}>
                            {error}
                        </p>
                    )}

                    {limited && (
                        <div
                            role="alert"
                            style={{
                                marginTop: 16,
                                padding: "12px 14px",
                                borderRadius: 12,
                                background: colors.accentSoft,
                                color: colors.accentText,
                            }}
                        >
                            <strong>{t.limitTitle}</strong>
                            <p style={{ margin: "6px 0 0", fontSize: "0.9rem", lineHeight: 1.6 }}>{t.limitBody}</p>
                        </div>
                    )}
                </section>

                {/* Step 3: call to action. Submits the form for the active source via its id. */}
                {tab !== "files" && (
                    <section style={{ ...panel, marginTop: 20 }}>
                        <StepTitle n={2} colors={colors}>
                            {steps.start}
                        </StepTitle>
                        <button
                            type="submit"
                            form={tab === "url" ? "analyze-url-form" : "analyze-text-form"}
                            disabled={!ctaReady || busy}
                            style={{
                                ...primary,
                                padding: "16px 26px",
                                fontSize: "1.05rem",
                                cursor: !ctaReady ? "not-allowed" : busy ? "wait" : "pointer",
                                opacity: ctaReady && !busy ? 1 : 0.5,
                                boxShadow: ctaReady ? `0 0 0 6px ${colors.accentSoft}` : "none",
                            }}
                        >
                            {busy ? t.working : t.ctaButton}
                        </button>
                        <p style={{ margin: "12px 0 0", textAlign: "center", fontSize: "0.8rem", color: body }}>
                            {ctaReady ? t.ctaTrust : tab === "url" ? t.ctaNeedUrl : t.ctaNeedText}
                        </p>
                    </section>
                )}

                <div style={{ margin: "20px 0 0", padding: "14px 16px", borderRadius: 14, background: colors.accentSoft, color: heading, fontSize: "0.88rem", lineHeight: 1.6 }}>
                    <strong style={{ display: "block", marginBottom: 6 }}>{t.aiTitle}</strong>
                    <span style={{ display: "block", marginBottom: 10 }}>{t.aiText}</span>
                    <Link href="/custom-model" style={{ color: colors.accentText, fontWeight: 700, textDecoration: "none" }}>
                        {t.aiLink}
                    </Link>
                </div>

                <p style={{ margin: "28px 0 0", textAlign: "center", fontSize: "0.9rem" }}>
                    <Link href="/privacy" style={{ color: colors.accentText, fontWeight: 700, textDecoration: "none" }}>
                        {t.privacy}
                    </Link>
                </p>
            </div>
        </div>
    );
}