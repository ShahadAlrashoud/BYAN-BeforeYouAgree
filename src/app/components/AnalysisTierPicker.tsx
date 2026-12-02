"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useTheme } from "../providers";

export type Tier = "free" | "custom" | "full";
type Lang = "en" | "ar";

const TEXT = {
    en: {
        ariaLabel: "Analysis type",
        free: "Free analysis",
        freeNote: "Reads the first 12,000 characters of the policy.",
        freeBadge: "Open to everyone",
        custom: "Custom model",
        customNote: "Our own trained model sorts each clause; OpenAI writes the summary and explanations.",
        customBadge: "Open to everyone",
        full: "Full analysis",
        fullNote: "Everything in the policy, checked clause by clause.",
        premium: "Premium",
        benefits: ["Reads the whole policy", "No 12,000-character limit"],
        getFull: "Get full analysis",
        freeCodeHint: "Get it for free with a discount code",
        codeLabel: "Discount code",
        codePlaceholder: "Enter your code",
        apply: "Apply",
        checking: "Checking...",
        wrong: "Invalid code.",
        unlockedBadge: "✓ Unlocked",
        unlockedNote: "Discount applied. Full analysis is free for you.",
    },
    ar: {
        ariaLabel: "نوع التحليل",
        free: "تحليل مجاني",
        freeNote: "يقرأ أول 12,000 حرف من السياسة.",
        freeBadge: "متاح للجميع",
        custom: "النموذج المخصص",
        customNote: "نموذجنا المدرَّب يصنّف كل بند، ويكتب OpenAI الملخص والشرح.",
        customBadge: "متاح للجميع",
        full: "التحليل الكامل",
        fullNote: "كل ما في السياسة، مع فحص كل بند.",
        premium: "مميز",
        benefits: ["يقرأ السياسة كاملة", "بدون حد 12,000 حرف"],
        getFull: "احصل على التحليل الكامل",
        freeCodeHint: "احصل عليه مجانًا برمز خصم",
        codeLabel: "رمز الخصم",
        codePlaceholder: "أدخل الرمز",
        apply: "تطبيق",
        checking: "جارٍ التطبيق...",
        wrong: "الرمز غير صحيح.",
        unlockedBadge: "✓ مفعّل",
        unlockedNote: "تم تطبيق الخصم. التحليل الكامل مجاني لك.",
    },
} as const;

type Props = {
    lang?: Lang;
    tier: Tier;
    onTierChange: (tier: Tier) => void;
};

