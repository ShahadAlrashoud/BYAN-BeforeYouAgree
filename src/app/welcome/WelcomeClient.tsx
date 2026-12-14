"use client";

// Welcome homepage (NEW_HOME). Same layout as the home page, but the input card is replaced by a "Try it" button.
// The sample analysis is fixed text: no request, no model call, nothing saved.
import { useCallback, useState, type CSSProperties } from "react";
import Link from "@/app/components/LocalizedLink";
import { useTheme } from "../providers";
import GuidedTour from "../components/GuidedTour";
import { welcomeStrings } from "./strings";

const DEMO_SCORE = 45; // Moderate band (30–59)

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
  if (i === 4)
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l3 3 5-5" />
      </svg>
    );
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

/* Hero: one centered column */
.wl-hero { position: relative; overflow: hidden; width: 100%; }
.wl-bg { position: absolute; inset: 0; pointer-events: none; }
.wl-hero-inner {
  position: relative; z-index: 1; max-width: 760px; margin-inline: auto;
  padding: 72px 24px 56px; box-sizing: border-box; text-align: center;
}
.wl-title {
  font-size: clamp(2rem, 4.5vw, 3rem); font-weight: 800; line-height: 1.2;
  letter-spacing: -0.01em; margin: 0 0 16px; text-wrap: balance;
}
.wl-intro { max-width: 560px; margin: 0 auto 28px; color: var(--wl-body); font-size: 1.05rem; line-height: 1.7; }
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

