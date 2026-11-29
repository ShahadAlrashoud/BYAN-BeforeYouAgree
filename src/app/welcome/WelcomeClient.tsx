"use client";

// Welcome homepage (NEW_HOME). The demo is fixed text: no request, no model call, nothing saved.
import type { CSSProperties } from "react";
import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";
import TermsBackground from "../components/TermsBackground";
import { popularStrings } from "../popular/strings";
import { welcomeStrings } from "./strings";

const GAUGE_ARC = Math.PI * 60; // length of the semicircle
const DEMO_SCORE = 45; // Moderate band (30–59)
const MAX_SCORE = 100;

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
.wl-title {
  font-size: clamp(2rem, 4.5vw, 3rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
  margin: 0 0 16px;
  text-wrap: balance;
}
.wl-intro {
  max-width: 560px;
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

/* Demo card */
.wl-card {
  background: var(--wl-card);
  border: 1px solid var(--wl-card-border);
  border-radius: 16px;
  padding: 22px 24px;
}

.wl-chip {
  display: inline-block;
  margin-block-end: 10px;
  padding: 3px 12px;
  border-radius: 999px;
  background: var(--wl-accent-soft);
  color: var(--wl-accent-text);
  font-size: 0.8rem;
  font-weight: 700;
}
.wl-gauge { text-align: center; margin: 0 0 16px; }
.wl-gauge-arc { transition: stroke-dashoffset 1.1s cubic-bezier(0.4, 0, 0.2, 1); }
.wl-gauge-label { margin: 4px 0 0; font-size: 0.85rem; font-weight: 700; color: var(--wl-heading); }
.wl-summary { margin: 0 0 16px; color: var(--wl-body); line-height: 1.7; }
.wl-findings {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}
.wl-finding {
  border: 1px solid var(--wl-border);
  border-radius: 12px;
  padding: 14px 16px;
}
.wl-finding-cat { margin: 0 0 6px; font-weight: 700; color: var(--wl-accent-text); }
.wl-quote-label { margin: 0 0 4px; color: var(--wl-body); font-size: 0.82rem; }
.wl-quote {
  margin: 0 0 8px;
  padding-inline-start: 12px;
  border-inline-start: 3px solid var(--wl-border);
}
.wl-quote p {
  margin: 0;
  color: var(--wl-heading);
  font-style: italic;
  line-height: 1.7;
}
.wl-finding-plain { margin: 0; color: var(--wl-body); font-size: 0.9rem; }
.wl-demo-note { margin: 16px 0 0; color: var(--wl-body); font-size: 0.82rem; line-height: 1.6; }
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
  .wl-cta { width: 100%; max-width: 320px; }
  .wl-card { padding: 18px; }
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
  const p = popularStrings[L];
  const arrow = isAr ? "←" : "→"; // the arrow must point forward in each direction

  const gaugeOffset = GAUGE_ARC * (1 - DEMO_SCORE / 100);
  const fmt = (n: number) => (isAr ? n.toLocaleString("ar-SA") : String(n));
  const scoreText = fmt(DEMO_SCORE);
  const maxText = fmt(MAX_SCORE);

  // Theme values reach the stylesheet as custom properties.
  const vars = {
    "--wl-bg": isDark
      ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)"
      : "#ffffff",
    "--wl-heading": isDark ? "#f1f1f1" : "#1e293b",
    "--wl-body": isDark ? "#94a3b8" : "#64748b",
    "--wl-card": c.card,
    "--wl-border": c.border,
    "--wl-accent": c.accent,
    "--wl-accent-soft": c.accentSoft,
    "--wl-accent-text": c.accentText,
    "--wl-on-accent": c.onAccent,
    "--wl-medium": c.medium,
    "--wl-card-border": isDark ? "#1f2937" : "#e2e8f0",
  } as CSSProperties;

  return (
    <div className="wl-root" style={vars} dir={isAr ? "rtl" : "ltr"} lang={L}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Hero: one message, one action */}
      <section className="wl-hero" aria-labelledby="welcome-title">
        <div className="wl-bg" aria-hidden="true">
          <TermsBackground />
        </div>
        <div className="wl-hero-inner">
          <h1 id="welcome-title" className="wl-title">
            {t.title}
          </h1>
          <p className="wl-intro">{t.intro}</p>

          <Link href="/analyze" className="wl-cta">
            {t.tryIt}
          </Link>

          {showAllowance && <p className="wl-allowance">{t.allowance}</p>}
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

            <div className="wl-gauge">
              <svg
                viewBox="0 0 140 84"
                width="190"
                role="img"
                aria-label={`${t.demoScoreLabel}: ${scoreText} / ${maxText}, ${t.demoLevel}`}
              >
                <path
                  d="M10 70 A60 60 0 0 1 130 70"
                  fill="none"
                  strokeWidth="12"
                  strokeLinecap="round"
                  style={{ stroke: "var(--wl-border)" }}
                />
                <path
                  className="wl-gauge-arc"
                  d="M10 70 A60 60 0 0 1 130 70"
                  fill="none"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={GAUGE_ARC}
                  strokeDashoffset={gaugeOffset}
                  style={{ stroke: "var(--wl-medium)" }}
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
              <p className="wl-gauge-label">
                {t.demoScoreLabel}: {t.demoLevel}
              </p>
            </div>

            <p className="wl-summary">{t.demoSummary}</p>

            <ul className="wl-findings">
              {t.demoFindings.map((f) => (
                <li key={f.category} className="wl-finding">
                  <p className="wl-finding-cat">{f.category}</p>
                  <p className="wl-quote-label">{t.demoQuoteLabel}</p>
                  <blockquote className="wl-quote">
                    <p>“{f.quote}”</p>
                  </blockquote>
                  <p className="wl-finding-plain">{f.plain}</p>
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