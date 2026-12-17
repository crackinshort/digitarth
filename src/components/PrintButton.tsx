"use client";

export default function PrintButton({
  label = "Print / Save as PDF",
  labelHi = "Print करें / PDF में save करें",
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
      <span aria-hidden>🖨️</span> {label}
      <span className="hidden sm:inline" style={{ color: "rgba(26,34,56,0.5)" }}>
        · {labelHi}
      </span>
    </button>
  );
}
