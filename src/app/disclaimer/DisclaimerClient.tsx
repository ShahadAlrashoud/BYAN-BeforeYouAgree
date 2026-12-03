"use client";

import type { CSSProperties } from "react";
import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";

// TODO: update whenever you change this page
const LAST_UPDATED = { en: "October 24, 2026", ar: "أكتوبر 24, 2026" };

const content = {
    en: {
        eyebrow: "Legal",
        title: "Disclaimer",
        updated: "Last updated:",
        intro: "Please read this disclaimer carefully before using BYAN. By using the service, you acknowledge and accept the points below.",
        sections: [
            {
                title: "Not legal advice",
                text: "BYAN provides automated analysis of publicly available Terms of Service and Privacy Policies for general informational purposes only. Nothing on this website, including summaries, Risk Scores, or clause descriptions, constitutes legal advice, and using BYAN does not create a lawyer–client relationship."
            },
            {
                title: "Automated analysis",
                text: "Results are generated automatically using natural language processing and AI models. They may be incomplete, inaccurate, or miss important context. Risk Scores are indicative estimates, not a definitive assessment of any company's practices."
            },
            {
                title: "Always review the original documents",
                text: "Summaries are not a replacement for the full legal text. Before making any important decision, read the original Terms of Service and Privacy Policy on the website concerned, and consult a qualified legal professional where appropriate."
            },
            {
                title: "Policies change",
                text: "Websites can update their policies at any time. An analysis reflects the document BYAN retrieved at the time it was run and may not reflect the current version."
            },
            {
                title: "Reference to the PDPL",
                text: "BYAN's analysis references principles of Saudi Arabia's Personal Data Protection Law (PDPL). This does not certify, confirm, or deny any organization's legal compliance with the PDPL or any other law.",
                link: {
                    url: "https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf",
                    label: "Read the PDPL (English, PDF) on the SDAIA website"
                }
            },
            {
                title: "Third-party websites",
                text: "BYAN is not affiliated with, endorsed by, or sponsored by any website it analyzes. All trademarks and policy contents belong to their respective owners. We are not responsible for the content or practices of third-party websites."
            },
            {
                title: "Limitation of liability",
                text: "BYAN is provided \"as is\" without warranties of any kind. To the fullest extent permitted by law, BYAN and its creators are not liable for any decision made, or action taken, in reliance on the information provided by the service."
            }
        ],
        questions: "Questions about this disclaimer?",
        contact: "Contact us",
        backLink: "← Back to Homepage"
    },
    ar: {
        eyebrow: "قانوني",
        title: "إخلاء المسؤولية",
        updated: "آخر تحديث:",
        intro: "يرجى قراءة إخلاء المسؤولية هذا بعناية قبل استخدام بيان. باستخدامك للخدمة، فإنك تقرّ وتوافق على النقاط التالية.",
        sections: [
            {
                title: "ليس استشارة قانونية",
                text: "يقدّم بيان تحليلًا آليًا لشروط الخدمة وسياسات الخصوصية المتاحة للعامة لأغراض معلوماتية عامة فقط. لا يُعد أي محتوى في هذا الموقع، بما في ذلك الملخصات ودرجات المخاطر وأوصاف البنود، استشارة قانونية، ولا ينشئ استخدام بيان علاقة بين محامٍ وموكّل."
            },
            {
                title: "تحليل آلي",
                text: "تُنتَج النتائج تلقائيًا باستخدام معالجة اللغة الطبيعية ونماذج الذكاء الاصطناعي، وقد تكون غير مكتملة أو غير دقيقة أو تفتقد سياقًا مهمًا. درجات المخاطر تقديرات استرشادية وليست تقييمًا نهائيًا لممارسات أي جهة."
            },
            {
                title: "راجع المستندات الأصلية دائمًا",
                text: "الملخصات لا تغني عن النص القانوني الكامل. قبل اتخاذ أي قرار مهم، اقرأ شروط الخدمة وسياسة الخصوصية الأصلية في الموقع المعني، واستشر مختصًا قانونيًا عند الحاجة."
            },
            {
                title: "السياسات تتغير",
                text: "يمكن للمواقع تحديث سياساتها في أي وقت. يعكس التحليل المستند الذي استرجعه بيان وقت إجرائه، وقد لا يعكس النسخة الحالية."
            },
            {
                title: "الإشارة إلى نظام حماية البيانات الشخصية",
                text: "يستند تحليل بيان إلى مبادئ نظام حماية البيانات الشخصية السعودي (PDPL)، ولا يُعد ذلك شهادة أو تأكيدًا أو نفيًا لامتثال أي جهة لهذا النظام أو لأي نظام آخر.",
                link: {
                    url: "https://sdaia.gov.sa/ar/SDAIA/about/Documents/PersonalData.pdf",
                    label: "اطلع على النظام (PDF) في موقع سدايا"
                }
            },
            {
                title: "مواقع الأطراف الثالثة",
                text: "بيان غير تابع لأي موقع يحلله ولا معتمد أو مموّل منه. جميع العلامات التجارية ومحتويات السياسات مملوكة لأصحابها. لا نتحمل مسؤولية محتوى مواقع الأطراف الثالثة أو ممارساتها."
            },
            {
                title: "حدود المسؤولية",
                text: "يُقدَّم بيان \"كما هو\" دون أي ضمانات. وإلى أقصى حد يسمح به النظام، لا يتحمل بيان ولا القائمون عليه أي مسؤولية عن أي قرار يُتخذ أو إجراء يُتخذ بناءً على المعلومات التي تقدمها الخدمة."
            }
        ],
        questions: "لديك أسئلة حول إخلاء المسؤولية؟",
        contact: "تواصل معنا",
        backLink: "→ العودة إلى الصفحة الرئيسية"
    }
};

