"use client";

import { useState } from "react";

export default function CopyButton({
  text,
  label = "Copy",
  labelHi = "Copy करें",
}: {
  text: string;
  label?: string;
  labelHi?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Older browsers / restricted contexts  -  fall back to a textarea trick.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Give up silently  -  the raw text is still visible to the user
      }
      document.body.removeChild(ta);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="no-print inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:shadow-sm"
      style={{ background: copied ? "var(--teal)" : "var(--coral)" }}
      aria-live="polite"
    >
      <span aria-hidden>{copied ? "✓" : "📋"}</span>
      {copied ? `Copied · कॉपी हो गया` : `${label} · ${labelHi}`}
    </button>
  );
}