// "full" is reported to the parent only after the code is accepted, or when the cookie already exists.
// The server still checks the cookie on every full request; this component only shows the choice.
export default function AnalysisTierPicker({ lang: langProp, tier, onTierChange }: Props) {
    const { lang: ctxLang, colors } = useTheme();
    const lang: Lang = langProp ?? ctxLang;
    const isAr = lang === "ar";
    const t = TEXT[lang] ?? TEXT.en;

    const [unlocked, setUnlocked] = useState(false);
    const [showCode, setShowCode] = useState(false);
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const codeInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetch("/api/provider-access", { cache: "no-store" })
            .then((r) => r.json())
            .then((d) => setUnlocked(Boolean(d.unlocked)))
            .catch(() => setUnlocked(false));
    }, []);

    // When the code field opens, move the cursor into it so the visitor can type straight away.
    useEffect(() => {
        if (showCode && !unlocked) codeInputRef.current?.focus();
    }, [showCode, unlocked]);

    function selectFree() {
        setShowCode(false);
        setError("");
        onTierChange("free");
    }

    // Clicking the Full card: if already unlocked, select it; otherwise open the discount field.
    function selectFull() {
        if (unlocked) {
            setShowCode(false);
            onTierChange("full");
        } else {
            setShowCode(true);
            setError("");
        }
    }

    async function unlock(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!code.trim() || saving) return;
        setSaving(true);
        setError("");
        const res = await fetch("/api/provider-access", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code: code.trim() }),
        });
        setSaving(false);
        if (!res.ok) {
            setError(t.wrong);
            return;
        }
        setUnlocked(true);
        setCode("");
        setShowCode(false);
        onTierChange("full");
    }

    const freeActive = tier === "free";
    const customActive = tier === "custom";
    const fullActive = tier === "full";

    // The custom model is open to everyone, so it needs no code.
    function selectCustom() {
        setShowCode(false);
        setError("");
        onTierChange("custom");
    }
    const pending = showCode && !unlocked;

    const freeCardStyle = (active: boolean): CSSProperties => ({
        flex: "1 1 230px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: 18,
        borderRadius: 16,
        cursor: "pointer",
        fontFamily: "inherit",
        textAlign: isAr ? "right" : "left",
        color: colors.heading,
        background: active ? colors.accentSoft : colors.card,
        border: `1.5px solid ${active ? colors.accent : colors.border}`,
        transition: "border-color 0.15s, background 0.15s",
    });

    // The Full card is a container, not a button, so the "Get full analysis" button can sit inside it
    // without nesting one button inside another.
    const fullCardStyle: CSSProperties = {
        flex: "1 1 230px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: 18,
        borderRadius: 16,
        color: colors.heading,
        background: fullActive || unlocked ? colors.accentSoft : colors.card,
        border: `1.5px ${unlocked || fullActive ? "solid" : "dashed"} ${
            fullActive || pending ? colors.accent : colors.border
        }`,
        transition: "border-color 0.15s, background 0.15s",
    };

    // Plain button reset so the selectable area of the Full card looks like part of the card.
    const resetButton: CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: 0,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        fontFamily: "inherit",
        color: "inherit",
        textAlign: isAr ? "right" : "left",
    };

    const badgeStyle = (fg: string, bg: string): CSSProperties => ({
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: "0.75rem",
        fontWeight: 700,
        color: fg,
        background: bg,
        whiteSpace: "nowrap",
    });

    const headRow: CSSProperties = {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
    };

    const titleGroup: CSSProperties = {
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexWrap: "wrap",
    };

    const dot = (active: boolean) => (
        <span
            aria-hidden="true"
            style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                flexShrink: 0,
                border: `2px solid ${active ? colors.accent : colors.border}`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {active && (
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: colors.accent }} />
            )}
        </span>
    );

    return (
        <div role="radiogroup" aria-label={t.ariaLabel} dir={isAr ? "rtl" : "ltr"}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {/* Free card */}
                <button
                    type="button"
                    role="radio"
                    aria-checked={freeActive}
                    onClick={selectFree}
                    style={freeCardStyle(freeActive)}
                >
                    <span style={headRow}>
                        <span style={{ fontWeight: 700, fontSize: "1rem" }}>{t.free}</span>
                        {dot(freeActive)}
                    </span>
                    <span style={{ fontSize: "0.85rem", color: colors.muted, lineHeight: 1.6 }}>
                        {t.freeNote}
                    </span>
                    <span
                        style={{
                            ...badgeStyle(colors.low, "rgba(33,134,83,0.12)"),
                            alignSelf: "flex-start",
                            marginTop: "auto",
                        }}
                    >
                        {t.freeBadge}
                    </span>
                </button>

                {/* Custom model card */}
                <button
                    type="button"
                    role="radio"
                    aria-checked={customActive}
                    onClick={selectCustom}
                    style={freeCardStyle(customActive)}
                >
                    <span style={headRow}>
                        <span style={{ fontWeight: 700, fontSize: "1rem" }}>{t.custom}</span>
                        {dot(customActive)}
                    </span>
                    <span style={{ fontSize: "0.85rem", color: colors.muted, lineHeight: 1.6 }}>
                        {t.customNote}
                    </span>
                    <span
                        style={{
                            ...badgeStyle(colors.low, "rgba(33,134,83,0.12)"),
                            alignSelf: "flex-start",
                            marginTop: "auto",
                        }}
                    >
                        {t.customBadge}
                    </span>
                </button>

                {/* Full card */}
                <div style={fullCardStyle}>
                    <button
                        type="button"
                        role="radio"
                        aria-checked={fullActive}
                        onClick={selectFull}
                        style={resetButton}
                    >
                        <span style={headRow}>
                            <span style={titleGroup}>
                                <span style={{ fontWeight: 700, fontSize: "1rem" }}>{t.full}</span>
                                {!unlocked && (
                                    <span style={badgeStyle(colors.accentText, colors.accentSoft)}>{t.premium}</span>
                                )}
                                {unlocked && (
                                    <span style={badgeStyle(colors.low, "rgba(33,134,83,0.12)")}>{t.unlockedBadge}</span>
                                )}
                            </span>
                            {dot(fullActive)}
                        </span>
                        <span style={{ fontSize: "0.85rem", color: colors.muted, lineHeight: 1.6 }}>
                            {t.fullNote}
                        </span>
                        <span style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: "0.85rem" }}>
                            {t.benefits.map((b) => (
                                <span key={b} style={{ color: colors.heading }}>
                                    <span style={{ color: colors.low, fontWeight: 700 }}>✓ </span>
                                    {b}
                                </span>
                            ))}
                        </span>
                    </button>

                    {!unlocked && (
                        <>
                            <button
                                type="button"
                                onClick={selectFull}
                                style={{
                                    padding: "12px 18px",
                                    borderRadius: 12,
                                    border: "none",
                                    background: colors.accent,
                                    color: colors.onAccent,
                                    fontWeight: 700,
                                    fontFamily: "inherit",
                                    fontSize: "0.95rem",
                                    cursor: "pointer",
                                }}
                            >
                                {t.getFull}
                            </button>
                            <span style={{ fontSize: "0.8rem", color: colors.muted, textAlign: "center" }}>
                                {t.freeCodeHint}
                            </span>
                        </>
                    )}
                </div>
            </div>

            {pending && (
                <form
                    onSubmit={unlock}
                    style={{
                        marginTop: 14,
                        padding: 16,
                        borderRadius: 14,
                        background: colors.input,
                        border: `1px solid ${colors.border}`,
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,
                    }}
                >
                    <label htmlFor="access-code" style={{ fontWeight: 600, fontSize: "0.9rem", color: colors.heading }}>
                        {t.codeLabel}
                    </label>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <input
                            ref={codeInputRef}
                            id="access-code"
                            type="password"
                            dir="ltr"
                            autoComplete="off"
                            value={code}
                            onChange={(e) => {
                                setCode(e.target.value);
                                setError("");
                            }}
                            placeholder={t.codePlaceholder}
                            style={{
                                flex: "1 1 200px",
                                padding: "12px 14px",
                                borderRadius: 10,
                                border: `1px solid ${colors.border}`,
                                background: colors.card,
                                color: colors.heading,
                                fontSize: "1rem",
                                fontFamily: "inherit",
                                outline: "none",
                            }}
                        />
                        <button
                            type="submit"
                            disabled={saving || !code.trim()}
                            style={{
                                padding: "12px 22px",
                                borderRadius: 10,
                                border: "none",
                                background: colors.accent,
                                color: colors.onAccent,
                                fontWeight: 700,
                                fontFamily: "inherit",
                                cursor: saving ? "wait" : "pointer",
                                opacity: saving || !code.trim() ? 0.6 : 1,
                            }}
                        >
                            {saving ? t.checking : t.apply}
                        </button>
                    </div>
                    {error && (
                        <p role="alert" style={{ margin: 0, color: colors.high, fontSize: "0.85rem" }}>
                            {error}
                        </p>
                    )}
                </form>
            )}

            {unlocked && (
                <p style={{ margin: "12px 0 0", fontSize: "0.85rem", color: colors.low }}>
                    {t.unlockedNote}
                </p>
            )}
        </div>
    );
}