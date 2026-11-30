"use client";

// Welcome homepage (NEW_HOME). Same layout as the home page, but the input card is replaced by a "Try it" button.
// The sample analysis is fixed text: no request, no model call, nothing saved.
import { useCallback, useState, type CSSProperties } from "react";
import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";
import TermsBackground from "../components/TermsBackground";
import GuidedTour from "../components/GuidedTour";
import { welcomeStrings } from "./strings";

const DEMO_SCORE = 45; // Moderate band (30–59)
const ARC = Math.PI * 60; // length of the semicircle gauge

const LEGEND_COLORS = [
  { ring: "#86d9a4", bg: "#eafcf1", text: "#4a8f68" },
  { ring: "#f2c96b", bg: "#fdf6e3", text: "#a17f2d" },
  { ring: "#f19a9a", bg: "#fdecec", text: "#c06a6a" },
];

function FeatureIcon({ i, color }: { i: number; color: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (i === 0)
    return (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    );
  if (i === 1)
    return (
      <svg {...common}>
        <path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  if (i === 2)
    return (
      <svg {...common}>
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.9 4.9l2.8 2.8" />
      <path d="M16.3 16.3l2.8 2.8" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.9 19.1l2.8-2.8" />
      <path d="M16.3 7.7l2.8-2.8" />
    </svg>
  );
}

const css = `
.wl-root { background: var(--wl-bg); color: var(--wl-heading); line-height: 1.6; }
.wl-root[dir="rtl"] { line-height: 1.8; }
.wl-root a:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--wl-accent-soft); border-radius: 8px; }

/* Hero */
.wl-hero { position: relative; overflow: hidden; width: 100%; }
.wl-bg { position: absolute; inset: 0; pointer-events: none; }
.wl-hero-grid {
  position: relative; z-index: 1; max-width: 1080px; margin-inline: auto;
  padding: 64px 24px 56px; box-sizing: border-box;
  display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 36px; align-items: center;
}
.wl-hero-text { text-align: center; }
.wl-title {
  font-size: clamp(2rem, 4.5vw, 3rem); font-weight: 800; line-height: 1.2;
  letter-spacing: -0.01em; margin: 0 0 16px; text-wrap: balance;
}
.wl-intro { max-width: 520px; margin: 0 auto 28px; color: var(--wl-body); font-size: 1.05rem; line-height: 1.7; }
.wl-actions { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.wl-cta {
  display: inline-block; border-radius: 12px; padding: 13px 30px;
  background: var(--wl-accent); color: var(--wl-on-accent); font-weight: 700; font-size: 1rem;
  text-decoration: none; box-shadow: 0 0 0 6px var(--wl-accent-soft);
  transition: transform 0.15s ease, filter 0.15s ease;
}
.wl-cta:hover { transform: translateY(-1px); filter: brightness(1.05); }
.wl-tour-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 10px 22px; border-radius: 12px;
  border: 2px solid var(--wl-accent-text); background: var(--wl-tour-bg); color: var(--wl-accent-text);
  font-family: inherit; font-weight: 700; font-size: 0.95rem; cursor: pointer;
}
.wl-allowance { max-width: 520px; margin: 22px auto 0; color: var(--wl-body); font-size: 0.92rem; line-height: 1.7; }

/* Sample analysis card (right side of the hero) */
.wl-mini {
  background: var(--wl-card); border: 1px dashed var(--wl-border); border-radius: 20px; padding: 18px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08); text-align: start;
}
.wl-mini-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.wl-mini-title { margin: 0; font-size: 1rem; font-weight: 800; color: var(--wl-heading); }
.wl-mini-badge {
  padding: 3px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 800;
  letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap;
  background: var(--wl-accent-soft); color: var(--wl-accent-text); border: 1px solid var(--wl-accent);
}
.wl-mini-gauge { text-align: center; margin: 6px 0 4px; }
.wl-mini-level { font-size: 0.82rem; font-weight: 700; color: var(--wl-heading); }
.wl-mini-summary { margin: 8px 0 10px; font-size: 0.8rem; line-height: 1.5; color: var(--wl-body); }
.wl-mini-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.wl-mini-item {
  padding: 9px 11px; border-radius: 12px; border: 1px solid var(--wl-border);
  border-inline-start: 4px solid var(--wl-medium); background: var(--wl-soft);
}
.wl-mini-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.wl-mini-cat { font-size: 0.85rem; font-weight: 700; color: var(--wl-heading); }
.wl-mini-pill { font-size: 0.7rem; font-weight: 700; color: var(--wl-medium); white-space: nowrap; }
.wl-mini-meaning { margin: 2px 0 0; font-size: 0.76rem; line-height: 1.5; color: var(--wl-body); }
.wl-gauge-track { stroke: var(--wl-track); }
.wl-gauge-arc { transition: stroke-dashoffset 1.1s cubic-bezier(0.4, 0, 0.2, 1); }
.wl-gauge-text { fill: var(--wl-heading); }

/* Bands */
.wl-band { width: 100%; padding: 56px 24px; box-sizing: border-box; }
.wl-band-alt { background: var(--wl-soft); }
.wl-inner { max-width: 900px; margin-inline: auto; }
.wl-h2 { margin: 0 0 28px; text-align: center; font-size: 1.4rem; font-weight: 800; color: var(--wl-heading); }

/* How it works */
.wl-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; }
.wl-step { text-align: center; }
.wl-step-num {
  width: 44px; height: 44px; margin: 0 auto 14px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-weight: 800;
  background: var(--wl-accent); color: var(--wl-on-accent); box-shadow: 0 0 0 6px var(--wl-accent-soft);
}
.wl-step h3 { margin: 0 0 6px; font-size: 1rem; }
.wl-step p { margin: 0; font-size: 0.88rem; line-height: 1.6; color: var(--wl-body); }

/* Features */
.wl-features { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; text-align: center; }
.wl-feature-icon {
  width: 48px; height: 48px; margin: 0 auto 12px; border-radius: 12px;
  background: var(--wl-iconbox); display: flex; align-items: center; justify-content: center;
}
.wl-feature h3 { margin: 0 0 6px; font-size: 0.95rem; }
.wl-feature p { margin: 0; font-size: 0.8rem; color: var(--wl-body); }

/* Risk levels */
.wl-legend { max-width: 700px; margin-inline: auto; text-align: center; }
.wl-legend-text { margin: 0 0 28px; font-size: 0.95rem; line-height: 1.7; color: var(--wl-body); }
.wl-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.wl-level {
  display: inline-flex; align-items: center; gap: 8px; padding: 8px 18px;
  border-radius: 999px; border: 1.5px solid; font-weight: 600; font-size: 0.9rem;
}
.wl-level-dot { width: 10px; height: 10px; border-radius: 50%; }

/* Disclaimer */
.wl-disc {
  width: 100%; padding: 28px 24px; box-sizing: border-box;
  background: var(--wl-soft); border-top: 1px solid var(--wl-line); border-bottom: 1px solid var(--wl-line);
}
.wl-disc-inner { max-width: 850px; margin-inline: auto; text-align: center; }
.wl-disc-head { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.wl-disc-head h3 { margin: 0; font-size: 0.95rem; font-weight: 800; color: var(--wl-heading); }
.wl-disc-text { max-width: 760px; margin: 0 auto 8px; font-size: 0.78rem; line-height: 1.7; color: var(--wl-body); }
.wl-inline-link { color: var(--wl-accent-text); font-weight: 700; font-size: 0.78rem; text-decoration: underline; }

/* Closing line */
.wl-closing { padding: 56px 24px; text-align: center; }
.wl-closing h2 { margin: 0 auto; max-width: 560px; font-size: 1.5rem; font-weight: 800; line-height: 1.4; }

/* Link cards */
.wl-links-wrap { max-width: 760px; margin-inline: auto; padding: 0 24px 72px; }
.wl-links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.wl-link {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 16px 18px; border-radius: 16px; background: var(--wl-card);
  border: 1px solid var(--wl-border); text-decoration: none; color: var(--wl-heading);
  transition: border-color 0.15s ease;
}
.wl-link:hover { border-color: var(--wl-accent); }
.wl-link-title { font-weight: 700; }
.wl-link-cta { color: var(--wl-accent-text); font-weight: 700; white-space: nowrap; }

/* Responsive */
@media (max-width: 760px) {
  .wl-hero-grid { padding: 48px 20px 36px; }
  .wl-cta { width: 100%; max-width: 320px; text-align: center; }
  .wl-tour-btn { width: 100%; max-width: 320px; }
  .wl-mini { padding: 16px; }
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
  const arrow = isAr ? "←" : "→"; // the arrow must point forward in each direction

  const [tourOpen, setTourOpen] = useState(false);
  // Stable reference so GuidedTour's effects don't restart the tour on re-renders
  const closeTour = useCallback(() => setTourOpen(false), []);

  function startTour() {
    window.scrollTo({ top: 0 });
    setTimeout(() => setTourOpen(true), 50);
  }

  // Sample gauge (same semicircle geometry as the home sample)
  const offset = ARC * (1 - DEMO_SCORE / 100);
  const scoreText = isAr ? DEMO_SCORE.toLocaleString("ar-SA") : String(DEMO_SCORE);
  const maxText = isAr ? (100).toLocaleString("ar-SA") : "100";

  // Theme values reach the stylesheet as custom properties.
  const vars = {
    "--wl-bg": isDark ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)" : "#ffffff",
    "--wl-heading": isDark ? "#f1f1f1" : "#1e293b",
    "--wl-body": isDark ? "#94a3b8" : "#64748b",
    "--wl-soft": isDark ? "#0f172a" : "#f8fafc",
    "--wl-line": isDark ? "#1e293b" : "#e2e8f0",
    "--wl-track": isDark ? "#1e293b" : "#e2e8f0",
    "--wl-iconbox": isDark ? "#1e293b" : "#eef2f8",
    "--wl-tour-bg": isDark ? "rgba(165,180,252,0.10)" : "#ffffff",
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

      {/* Hero: message and action on the left, sample analysis on the right */}
      <section className="wl-hero" aria-labelledby="welcome-title">
        <div className="wl-bg" aria-hidden="true">
          <TermsBackground />
        </div>
        <div className="wl-hero-grid">
          <div className="wl-hero-text">
            <h1 id="welcome-title" className="wl-title">
              {t.title}
            </h1>
            <p className="wl-intro">{t.intro}</p>

            <div className="wl-actions" data-tour="cta">
              <Link href="/analyze" className="wl-cta">
                {t.tryIt}
              </Link>
              <button type="button" className="wl-tour-btn" onClick={startTour}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
                {t.tourLink}
              </button>
            </div>

            {showAllowance && <p className="wl-allowance">{t.allowance}</p>}
          </div>

          {/* Sample analysis: fixed content, not a real result */}
          <aside className="wl-mini" data-tour="sample" aria-label={`${t.miniTitle} (${t.exampleBadge})`}>
            <div className="wl-mini-head">
              <h2 className="wl-mini-title">{t.miniTitle}</h2>
              <span className="wl-mini-badge">{t.exampleBadge}</span>
            </div>

            <div className="wl-mini-gauge">
              <svg
                viewBox="0 0 140 84"
                width="160"
                role="img"
                aria-label={`${t.demoScoreLabel}: ${scoreText} / ${maxText} — ${t.demoLevel}`}
              >
                <path
                  d="M10 70 A60 60 0 0 1 130 70"
                  fill="none"
                  className="wl-gauge-track"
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
                <text x="70" y="64" textAnchor="middle" fontSize="28" fontWeight="800" className="wl-gauge-text">
                  {scoreText}
                </text>
              </svg>
              <div className="wl-mini-level">
                {t.demoScoreLabel}: {t.demoLevel}
              </div>
            </div>

            <p className="wl-mini-summary">{t.demoSummary}</p>

            <ul className="wl-mini-list">
              {t.demoFindings.map((f) => (
                <li key={f.category} className="wl-mini-item">
                  <div className="wl-mini-row">
                    <span className="wl-mini-cat">{f.category}</span>
                    <span className="wl-mini-pill">{t.levelMedium}</span>
                  </div>
                  <p className="wl-mini-meaning">{f.meaning}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* How it works */}
      <section className="wl-band wl-band-alt" data-tour="how">
        <div className="wl-inner">
          <h2 className="wl-h2">{t.howHeading}</h2>
          <div className="wl-steps">
            {t.howSteps.map((s, i) => (
              <div key={s.title} className="wl-step">
                <div className="wl-step-num">{isAr ? (i + 1).toLocaleString("ar-SA") : i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="wl-band" data-tour="features">
        <div className="wl-inner">
          <h2 className="wl-h2">{t.featuresTitle}</h2>
          <div className="wl-features">
            {t.features.map((f, i) => (
              <div key={f.title} className="wl-feature">
                <div className="wl-feature-icon">
                  <FeatureIcon i={i} color={c.accentText} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk levels */}
      <section className="wl-band wl-band-alt" data-tour="legend">
        <div className="wl-legend">
          <h2 className="wl-h2">{t.legendTitle}</h2>
          <p className="wl-legend-text">{t.legendText}</p>
          <div className="wl-chips">
            {t.legend.map((label, i) => (
              <span
                key={label}
                className="wl-level"
                style={{
                  background: LEGEND_COLORS[i].bg,
                  color: LEGEND_COLORS[i].text,
                  borderColor: LEGEND_COLORS[i].ring,
                }}
              >
                <span
                  aria-hidden="true"
                  className="wl-level-dot"
                  style={{ background: LEGEND_COLORS[i].ring }}
                />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="wl-disc" data-tour="disclaimer">
        <div className="wl-disc-inner">
          <div className="wl-disc-head">
<FeatureIcon i={2} color={c.medium} />
            <h3>{t.disclaimerTitle}</h3>
          </div>
          <p className="wl-disc-text">{t.disclaimerText}</p>
          <Link href="/disclaimer" className="wl-inline-link">
            {t.disclaimerLink}
          </Link>
        </div>
      </section>

      {/* Closing line */}
      <section className="wl-band wl-closing">
        <h2>{t.ctaTitle}</h2>
      </section>

      {/* Where to go next */}
      <nav className="wl-links-wrap" aria-label={t.linksLabel}>
        <div className="wl-links">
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
        </div>
      </nav>

      <GuidedTour open={tourOpen} onClose={closeTour} />
    </div>
  );
}