const css = `
.disc-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: var(--page-bg);
  color: var(--heading);
  font-family: var(--font);
}
.disc-page[dir="rtl"] { font-family: var(--font-ar); }

/* Soft accent glow behind the header, as on the FAQ page */
.disc-page::before {
  content: "";
  position: absolute;
  top: -180px;
  inset-inline-start: 50%;
  translate: -50% 0;
  width: 720px;
  height: 480px;
  background: radial-gradient(closest-side, var(--accent-glow), transparent 70%);
  pointer-events: none;
  z-index: 0;
}

.disc-wrap {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin: 0 auto;
  padding: 80px 24px 96px;
  text-align: start;
}

.disc-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.disc-page[dir="rtl"] .disc-eyebrow { letter-spacing: 0; text-transform: none; font-size: 0.85rem; }
.disc-eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.disc-title {
  margin: 0 0 10px;
  font-size: clamp(2.1rem, 5vw, 2.8rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.disc-updated {
  margin: 0 0 24px;
  color: var(--body);
  font-size: 0.85rem;
}

.disc-intro {
  margin: 0 0 40px;
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--cta-bg);
  border: 1px solid var(--accent-border);
  color: var(--heading);
  font-size: 1.02rem;
  line-height: 1.8;
}

.disc-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.disc-card {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 22px 24px;
  border-radius: 16px;
  background: var(--card);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
}
.disc-card--highlight {
  border-color: var(--accent-border);
  background: var(--cta-bg);
}

.disc-num {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  font-size: 0.85rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.disc-body { min-width: 0; }

.disc-card-title {
  margin: 2px 0 8px;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.4;
}

.disc-card-text {
  margin: 0;
  color: var(--body);
  font-size: 0.98rem;
  line-height: 1.8;
}

.disc-link {
  display: inline-flex;
  align-items: center;
  margin-top: 14px;
  padding: 9px 16px;
  border-radius: 10px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  font-size: 0.92rem;
  font-weight: 700;
  text-decoration: none;
}
.disc-link:hover { text-decoration: underline; text-underline-offset: 4px; }

.disc-cta {
  position: relative;
  overflow: hidden;
  margin-top: 56px;
  padding: 28px;
  border-radius: 20px;
  background: var(--cta-bg);
  border: 1px solid var(--accent-border);
  box-shadow: var(--shadow-md);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.disc-cta-text { margin: 0; color: var(--heading); font-weight: 600; }

.disc-cta-btn {
  display: inline-flex;
  align-items: center;
  padding: 12px 26px;
  border-radius: 12px;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 8px 20px -8px var(--accent);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}
.disc-cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px -8px var(--accent);
  filter: brightness(1.06);
}

.disc-back {
  display: inline-flex;
  align-items: center;
  margin-top: 40px;
  color: var(--accent-text);
  font-weight: 600;
  text-decoration: none;
}
.disc-back:hover { text-decoration: underline; text-underline-offset: 4px; }

.disc-page a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@media (max-width: 560px) {
  .disc-wrap { padding: 56px 20px 72px; }
  .disc-card { padding: 18px; gap: 14px; }
  .disc-cta { flex-direction: column; align-items: stretch; padding: 22px; }
  .disc-cta-btn { justify-content: center; }
}
`;

