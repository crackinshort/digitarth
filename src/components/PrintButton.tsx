"use client";

/**
 * "Download PDF" button for lesson pages.
 *
 * Calls window.print(), which opens the browser's native print dialog.
 * From there the user picks "Save as PDF" to get a PDF file. We call it
 * "Download" because that is the outcome the user is after; the browser's
 * own dialog handles the mechanics.
 *
 * Paired with print-specific CSS in globals.css that forces the Digitarth
 * palette to render in the saved PDF (-webkit-print-color-adjust: exact).
 */
export default function PrintButton({
  label = "Download PDF",
  labelHi = "PDF download karein",
}: {
  label?: string;
  labelHi?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-sm bg-white"
      style={{ borderColor: "rgba(26,34,56,0.2)", color: "var(--ink)" }}
      aria-label={label}
    >
      <span aria-hidden>⬇️</span>
      <span className="lang-en">{label}</span>
      <span className="lang-hi">PDF डाउनलोड करें</span>
      <span
        className="hidden sm:inline lang-en"
        style={{ color: "rgba(26,34,56,0.5)" }}
      >
        · {labelHi}
      </span>
    </button>
  );
}
