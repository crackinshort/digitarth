import type { ReactNode } from "react";

/*
 * Shared bilingual building blocks used across every lesson body.
 *
 * Each helper takes `en` and `hi` text and emits two spans / paragraphs
 * wrapped in `.lang-en` and `.lang-hi` classes. Visibility per language
 * mode is controlled by CSS in globals.css based on `html[data-lang]`:
 *
 *   data-lang="en"   → .lang-hi { display: none }
 *   data-lang="hi"   → .lang-en { display: none }
 *   data-lang="both" → both visible (Hindi styled as secondary)
 *
 * This keeps lesson pages fully static (no client components), SEO-
 * friendly (both language variants are in the HTML), and reactive to
 * the toggle without any re-render.
 *
 * `.lang-hi` elements automatically use Noto Serif Devanagari via a
 * font-family rule in globals.css (variable: --font-noto-deva).
 */

export function Lede({ en, hi }: { en: string; hi: string }) {
  return (
    <div className="mt-8">
      <p
        className="lang-en text-lg leading-relaxed"
        style={{ color: "rgba(26,34,56,0.9)" }}
      >
        {en}
      </p>
      <p
        className="lang-hi mt-2 text-lg leading-relaxed"
        style={{ color: "rgba(26,34,56,0.65)" }}
      >
        {hi}
      </p>
    </div>
  );
}

export function H2({ en, hi }: { en: string; hi: string }) {
  return (
    <h2
      className="mt-14 text-2xl md:text-3xl font-bold"
      style={{ color: "var(--ink)" }}
    >
      <span className="lang-en">{en}</span>
      <span
        className="lang-hi block text-base font-normal mt-1"
        style={{ color: "rgba(26,34,56,0.6)" }}
      >
        {hi}
      </span>
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-6 text-xl font-bold" style={{ color: "var(--ink)" }}>
      {children}
    </h3>
  );
}

export function P({ en, hi }: { en: string; hi: string }) {
  return (
    <>
      <p
        className="lang-en mt-4 leading-relaxed"
        style={{ color: "rgba(26,34,56,0.9)" }}
      >
        {en}
      </p>
      <p
        className="lang-hi mt-2 leading-relaxed"
        style={{ color: "rgba(26,34,56,0.6)" }}
      >
        {hi}
      </p>
    </>
  );
}

export function Callout({
  tone = "info",
  title,
  titleHi,
  body,
  bodyHi,
}: {
  tone?: "info" | "warn" | "good";
  title: string;
  titleHi?: string;
  body: string;
  bodyHi?: string;
}) {
  const palette = {
    info: { border: "rgba(13,148,136,0.3)", bg: "rgba(13,148,136,0.06)" },
    warn: { border: "rgba(249,112,98,0.35)", bg: "rgba(249,112,98,0.06)" },
    good: { border: "rgba(244,201,93,0.5)", bg: "rgba(244,201,93,0.12)" },
  }[tone];
  return (
    <div
      className="mt-6 rounded-2xl border-l-4 p-4 md:p-5"
      style={{ borderColor: palette.border, background: palette.bg }}
    >
      <div className="lang-en font-semibold" style={{ color: "var(--ink)" }}>
        {title}
      </div>
      {titleHi && (
        <div
          className="lang-hi mt-0.5 text-sm font-semibold"
          style={{ color: "rgba(26,34,56,0.65)" }}
        >
          {titleHi}
        </div>
      )}
      <p
        className="lang-en mt-2 leading-relaxed"
        style={{ color: "rgba(26,34,56,0.85)" }}
      >
        {body}
      </p>
      {bodyHi && (
        <p
          className="lang-hi mt-1 text-sm leading-relaxed"
          style={{ color: "rgba(26,34,56,0.6)" }}
        >
          {bodyHi}
        </p>
      )}
    </div>
  );
}

/**
 * Lesson-scoped free-form bilingual pair for inline use inside
 * callouts, lists or anywhere the stock components don't fit.
 * Emits two spans with the correct classes; caller controls layout.
 */
export function T({ en, hi }: { en: string; hi: string }) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-hi"> {hi}</span>
    </>
  );
}
