"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useTheme } from "../providers";

export type Tier = "free" | "custom" | "full";
type Lang = "en" | "ar";

const TEXT = {
    en: {
        ariaLabel: "Choose an analysis type",
        free: "Free analysis",
        freeNote: "Reads the first 12,000 characters of the policy.",
        freeBadge: "Open to everyone",
        custom: "Custom model",
        customNote: "Our own trained model sorts each clause; OpenAI writes the summary and explanations.",
        customBadge: "Open to everyone",
        customLink: "How the custom model works",
        full: "Full analysis",
        fullNote: "Everything in the policy, checked clause by clause.",
        premium: "Premium",
        benefits: ["Reads the whole policy", "No 12,000-character limit"],
        codeHint: "Have a discount code? Select this option to enter it.",
        codeLabel: "Discount code",
        codePlaceholder: "Enter your code",
        apply: "Apply",
        checking: "Checking...",
        wrong: "Invalid code.",
        unlockedBadge: "✓ Unlocked",
        unlockedNote: "Discount applied. Full analysis is free for you.",
    },
    ar: {
        ariaLabel: "اختر نوع التحليل",
        free: "تحليل مجاني",
        freeNote: "يقرأ أول 12,000 حرف من السياسة.",
        freeBadge: "متاح للجميع",
        custom: "النموذج المخصص",
        customNote: "نموذجنا المدرَّب يصنّف كل بند، ويكتب OpenAI الملخص والشرح.",
        customBadge: "متاح للجميع",
        customLink: "كيف يعمل النموذج المخصص",
        full: "التحليل الكامل",
        fullNote: "كل ما في السياسة، مع فحص كل بند.",
        premium: "مميز",
        benefits: ["يقرأ السياسة كاملة", "بدون حد 12,000 حرف"],
        codeHint: "لديك رمز خصم؟ اختر هذا الخيار لإدخاله.",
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

// Each option is one row in a single list. The user picks a row; nothing else looks like an action.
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

    function selectCustom() {
        setShowCode(false);
        setError("");
        onTierChange("custom");
    }

    // Choosing the full row: if already unlocked, select it; otherwise open the discount field.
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
    const pending = showCode && !unlocked;

    // Makes a row behave like a radio button: click, or Enter/Space on the row itself.
    // Keys typed inside the discount field are ignored, so they still reach the input.
    function pick(action: () => void) {
        return {
            onClick: action,
            onKeyDown: (e: { target: EventTarget; currentTarget: EventTarget; key: string; preventDefault: () => void }) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    action();
                }
            },
        };
    }

    const rowStyle = (active: boolean): CSSProperties => ({
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        width: "100%",
        padding: 16,
        borderRadius: 14,
        cursor: "pointer",
        fontFamily: "inherit",
        textAlign: isAr ? "right" : "left",
        color: colors.heading,
        background: active ? colors.accentSoft : colors.card,
        border: `1.5px solid ${active ? colors.accent : colors.border}`,
        transition: "border-color 0.15s, background 0.15s",
    });

    const bodyStyle: CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: 6,
        flex: 1,
        minWidth: 0,
    };

    const titleRow: CSSProperties = {
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexWrap: "wrap",
    };

    const titleStyle: CSSProperties = { fontWeight: 700, fontSize: "1rem" };

    const noteStyle: CSSProperties = { fontSize: "0.85rem", color: colors.muted, lineHeight: 1.6 };

    const badgeStyle = (fg: string, bg: string): CSSProperties => ({
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: "0.75rem",
        fontWeight: 700,
        color: fg,
        background: bg,
        whiteSpace: "nowrap",
    });

    const linkStyle: CSSProperties = {
        alignSelf: "flex-start",
        fontSize: "0.85rem",
        fontWeight: 700,
        color: colors.accentText,
        textDecoration: "underline",
    };

    const dot = (active: boolean) => (
        <span
            aria-hidden="true"
            style={{
                width: 18,
                height: 18,
                marginTop: 2,
                borderRadius: "50%",
                flexShrink: 0,
                border: `2px solid ${active ? colors.accent : colors.border}`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {active && <span style={{ width: 8, height: 8, borderRadius: "50%", background: colors.accent }} />}
        </span>
    );

    const okBadge = badgeStyle(colors.low, "rgba(33,134,83,0.12)");

    return (
        <div
            role="radiogroup"
            aria-label={t.ariaLabel}
            dir={isAr ? "rtl" : "ltr"}
            style={{ display: "flex", flexDirection: "column", gap: 10 }}
        >
            {/* Free */}
            <div
                role="radio"
                aria-checked={freeActive}
                tabIndex={0}
                style={rowStyle(freeActive)}
                {...pick(selectFree)}
            >
                {dot(freeActive)}
                <span style={bodyStyle}>
                    <span style={titleRow}>
                        <span style={titleStyle}>{t.free}</span>
                        <span style={okBadge}>{t.freeBadge}</span>
                    </span>
                    <span style={noteStyle}>{t.freeNote}</span>
                </span>
            </div>

            {/* Custom model */}
            <div
                role="radio"
                aria-checked={customActive}
                tabIndex={0}
                style={rowStyle(customActive)}
                {...pick(selectCustom)}
            >
                {dot(customActive)}
                <span style={bodyStyle}>
                    <span style={titleRow}>
                        <span style={titleStyle}>{t.custom}</span>
                        <span style={okBadge}>{t.customBadge}</span>
                    </span>
                    <span style={noteStyle}>{t.customNote}</span>
                    <Link
                        href="/custom-model"
                        onClick={(e) => e.stopPropagation()}
                        style={linkStyle}
                    >
                        {t.customLink}
                    </Link>
                </span>
            </div>

            {/* Full */}
            <div
                role="radio"
                aria-checked={fullActive}
                tabIndex={0}
                style={rowStyle(fullActive || pending)}
                {...pick(selectFull)}
            >
                {dot(fullActive)}
                <span style={bodyStyle}>
                    <span style={titleRow}>
                        <span style={titleStyle}>{t.full}</span>
                        {!unlocked && (
                            <span style={badgeStyle(colors.accentText, colors.accentSoft)}>{t.premium}</span>
                        )}
                        {unlocked && <span style={okBadge}>{t.unlockedBadge}</span>}
                    </span>
                    <span style={noteStyle}>{t.fullNote}</span>
                    <span style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: "0.85rem" }}>
                        {t.benefits.map((b) => (
                            <span key={b} style={{ color: colors.heading }}>
                                <span style={{ color: colors.low, fontWeight: 700 }}>✓ </span>
                                {b}
                            </span>
                        ))}
                    </span>

                    {!unlocked && !pending && (
                        <span style={{ fontSize: "0.8rem", color: colors.muted }}>{t.codeHint}</span>
                    )}

                    {pending && (
                        <form
                            onSubmit={unlock}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                marginTop: 6,
                                padding: 14,
                                borderRadius: 12,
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

                    {unlocked && <span style={{ fontSize: "0.85rem", color: colors.low }}>{t.unlockedNote}</span>}
                </span>
            </div>
        </div>
    );
}
