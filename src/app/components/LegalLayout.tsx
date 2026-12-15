"use client";

import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";

// A single line: plain text, or a bold label followed by text
export type LegalItem = string | { label: string; text: string };

// A block inside a section: a paragraph, a labelled paragraph, or a bulleted list
export type LegalBlock = LegalItem | { list: LegalItem[] };

export type LegalContent = {
    title: string;
    updated: string;
    intro: string;
    sections: { title: string; body: LegalBlock[]; link?: { url: string; label: string } }[];
    backLink: string;
};

export default function LegalLayout({ content, background = false }: { content: Record<"en" | "ar", LegalContent>; background?: boolean }) {
    const { theme, lang, colors: themeColors } = useTheme();
    // Site accent for text and links: navy in light mode, indigo-light in dark mode
    const ACCENT = themeColors.accentText;
    const isDark = theme === "dark";
    const isAr = lang === "ar";
    const t = content[lang];
    const align = isAr ? "right" : "left";

    const colors = {
        // Legal text keeps a document feel: the shared warm neutral in light mode
        bg: background ? "transparent" : isDark ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)" : "var(--surface-warm)",
        heading: isDark ? "#f1f1f1" : "#1e293b",
        body: isDark ? "#94a3b8" : "#64748b",
        line: isDark ? "#1e293b" : "var(--border)"
    };

    // Turns [text](url) into a link; any other text is shown as it is
    const renderText = (text: string) =>
        text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
            const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            return match ? (
                <a key={i} href={match[2]} style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
                    {match[1]}
                </a>
            ) : (
                <span key={i}>{part}</span>
            );
        });

    const renderItem = (item: LegalItem) =>
        typeof item === "string" ? (
            renderText(item)
        ) : (
            <>
                <strong style={{ color: colors.heading, fontWeight: 700 }}>{item.label}</strong> {renderText(item.text)}
            </>
        );

    const renderBlock = (block: LegalBlock, j: number) => {
        if (typeof block === "string" || "label" in block) {
            return (
                <p key={j} style={{ margin: "0 0 10px", color: colors.body, lineHeight: 1.8 }}>
                    {renderItem(block)}
                </p>
            );
        }
        return (
            <ul
                key={j}
                style={{
                    margin: "0 0 12px",
                    paddingInlineStart: 22,
                    color: colors.body,
                    lineHeight: 1.8,
                    listStyleType: "disc"
                }}
            >
                {block.list.map((item, k) => (
                    <li key={k} style={{ margin: "0 0 6px" }}>
                        {renderItem(item)}
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <main
            dir={isAr ? "rtl" : "ltr"}
            style={{ minHeight: "100vh", background: colors.bg, fontFamily: "Segoe UI, Arial, sans-serif" }}
        >
            <div style={{ maxWidth: 760, margin: "0 auto", padding: "72px 24px" }}>
                <h1
                    style={{
                        margin: "0 0 8px",
                        color: colors.heading,
                        fontSize: "clamp(2rem, 5vw, 2.6rem)",
                        fontWeight: 700,
                        textAlign: align
                    }}
                >
                    {t.title}
                </h1>
                <p style={{ margin: "0 0 28px", color: ACCENT, fontSize: "0.9rem", fontWeight: 600, textAlign: align }}>
                    {t.updated}
                </p>
                <p style={{ margin: "0 0 40px", color: colors.body, lineHeight: 1.8, textAlign: align }}>{t.intro}</p>

                {t.sections.map((s, i) => (
                    <section
                        key={i}
                        style={{ borderTop: `1px solid ${colors.line}`, padding: "28px 0", textAlign: align }}
                    >
                        <h2 style={{ margin: "0 0 12px", color: colors.heading, fontSize: "1.2rem", fontWeight: 700 }}>
                            {isAr ? (i + 1).toLocaleString("ar-SA") : i + 1}. {s.title}
                        </h2>
                        {s.body.map((block, j) => renderBlock(block, j))}
                        {s.link && (
                            <a
                                href={s.link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "inline-block",
                                    marginTop: 6,
                                    color: ACCENT,
                                    fontWeight: 600,
                                    textDecoration: "none"
                                }}
                            >
                                {s.link.label} ↗
                            </a>
                        )}
                    </section>
                ))}

                <Link
                    href="/"
                    style={{
                        display: "inline-block",
                        marginTop: 24,
                        color: ACCENT,
                        fontWeight: 600,
                        textDecoration: "none"
                    }}
                >
                    {t.backLink}
                </Link>
            </div>
        </main>
    );
}