/* Sample analysis, placed under the features */
.wl-report { max-width: 720px; margin: 48px auto 0; }
.wl-card { background: var(--wl-card); border: 1px solid var(--wl-border); border-radius: 16px; padding: 24px; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08); text-align: start; }
.wl-chip {
  display: block; width: fit-content; margin: 0 auto 16px; padding: 3px 12px; border-radius: 999px;
  background: var(--wl-soft); color: var(--wl-body); font-size: 0.8rem; font-weight: 700;
}
.wl-scale { max-width: 440px; margin: 0 auto 8px; padding-top: 84px; }
.wl-track {
  position: relative; height: 22px; border-radius: 999px; border: 4px solid var(--wl-frame);
  background: linear-gradient(to right, #22c55e 0%, #84cc16 25%, #eab308 50%, #f97316 75%, #ef4444 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
}
.wl-root[dir="rtl"] .wl-track {
  background: linear-gradient(to left, #22c55e 0%, #84cc16 25%, #eab308 50%, #f97316 75%, #ef4444 100%);
}
.wl-marker { position: absolute; top: 50%; width: 0; height: 0; }
.wl-knob {
  position: absolute; left: 0; top: 0; transform: translate(-50%, -50%);
  width: 34px; height: 34px; border-radius: 50%; background: #fff;
  border: 6px solid var(--wl-medium); box-shadow: 0 0 0 4px var(--wl-frame), 0 2px 8px rgba(0, 0, 0, 0.25);
}
.wl-callout {
  position: absolute; left: 0; bottom: 30px; transform: translateX(-50%); white-space: nowrap;
  padding: 6px 12px; border-radius: 10px; background: var(--wl-medium); color: #fff;
  font-size: 0.95rem; font-weight: 800; text-align: center; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
.wl-callout::after {
  content: ""; position: absolute; left: 50%; top: 100%; transform: translateX(-50%);
  border: 6px solid transparent; border-top-color: var(--wl-medium);
}
.wl-scale-ends { display: flex; justify-content: space-between; margin-top: 12px; font-size: 0.78rem; color: var(--wl-body); }

.wl-summary-box {
  margin: 20px 0 28px; padding: 20px 22px; border-radius: 16px;
  border: 1px solid var(--wl-medium); background: color-mix(in srgb, var(--wl-medium) 10%, transparent);
}
.wl-summary-head { display: flex; align-items: center; gap: 8px; margin-block-end: 10px; }
.wl-summary-head .wl-sub-label { margin: 0; color: var(--wl-medium); text-transform: uppercase; }
.wl-summary-badge {
  display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%;
  background: var(--wl-medium); color: #1f2937; font-size: 0.8rem; font-weight: 800;
}
.wl-summary { margin: 0; color: var(--wl-heading); font-size: 1.02rem; line-height: 1.8; }

.wl-sub-label { margin: 0 0 6px; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; color: var(--wl-body); }

.wl-findings-title { margin: 0 0 4px; font-size: 1.05rem; font-weight: 800; color: var(--wl-heading); }
.wl-findings-intro { margin: 0 0 14px; font-size: 0.85rem; color: var(--wl-body); }
.wl-findings { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.wl-finding {
  border: 1px solid var(--wl-border); border-inline-start: 4px solid var(--wl-medium);
  border-radius: 12px; padding: 16px;
}
.wl-finding-head {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 8px; margin-block-end: 12px;
}
.wl-finding-cat { margin: 0; font-weight: 700; color: var(--wl-heading); }
.wl-finding-clause { font-size: 0.78rem; color: var(--wl-body); }
.wl-risk-pill {
  padding: 2px 10px; border-radius: 999px; border: 1px solid var(--wl-medium);
  color: var(--wl-medium); font-size: 0.75rem; font-weight: 700;
}
.wl-finding-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.wl-quote { margin: 0 0 6px; padding: 10px 12px; border-radius: 10px; background: var(--wl-soft); }
.wl-quote p { margin: 0; color: var(--wl-heading); font-style: italic; line-height: 1.6; font-size: 0.9rem; }
.wl-quote-note { margin: 0; font-size: 0.76rem; color: var(--wl-body); }
.wl-body-text { margin: 0 0 10px; font-size: 0.9rem; color: var(--wl-body); line-height: 1.6; }
.wl-action { background: var(--wl-soft); border-radius: 10px; padding: 10px 12px; }
.wl-action .wl-body-text { margin: 0; color: var(--wl-heading); }
.wl-report-note { margin: 14px 0 0; font-size: 0.78rem; color: var(--wl-body); text-align: center; }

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
  .wl-hero-inner { padding: 48px 20px 36px; }
  .wl-cta { width: 100%; max-width: 320px; text-align: center; }
  .wl-tour-btn { width: 100%; max-width: 320px; }
  .wl-card { padding: 18px; }
  .wl-finding-grid { grid-template-columns: 1fr; }
  .wl-links { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .wl-cta, .wl-link { transition: none; }
  .wl-cta:hover { transform: none; }
}

.wl-legend-row { display: flex; flex-direction: column; align-items: center; gap: 10px; margin-top: 28px; }
.wl-legend-label { margin: 0; font-size: 0.85rem; font-weight: 600; color: var(--wl-body); }
/* Features beside the sample card: a panel holding two cards on each side, numbered to match the sample */
.wl-annotated { display: grid; grid-template-columns: 1fr minmax(0, 420px) 1fr; gap: 28px; align-items: center; max-width: 1040px; margin: 0 auto; padding: 28px; border-radius: 24px; background: var(--wl-soft); border: 1px solid var(--wl-line); }
.wl-annotated .wl-report { min-width: 0; }
.wl-annotated .wl-card { zoom: 0.86; }
.wl-annot-col { display: flex; flex-direction: column; gap: 16px; }
.wl-annot { display: flex; gap: 14px; align-items: flex-start; text-align: start; background: var(--wl-card); border: 1px solid var(--wl-border); border-radius: 16px; padding: 16px; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06); }
.wl-annot-icon { flex: 0 0 auto; width: 40px; height: 40px; border-radius: 12px; background: var(--wl-iconbox); display: inline-flex; align-items: center; justify-content: center; }
.wl-annot-body { min-width: 0; }
.wl-annot-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.wl-annot h3 { margin: 0; font-size: 0.98rem; }
.wl-annot p { margin: 0; font-size: 0.88rem; line-height: 1.6; color: var(--wl-body); }
.wl-annot-num, .wl-badge { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: var(--wl-accent-text); color: var(--wl-on-accent); font-size: 0.75rem; font-weight: 700; flex: 0 0 auto; }
.wl-anchor { position: relative; }
.wl-badge { position: absolute; top: -10px; inset-inline-start: -10px; box-shadow: 0 0 0 3px var(--wl-card); }
@media (max-width: 860px) {
  .wl-annotated { grid-template-columns: 1fr; gap: 20px; padding: 18px; }
  .wl-annotated .wl-card { zoom: 1; }
  .wl-annot-col-start { order: 2; }
  .wl-annot-col-end { order: 3; }
  .wl-annotated .wl-report { order: 1; }
  .wl-annot-col { gap: 12px; }
}
`;

// Cards 1-4 explain the numbered parts of the sample: risk level, summary, original text, what you can do.
const ANNOTATION_ORDER = [0, 1, 2, 3] as const;
const ICON_FOR = [2, 0, 1, 4] as const;

function AnnotationItem({ n, icon, title, text, color }: { n: string; icon: number; title: string; text: string; color: string }) {
  return (
    <div className="wl-annot">
      <div className="wl-annot-icon" aria-hidden="true">
        <FeatureIcon i={icon} color={color} />
      </div>
      <div className="wl-annot-body">
        <div className="wl-annot-head">
          <span className="wl-annot-num" aria-hidden="true">{n}</span>
          <h3>{title}</h3>
        </div>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default function WelcomeClient({
  showAllowance,
}: {
  showAllowance: boolean; // DAILY_ALLOWANCE is on: the sentence is only true while the limit exists
}) {
  const { theme, lang, colors: c } = useTheme();
  const isDark = theme === "dark";
  const L = lang === "ar" ? "ar" : "en";
  const isAr = L === "ar";
  const t = welcomeStrings[L];
  const firstFinding = t.demoFindings[0];

  const [tourOpen, setTourOpen] = useState(false);
  // Stable reference so GuidedTour's effects don't restart the tour on re-renders.
  // When the tour ends (Finish or Skip), send the visitor back to the Try it button.
  const closeTour = useCallback(() => {
    setTourOpen(false);
    setTimeout(() => {
      const link = document.querySelector<HTMLElement>('[data-tour="cta"] a');
      link?.scrollIntoView({ block: "center", behavior: "smooth" });
      link?.focus();
    }, 150);
  }, []);

  function startTour() {
    window.scrollTo({ top: 0 });
    setTimeout(() => setTourOpen(true), 50);
  }

  const scoreText = isAr ? DEMO_SCORE.toLocaleString("ar-SA") : String(DEMO_SCORE);

  // Theme values reach the stylesheet as custom properties.
  const vars = {
    "--wl-bg": isDark ? "linear-gradient(180deg, #0a0e1a 0%, #111827 100%)" : "#ffffff",
    "--wl-heading": isDark ? "#f1f1f1" : "#1e293b",
    "--wl-body": isDark ? "#94a3b8" : "#64748b",
    "--wl-soft": isDark ? "#0f172a" : "#f8fafc",
    "--wl-frame": isDark ? "#1e293b" : "#ffffff",
    "--wl-line": isDark ? "#1e293b" : "#e2e8f0",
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

  const fmt = (n: number) => (isAr ? n.toLocaleString("ar-SA") : String(n));
  const badge = (n: number) => (
    <span className="wl-badge" aria-hidden="true">{fmt(n)}</span>
  );

  return (
    <div className="wl-root" style={vars} dir={isAr ? "rtl" : "ltr"} lang={L}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Hero: message and actions only */}
      <section className="wl-hero" aria-labelledby="welcome-title">
        <div className="wl-bg" aria-hidden="true">
        </div>
        <div className="wl-hero-inner">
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
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 16 }}>
            <Link href="/how-it-works" className="wl-link-cta">
              {t.howLearnMore}
            </Link>
          </p>
        </div>
      </section>

      {/* What you get: the four features, then the sample analysis */}
      <section className="wl-band" data-tour="features">
        <div className="wl-inner">
          <h2 className="wl-h2">{t.featuresTitle}</h2>
        </div>

        <div className="wl-annotated">
          <div className="wl-annot-col wl-annot-col-start">
            {ANNOTATION_ORDER.slice(0, 2).map((fi, k) => (
              <AnnotationItem key={fi} n={fmt(k + 1)} icon={ICON_FOR[fi]} color={c.accentText} title={t.features[fi].title} text={t.features[fi].text} />
            ))}
          </div>

          {/* Sample analysis: fixed content, not a real result */}
          <div className="wl-report" data-tour="sample">
          <article className="wl-card" aria-label={t.miniTitle}>
            <span className="wl-chip">{t.demoLabel}</span>

            <div className="wl-scale wl-anchor" role="img" aria-label={t.demoLevel}>
              {badge(1)}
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

            <div className="wl-summary-box wl-anchor">
              {badge(2)}
              <div className="wl-summary-head">
                <span className="wl-summary-badge" aria-hidden="true">!</span>
                <p className="wl-sub-label">{t.demoSummaryLabel}</p>
              </div>
              <p className="wl-summary">{t.demoSummary}</p>
            </div>

            <h3 className="wl-findings-title">{t.demoFindingsTitle}</h3>
            <p className="wl-findings-intro">{t.demoFindingsIntro}</p>

            <ul className="wl-findings">
              <li className="wl-finding">
                <div className="wl-finding-head">
                  <p className="wl-finding-cat">{firstFinding.category}</p>
                  <span className="wl-finding-clause">{firstFinding.clause}</span>
                  <span className="wl-risk-pill">{t.levelMedium}</span>
                </div>

                <div className="wl-finding-grid">
                  <div className="wl-anchor">
                    {badge(3)}
                    <p className="wl-sub-label">{t.demoOriginal}</p>
                    <blockquote className="wl-quote">
                      <p>“{firstFinding.quote}”</p>
                    </blockquote>
                    <p className="wl-quote-note">{t.demoExampleTag}</p>
                  </div>

                  <div>
                    <p className="wl-sub-label">{t.demoMeaning}</p>
                    <p className="wl-body-text">{firstFinding.meaning}</p>
                    <p className="wl-sub-label">{t.demoWhy}</p>
                    <p className="wl-body-text">{firstFinding.why}</p>
                    <div className="wl-action wl-anchor">
                      {badge(4)}
                      <p className="wl-sub-label">{t.demoAction}</p>
                      <p className="wl-body-text">{firstFinding.action}</p>
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <p className="wl-report-note">{t.demoNote}</p>
          </article>
        </div>

          <div className="wl-annot-col wl-annot-col-end">
            {ANNOTATION_ORDER.slice(2).map((fi, k) => (
              <AnnotationItem key={fi} n={fmt(k + 3)} icon={ICON_FOR[fi]} color={c.accentText} title={t.features[fi].title} text={t.features[fi].text} />
            ))}
          </div>
        </div>

        <div className="wl-legend-row" data-tour="legend">
          <p className="wl-legend-label">{t.legendTitle}</p>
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
                <span aria-hidden="true" className="wl-level-dot" style={{ background: LEGEND_COLORS[i].ring }} />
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
        <div style={{ marginTop: 18 }}>
          <Link href="/analyze" className="wl-cta">
            {t.tryIt}
          </Link>
        </div>
      </section>

      <GuidedTour open={tourOpen} onClose={closeTour} />
    </div>
  );
}