"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "../providers";
import TutorialModal from "./TutorialModal";
import LocalizedLink from "./LocalizedLink";

const labels = {
    en: {
        help: "Help",
        title: "Help: how to use BYAN",
        menuLabel: "Help options",
        tour: "Take the tour",
        tourHint: "A short walkthrough of BYAN",
        faq: "FAQ",
        faqHint: "Answers to common questions",
        contact: "Contact us",
        contactHint: "Send us a message",
    },
    ar: {
        help: "مساعدة",
        title: "مساعدة: كيفية استخدام بيان",
        menuLabel: "خيارات المساعدة",
        tour: "جولة تعريفية",
        tourHint: "شرح سريع لاستخدام بيان",
        faq: "الأسئلة الشائعة",
        faqHint: "إجابات عن أكثر الأسئلة شيوعًا",
        contact: "تواصل معنا",
        contactHint: "أرسل لنا رسالة",
    },
};

// Fixed "?" button in the bottom-right corner of every page.
// - On the results page it opens that page's "How to read this page" panel.
// - Everywhere else it opens a small card with: the tour, the FAQ, and the contact page.
//   The tour also opens automatically once for first-time visitors.
export default function HelpButton() {
    const { theme, lang, colors } = useTheme();
    const pathname = usePathname();
    const currentLang: "en" | "ar" = lang === "ar" ? "ar" : "en";
    const t = labels[currentLang];
    const isDark = theme === "dark";
    const isAr = currentLang === "ar";

    const [tutorialOpen, setTutorialOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);
    const onResults = pathname === "/results" || pathname?.startsWith("/results/");

    /* Auto-open the tutorial once for first-time visitors */
    useEffect(() => {
        try {
            if (!localStorage.getItem("byan-tutorial-seen")) {
                setTutorialOpen(true);
            }
        } catch {}
    }, []);

    /* Close the options card on Escape or on a click outside it */
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        const onDown = (e: MouseEvent) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMenuOpen(false);
        };
        window.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onDown);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("mousedown", onDown);
        };
    }, [menuOpen]);

    const closeTutorial = () => {
        setTutorialOpen(false);
        try {
            localStorage.setItem("byan-tutorial-seen", "1");
        } catch {}
    };

    const handleClick = () => {
        if (onResults) {
            window.dispatchEvent(new CustomEvent("byan:toggle-results-help"));
        } else {
            setMenuOpen((open) => !open);
        }
    };

    // On the compare page the tour is the compare page's own tour (CompareClient listens for this event)
    const onCompare = pathname === "/compare" || pathname?.startsWith("/compare/");

    const openTour = () => {
        setMenuOpen(false);
        if (onCompare) {
            window.dispatchEvent(new CustomEvent("byan:start-compare-tour"));
        } else {
            setTutorialOpen(true);
        }
    };

    const hintColor = isDark ? "#94a3b8" : "#64748b";
    const itemStyle = {
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        padding: "10px 12px",
        borderRadius: 10,
        border: "none",
        background: "transparent",
        color: isDark ? "#f1f5f9" : "#1e293b",
        textDecoration: "none",
        textAlign: isAr ? "right" : "left",
        cursor: "pointer",
        fontFamily: "inherit",
    } as const;

    return (
        <div ref={wrapRef}>
            {menuOpen && !onResults && (
                <div
                    role="dialog"
                    aria-label={t.menuLabel}
                    dir={isAr ? "rtl" : "ltr"}
                    style={{
                        position: "fixed",
                        right: 20,
                        bottom: 72,
                        zIndex: 41,
                        width: 260,
                        padding: 8,
                        borderRadius: 14,
                        background: isDark ? "#0f172a" : "#ffffff",
                        border: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`,
                        boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
                    }}
                >
                    <button type="button" onClick={openTour} style={itemStyle}>
                        <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{t.tour}</span>
                        <span style={{ fontSize: "0.8rem", color: hintColor }}>{t.tourHint}</span>
                    </button>
                    <LocalizedLink href="/faq" onClick={() => setMenuOpen(false)} style={itemStyle}>
                        <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{t.faq}</span>
                        <span style={{ fontSize: "0.8rem", color: hintColor }}>{t.faqHint}</span>
                    </LocalizedLink>
                    <LocalizedLink href="/contact" onClick={() => setMenuOpen(false)} style={itemStyle}>
                        <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{t.contact}</span>
                        <span style={{ fontSize: "0.8rem", color: hintColor }}>{t.contactHint}</span>
                    </LocalizedLink>
                </div>
            )}

            <button
                type="button"
                className="byan-help-fab"
                onClick={handleClick}
                aria-label={t.help}
                title={t.title}
                aria-haspopup={onResults ? undefined : "dialog"}
                aria-expanded={onResults ? undefined : menuOpen}
                aria-controls={onResults ? "byan-help-panel" : undefined}
                style={{
                    background: colors.accent,
                    color: colors.onAccent,
                }}
            >
                <span aria-hidden="true">?</span>
            </button>

            <TutorialModal open={tutorialOpen} onClose={closeTutorial} />
        </div>
    );
}
