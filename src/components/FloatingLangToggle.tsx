"use client";

import { useEffect, useState } from "react";

type Lang = "en" | "hi";

/**
 * Compact floating language toggle for long-form pages (lessons).
 * Fixed to bottom-right, uses the same <html data-lang="..."> contract and
 * the same `digitarth-lang` localStorage key as the header's LanguageToggle,
 * so toggling here persists across pages and stays in sync with the header.
 *
 * Shown only on viewports <= 1536px where the header toggle may not be
 * visible while reading  -  rendered always but with pointer-events: none
 * behind a 44px tap target. Hidden on print via a @media print rule.
 */
export default function FloatingLangToggle() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-lang");
    if (current === "en" || current === "hi") setLang(current);
  }, []);

  const choose = (next: Lang) => {
    setLang(next);
    document.documentElement.setAttribute("data-lang", next);
    try {
      localStorage.setItem("digitarth-lang", next);
    } catch {
      // Storage disabled; this-page-only switch still applies.
    }
  };

  return (
    <div
      role="group"
      aria-label="Content language"
      className="fixed z-40 inline-flex items-center gap-0.5 rounded-full border p-0.5 shadow-md print:hidden"
      style={{
        borderColor: "rgba(26,34,56,0.15)",
        background: "#fff",
        bottom: "1rem",
        right: "1rem",
      }}
    >
      <button
        type="button"
        onClick={() => choose("en")}
        aria-pressed={lang === "en"}
        aria-label="English only"
        className="rounded-full text-xs font-semibold transition"
        style={{
          background: lang === "en" ? "var(--teal)" : "transparent",
          color: lang === "en" ? "#fff" : "var(--ink)",
          minWidth: 44,
          minHeight: 36,
          padding: "0.25rem 0.75rem",
        }}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => choose("hi")}
        aria-pressed={lang === "hi"}
        aria-label="Hindi only"
        className="rounded-full text-xs font-semibold transition font-noto-deva"
        style={{
          background: lang === "hi" ? "var(--teal)" : "transparent",
          color: lang === "hi" ? "#fff" : "var(--ink)",
          minWidth: 44,
          minHeight: 36,
          padding: "0.25rem 0.75rem",
        }}
      >
        हिन्दी
      </button>
    </div>
  );
}
