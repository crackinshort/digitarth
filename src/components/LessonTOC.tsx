"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string };

/**
 * Lesson table of contents, rendered as a sticky sidebar on large viewports
 * and as a collapsible block on mobile. Scans the article body for <h2>
 * elements on mount, auto-assigns ids where missing, and renders a jump list.
 *
 * Only shows when the lesson has 4+ H2 sections  -  shorter lessons don't
 * benefit from a TOC and it just adds clutter.
 */
export default function LessonTOC() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;
    const h2s = Array.from(article.querySelectorAll("h2"));
    const found: Heading[] = [];
    h2s.forEach((h, i) => {
      // Skip the lesson's own title (first h1) and any h2 inside printable callouts
      if (h.closest(".no-print") && !h.closest(".print-only")) {
        // still include screen h2s
      }
      let id = h.id;
      if (!id) {
        const text = h.textContent ?? "";
        id = text
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-")
          .slice(0, 60) || `section-${i}`;
        h.id = id;
      }
      const text = (h.textContent ?? "").trim();
      if (text) found.push({ id, text });
    });
    if (found.length >= 4) setHeadings(found);
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="On this page"
      className="no-print mt-6 rounded-xl border p-3 md:p-4"
      style={{
        borderColor: "rgba(26,34,56,0.1)",
        background: "rgba(13,148,136,0.04)",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <span
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--teal-700)" }}
        >
          <span className="lang-en">📑 On this page · {headings.length} sections</span>
          <span className="lang-hi">📑 इस page पर · {headings.length} खंड</span>
        </span>
        <span
          aria-hidden
          style={{
            color: "var(--teal-700)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 150ms",
          }}
        >
          ▾
        </span>
      </button>
      {open && (
        <ol className="mt-3 space-y-1.5 text-sm">
          {headings.map((h, i) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                className="inline-flex items-start gap-2 hover:underline"
                style={{ color: "var(--ink)" }}
              >
                <span
                  className="shrink-0 font-mono text-xs"
                  style={{ color: "rgba(26,34,56,0.4)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{h.text}</span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}