export default function DisclaimerPage() {
    const { theme, lang, colors: themeColors } = useTheme();
    const isDark = theme === "dark";
    const isAr = lang === "ar";
    const t = content[lang];

    const vars = {
        "--page-bg": isDark
            ? "linear-gradient(180deg, #0a0e1a 0%, #0f1629 60%, #111827 100%)"
            : "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
        "--heading": isDark ? "#f1f5f9" : "#0f172a",
        "--body": isDark ? "#a1acc0" : "#5b6679",
        "--line": isDark ? "#1f2a3d" : "#e2e8f0",
        "--card": isDark ? "rgba(17, 24, 39, 0.6)" : "#ffffff",
        "--shadow-sm": isDark
            ? "0 1px 2px rgba(0, 0, 0, 0.4)"
            : "0 1px 2px rgba(15, 23, 42, 0.04)",
        "--shadow-md": isDark
            ? "0 12px 32px -12px rgba(0, 0, 0, 0.6)"
            : "0 12px 32px -12px rgba(15, 23, 42, 0.12)",
        "--font": "'Segoe UI', system-ui, Arial, sans-serif",
        "--font-ar": "'Noto Sans Arabic', Tahoma, 'Segoe UI', sans-serif",
        "--accent": themeColors.accent,
        "--accent-text": themeColors.accentText,
        "--accent-soft": themeColors.accentSoft,
        "--accent-border": `color-mix(in srgb, ${themeColors.accent} ${isDark ? 40 : 28}%, transparent)`,
        "--accent-glow": `color-mix(in srgb, ${themeColors.accent} ${isDark ? 22 : 14}%, transparent)`,
        "--cta-bg": `linear-gradient(135deg, ${themeColors.accentSoft} 0%, color-mix(in srgb, ${themeColors.accent} ${isDark ? 14 : 8}%, transparent) 100%)`,
        "--on-accent": themeColors.onAccent,
    } as CSSProperties;

    const num = (n: number) => (isAr ? n.toLocaleString("ar-SA") : String(n).padStart(2, "0"));

    return (
        <main dir={isAr ? "rtl" : "ltr"} lang={lang} className="disc-page" style={vars}>
            <style>{css}</style>

            <div className="disc-wrap">
                <span className="disc-eyebrow">{t.eyebrow}</span>
                <h1 className="disc-title">{t.title}</h1>
                <p className="disc-updated">
                    {t.updated} {LAST_UPDATED[lang]}
                </p>
                <p className="disc-intro">{t.intro}</p>

                <div className="disc-list">
                    {t.sections.map((s, i) => (
                        <section key={s.title} className={s.link ? "disc-card disc-card--highlight" : "disc-card"}>
                            <span className="disc-num" aria-hidden="true">
                                {num(i + 1)}
                            </span>
                            <div className="disc-body">
                                <h2 className="disc-card-title">{s.title}</h2>
                                <p className="disc-card-text">{s.text}</p>
                                {s.link && (
                                    <a
                                        className="disc-link"
                                        href={s.link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {s.link.label} ↗
                                    </a>
                                )}
                            </div>
                        </section>
                    ))}
                </div>

                <section className="disc-cta">
                    <p className="disc-cta-text">{t.questions}</p>
                    <Link href="/contact" className="disc-cta-btn">
                        {t.contact}
                    </Link>
                </section>

                <Link href="/" className="disc-back">
                    <span>{t.backLink}</span>
                </Link>
            </div>
        </main>
    );
}
