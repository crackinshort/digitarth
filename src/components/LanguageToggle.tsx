"use client";

import { useEffect, useState } from "react";

type Lang = "en" | "hi";

/**
 * Two-option language toggle rendered inside the site header.
 *
 * Writes the user's choice to localStorage (key: "digitarth-lang") AND
 * to `data-lang` on <html>. The initial value is applied before React
 * hydration by the inline <script> in layout.tsx so there is no flash
 * of wrong-language content on page load.
 *
 * CSS in globals.css reads `html[data-lang="..."]` and shows / hides
 * .lang-en and .lang-hi spans accordingly, so no re-render is needed
 * for the content switch itself  -  only the active-pill UI updates.
 *
 * A legacy "both" value saved by earlier versions is migrated to "en"
 * on first load.
 */
export default function LanguageToggle() {
  const [lang, setLang] = useState<Lang>("en");

  // After hydration, sync the UI state with whatever the pre-hydration
  // script wrote onto <html>. If a stale "both" value is present (from
  // a previous version), normalise it to "en".
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-lang");
    if (current === "en" || current === "hi") {
      setLang(current);
    } else {
      document.documentElement.setAttribute("data-lang", "en");
      try {
        localStorage.setItem("digitarth-lang", "en");
      } catch {
        // Storage disabled; ignore.
      }
    }
  }, []);

  const choose = (next: Lang) => {
    setLang(next);
    document.documentElement.setAttribute("data-lang", next);
    try {
      localStorage.setItem("digitarth-lang", next);
    } catch {
      // Storage disabled (private mode); choice still applies for this page.
    }
  };

  const pill = (value: Lang, label: React.ReactNode, ariaLabel: string) => {
    const active = lang === value;
    return (
      <button
        type="button"
        onClick={() => choose(value)}
        aria-pressed={active}
        aria-label={ariaLabel}
        className="rounded-full px-3 py-1 text-xs font-semibold transition"
        style={{
          background: active ? "var(--teal)" : "transparent",
          color: active ? "#fff" : "var(--ink)",
          minWidth: 36,
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      role="group"
      aria-label="Content language"
      className="inline-flex items-center gap-0.5 rounded-full border p-0.5"
      style={{ borderColor: "rgba(26,34,56,0.15)", background: "#fff" }}
    >
      {pill("en", "EN", "English only")}
      {pill("hi", <span className="font-noto-deva">हिन्दी</span>, "Hindi only")}
    </div>
  );
}
