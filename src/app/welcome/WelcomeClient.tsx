"use client";

// Welcome homepage (NEW_HOME). The demo is fixed text: no request, no model call, nothing saved.
import type { CSSProperties } from "react";
import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";
import TermsBackground from "../components/TermsBackground";
import { welcomeStrings } from "./strings";

const DEMO_SCORE = 45; // Moderate band (30–59)

// Labels only used by the small sample card beside the hero.
// [AR review pending] every Arabic string in this file must be approved by a native speaker.
const miniText = {
  en: { title: "Sample report", label: "Sample", score: "Risk score" },
  ar: { title: "تقرير نموذجي", label: "نموذج", score: "درجة المخاطر" }, // [AR review pending]
} as const;

const css = `
.wl-root {
  background: var(--wl-bg);
  color: var(--wl-heading);
  line-height: 1.6;
}
.wl-root[dir="rtl"] { line-height: 1.8; }

.wl-root a:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--wl-accent-soft);
  border-radius: 8px;
}

/* Hero */
.wl-hero { position: relative; overflow: hidden; width: 100%; }
.wl-bg { position: absolute; inset: 0; pointer-events: none; }
.wl-hero-inner {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin-inline: auto;
  padding: 72px 24px 48px;
  text-align: center;
}
/* Two columns on wide screens: text on one side, the sample card on the other */
.wl-hero-grid {
  max-width: 1080px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 36px;
  align-items: center;
  padding: 64px 24px 56px;
  box-sizing: border-box;
}
.wl-hero-text { text-align: center; }
.wl-title {
  font-size: clamp(2rem, 4.5vw, 3rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
  margin: 0 0 16px;
  text-wrap: balance;
}
.wl-intro {
  max-width: 520px;
  margin: 0 auto 28px;
  color: var(--wl-body);
  font-size: 1.05rem;
  line-height: 1.7;
}
.wl-cta {
  display: inline-block;
  border-radius: 12px;
  padding: 13px 30px;
  background: var(--wl-accent);
  color: var(--wl-on-accent);
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  box-shadow: 0 0 0 6px var(--wl-accent-soft);
  transition: transform 0.15s ease, filter 0.15s ease;
}
.wl-cta:hover { transform: translateY(-1px); filter: brightness(1.05); }
.wl-allowance {
  max-width: 520px;
  margin: 22px auto 0;
  color: var(--wl-body);
  font-size: 0.92rem;
  line-height: 1.7;
}

/* Small sample card (right side of the hero) */
.wl-mini {
  background: var(--wl-card);
  border: 1px dashed var(--wl-border);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  text-align: start;
}
.wl-mini-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}
.wl-mini-title { margin: 0; font-size: 1rem; font-weight: 800; color: var(--wl-heading); }
.wl-mini-badge {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: var(--wl-accent-soft);
  color: var(--wl-accent-text);
  border: 1px solid var(--wl-accent);
  white-space: nowrap;
}
.wl-mini-gauge { text-align: center; margin: 8px 0 12px; }
.wl-mini-level { font-size: 0.85rem; font-weight: 700; color: var(--wl-heading); }
.wl-mini-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.wl-mini-item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--wl-border);
  border-inline-start: 4px solid var(--wl-medium);
  background: var(--wl-soft);
}
.wl-mini-cat { font-size: 0.88rem; font-weight: 700; color: var(--wl-heading); }
.wl-mini-pill {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--wl-medium);
  white-space: nowrap;
}
.wl-gauge-arc { transition: stroke-dashoffset 1.1s cubic-bezier(0.4, 0, 0.2, 1); }

/* Content column */
.wl-content {
  max-width: 760px;
  margin-inline: auto;
  padding: 8px 24px 72px;
  display: flex;
  flex-direction: column;
  gap: 44px;
}
.wl-section-title {
  margin: 0 0 14px;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--wl-heading);
}

/* Demo card: mirrors the analysis result */
.wl-card {
  background: var(--wl-card);
  border: 1px solid var(--wl-border);
  border-radius: 16px;
  padding: 24px;
}
.wl-chip {
  display: block;
  width: fit-content;
  margin: 0 auto 16px;
  padding: 3px 12px;
  border-radius: 999px;
  background: var(--wl-soft);
  color: var(--wl-body);
  font-size: 0.8rem;
  font-weight: 700;
}

/* Risk scale: horizontal bar with a marker */
.wl-scale {
  max-width: 440px;
  margin: 0 auto 8px;
  padding-top: 84px;
}
.wl-track {
  position: relative;
  height: 22px;
  border-radius: 999px;
  border: 4px solid var(--wl-frame);
  background: linear-gradient(to right, #22c55e 0%, #84cc16 25%, #eab308 50%, #f97316 75%, #ef4444 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
}
.wl-root[dir="rtl"] .wl-track {
  background: linear-gradient(to left, #22c55e 0%, #84cc16 25%, #eab308 50%, #f97316 75%, #ef4444 100%);
}
/* Zero-size anchor at the score position; children are placed from its point */
.wl-marker {
  position: absolute;
  top: 50%;
  width: 0;
  height: 0;
}
.wl-knob {
  position: absolute;
  left: 0;
  top: 0;
  transform: translate(-50%, -50%);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #fff;
  border: 6px solid var(--wl-medium);
  box-shadow: 0 0 0 4px var(--wl-frame), 0 2px 8px rgba(0, 0, 0, 0.25);
}
.wl-callout {
  position: absolute;
  left: 0;
  bottom: 30px;
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 6px 12px;
  border-radius: 10px;
  background: var(--wl-medium);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 800;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
.wl-callout::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translateX(-50%);
  border: 6px solid transparent;
  border-top-color: var(--wl-medium);
}
.wl-scale-ends {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 0.78rem;
  color: var(--wl-body);
}

.wl-summary-box {
  margin: 20px 0 28px;
  padding: 20px 22px;
  border-radius: 16px;
  border: 1px solid var(--wl-medium);
  background: color-mix(in srgb, var(--wl-medium) 10%, transparent);
}
.wl-summary-head { display: flex; align-items: center; gap: 8px; margin-block-end: 10px; }
.wl-summary-head .wl-sub-label { margin: 0; color: var(--wl-medium); text-transform: uppercase; }
.wl-summary-badge {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--wl-medium);
  color: #1f2937;
  font-size: 0.8rem;
  font-weight: 800;
}
.wl-summary { margin: 0; color: var(--wl-heading); font-size: 1.02rem; line-height: 1.8; }

.wl-sub-label {
  margin: 0 0 6px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--wl-body);
}

.wl-findings-title { margin: 0 0 4px; font-size: 1.05rem; font-weight: 800; color: var(--wl-heading); }
.wl-findings-intro { margin: 0 0 14px; font-size: 0.85rem; color: var(--wl-body); }
.wl-findings { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.wl-finding {
  border: 1px solid var(--wl-border);
  border-inline-start: 4px solid var(--wl-medium);
  border-radius: 12px;
  padding: 16px;
}
.wl-finding-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-block-end: 12px;
}
.wl-finding-cat { margin: 0; font-weight: 700; color: var(--wl-heading); }
.wl-finding-clause { font-size: 0.78rem; color: var(--wl-body); }
.wl-risk-pill {
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid var(--wl-medium);
  color: var(--wl-medium);
  font-size: 0.75rem;
  font-weight: 700;
}

.wl-finding-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.wl-quote {
  margin: 0 0 6px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--wl-soft);
}
.wl-quote p { margin: 0; color: var(--wl-heading); font-style: italic; line-height: 1.6; font-size: 0.9rem; }
.wl-quote-note { margin: 0; font-size: 0.76rem; color: var(--wl-body); }
.wl-body-text { margin: 0 0 10px; font-size: 0.9rem; color: var(--wl-body); line-height: 1.6; }
.wl-action { background: var(--wl-soft); border-radius: 10px; padding: 10px 12px; }
.wl-action .wl-body-text { margin: 0; color: var(--wl-heading); }

.wl-demo-note { margin: 18px 0 0; color: var(--wl-body); font-size: 0.82rem; line-height: 1.6; }
.wl-inline-link { color: var(--wl-accent-text); font-weight: 700; }

/* Link cards (How it works / Analyzed websites) */
.wl-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.wl-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
  border-radius: 16px;
  background: var(--wl-card);
  border: 1px solid var(--wl-border);
  text-decoration: none;
  color: var(--wl-heading);
  transition: border-color 0.15s ease;
}
.wl-link:hover { border-color: var(--wl-accent); }
.wl-link-title { font-weight: 700; }
.wl-link-cta { color: var(--wl-accent-text); font-weight: 700; white-space: nowrap; }

/* Responsive */
@media (max-width: 760px) {
  .wl-hero-inner { padding: 48px 20px 32px; }
  .wl-hero-grid { padding: 48px 20px 36px; }
  .wl-cta { width: 100%; max-width: 320px; }
  .wl-card { padding: 18px; }
  .wl-finding-grid { grid-template-columns: 1fr; }
  .wl-links { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .wl-cta, .wl-link, .wl-gauge-arc { transition: none; }
  .wl-cta:hover { transform: none; }
}
`;

export default function WelcomeClient({
  showAllowance,
  showPopular,
}: {
  showAllowance: boolean; // DAILY_ALLOWANCE is on: the sentence is only true while the limit exists
  showPopular: boolean; // POPULAR_PAGE is on: the link only appears while /popular exists
}) {
  const { theme, lang, colors: c } = useTheme();
  const isDark = theme === "dark";
  const L = lang === "ar" ? "ar" : "en";
  const isAr = L === "ar";
  const t = welcomeStrings[L];
  const m = miniText[L];
  const arrow = isAr ? "←" : "→"; // the arrow must point forward in each direction

  // Small sample card gauge (same semicircle geometry as the home sample)
  const ARC = Math.PI * 60;
  const offset = ARC * (1 - DEMO_SCORE / 100);
  const scoreText = isAr ? DEMO_SCORE.toLocaleString("ar-SA") : String(DEMO_SCORE);
  const maxText = isAr ? (100).toLocaleString("ar-SA") : "100";

  // Theme values reach the stylesheet as custom properties.
  const vars = {
    "--wl-bg": isDark
      ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)"
      : "#ffffff",
    "--wl-heading": isDark ? "#f1f1f1" : "#1e293b",
    "--wl-body": isDark ? "#94a3b8" : "#64748b",
    "--wl-soft": isDark ? "#0f172a" : "#f8fafc",
    "--wl-frame": isDark ? "#1e293b" : "#ffffff",
    "--wl-card": c.card,
    "--wl-border": c.border,
    "--wl-accent": c.accent,
    "--wl-accent-soft": c.accentSoft,
    "--wl-accent-text": c.accentText,
    "--wl-on-accent": c.onAccent,
    "--wl-medium": c.medium,
  } as CSSProperties;

  return (
    <div className="wl-root" style={vars} dir={isAr ? "rtl" : "ltr"} lang={L}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Hero: one message, one action, and a small sample card beside it */}
      <section className="wl-hero" aria-labelledby="welcome-title">
        <div className="wl-bg" aria-hidden="true">
          <TermsBackground />
        </div>
        <div className="wl-hero-inner wl-hero-grid">
          <div className="wl-hero-text">
            <h1 id="welcome-title" className="wl-title">
              {t.title}
            </h1>
            <p className="wl-intro">{t.intro}</p>

            <Link href="/analyze" className="wl-cta">
              {t.tryIt}
            </Link>

            {showAllowance && <p className="wl-allowance">{t.allowance}</p>}
          </div>

          {/* Small sample card: fixed demo content, not a real result */}
          <aside className="wl-mini" aria-label={`${m.title} (${m.label})`}>
            <div className="wl-mini-head">
              <h2 className="wl-mini-title">{m.title}</h2>
              <span className="wl-mini-badge">{m.label}</span>
            </div>

            <div className="wl-mini-gauge">
              <svg
                viewBox="0 0 140 84"
                width="190"
                role="img"
                aria-label={`${m.score}: ${scoreText} / ${maxText} — ${t.demoLevel}`}
              >
                <path
                  d="M10 70 A60 60 0 0 1 130 70"
                  fill="none"
                  style={{ stroke: isDark ? "#1e293b" : "#e2e8f0" }}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  className="wl-gauge-arc"
                  d="M10 70 A60 60 0 0 1 130 70"
                  fill="none"
                  style={{ stroke: "var(--wl-medium)" }}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ARC}
                  strokeDashoffset={offset}
                />
                <text
                  x="70"
                  y="64"
                  textAnchor="middle"
                  fontSize="28"
                  fontWeight="800"
                  style={{ fill: "var(--wl-heading)" }}
                >
                  {scoreText}
                </text>
              </svg>
              <div className="wl-mini-level">
                {m.score}: {t.demoLevel}
              </div>
            </div>

            <ul className="wl-mini-list">
              {t.demoFindings.slice(0, 3).map((f) => (
                <li key={f.category} className="wl-mini-item">
                  <span className="wl-mini-cat">{f.category}</span>
                  <span className="wl-mini-pill">{t.levelMedium}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div className="wl-content">
        {/* Sample analysis: fixed text, not a real result */}
        <section aria-labelledby="welcome-demo">
          <h2 id="welcome-demo" className="wl-section-title">
            {t.demoTitle}
          </h2>

          <article className="wl-card">
            <span className="wl-chip">{t.demoLabel}</span>

            <div className="wl-scale" role="img" aria-label={t.demoLevel}>
              <div className="wl-track">
                <div className="wl-marker" style={{ insetInlineStart: `${DEMO_SCORE}%` }}>
                  <div className="wl-callout" aria-hidden="true">
                    {t.demoLevel}
                  </div>
                  <span className="wl-knob" aria-hidden="true" />
                </div>
              </div>
              <div className="wl-scale-ends" aria-hidden="true">
                <span>{t.scaleLow}</span>
                <span>{t.scaleHigh}</span>
              </div>
            </div>

            <div className="wl-summary-box">
              <div className="wl-summary-head">
                <span className="wl-summary-badge" aria-hidden="true">!</span>
                <p className="wl-sub-label">{t.demoSummaryLabel}</p>
              </div>
              <p className="wl-summary">{t.demoSummary}</p>
            </div>

            <h3 className="wl-findings-title">{t.demoFindingsTitle}</h3>
            <p className="wl-findings-intro">{t.demoFindingsIntro}</p>

            <ul className="wl-findings">
              {t.demoFindings.map((f) => (
                <li key={f.category} className="wl-finding">
                  <div className="wl-finding-head">
                    <p className="wl-finding-cat">{f.category}</p>
                    <span className="wl-finding-clause">{f.clause}</span>
                    <span className="wl-risk-pill">{t.levelMedium}</span>
                  </div>

                  <div className="wl-finding-grid">
                    <div>
                      <p className="wl-sub-label">{t.demoOriginal}</p>
                      <blockquote className="wl-quote">
                        <p>“{f.quote}”</p>
                      </blockquote>
                      <p className="wl-quote-note">{t.demoExampleTag}</p>
                    </div>

                    <div>
                      <p className="wl-sub-label">{t.demoMeaning}</p>
                      <p className="wl-body-text">{f.meaning}</p>
                      <p className="wl-sub-label">{t.demoWhy}</p>
                      <p className="wl-body-text">{f.why}</p>
                      <div className="wl-action">
                        <p className="wl-sub-label">{t.demoAction}</p>
                        <p className="wl-body-text">{f.action}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="wl-demo-note">
              {t.demoNote}{" "}
              <Link href="/disclaimer" className="wl-inline-link">
                {t.disclaimerLink}
              </Link>
            </p>
          </article>
        </section>

        {/* Where to go next: one place for the explanation, one for real examples */}
        <nav className="wl-links" aria-label={t.linksLabel}>
          <Link href="/how-it-works" className="wl-link">
            <span className="wl-link-title">{t.howTitle}</span>
            <span className="wl-link-cta">
              {t.howCta} {arrow}
            </span>
          </Link>

          {showPopular && (
            <Link href="/popular" className="wl-link">
              <span className="wl-link-title">{t.cardsTitle}</span>
              <span className="wl-link-cta">
                {t.viewAll} {arrow}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}