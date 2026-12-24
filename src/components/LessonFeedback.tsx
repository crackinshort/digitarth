"use client";

import { useEffect, useState } from "react";

type Verdict = "up" | "down" | null;

/**
 * Private, device-local lesson feedback widget.
 *
 * Stores the verdict in localStorage under `digitarth-feedback-<slug>` so
 * the same person isn't prompted again on the same device. Nothing leaves
 * the browser  -  no network request, no analytics call  -  matching the
 * site's "no data collected" privacy promise.
 *
 * The signal is useful to the reader themselves (they can see they marked
 * the lesson) and  -  when we ever ship a server-backed version  -  the
 * localStorage key lets us import existing votes without re-prompting.
 */
export default function LessonFeedback({ slug }: { slug: string }) {
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`digitarth-feedback-${slug}`);
      if (stored === "up" || stored === "down") setVerdict(stored);
    } catch {
      // Storage disabled; fall through.
    }
    setHydrated(true);
  }, [slug]);

  const pick = (v: Verdict) => {
    setVerdict(v);
    if (v) {
      try {
        localStorage.setItem(`digitarth-feedback-${slug}`, v);
      } catch {
        // Ignore  -  the in-memory state still updates this view.
      }
    }
  };

  if (!hydrated) return null;

  return (
    <div
      className="no-print mt-8 rounded-xl border p-4 text-sm"
      style={{
        borderColor: "rgba(26,34,56,0.1)",
        background: "rgba(13,148,136,0.03)",
      }}
    >
      {verdict ? (
        <div className="flex items-center justify-between gap-3">
          <span style={{ color: "rgba(26,34,56,0.75)" }}>
            {verdict === "up" ? (
              <>
                <span className="lang-en">👍 Thanks  -  glad this helped.</span>
                <span className="lang-hi">👍 धन्यवाद  -  खुशी हुई यह उपयोगी रहा।</span>
              </>
            ) : (
              <>
                <span className="lang-en">👎 Noted  -  we&rsquo;ll keep improving it.</span>
                <span className="lang-hi">👎 ठीक है  -  हम इसे बेहतर करते रहेंगे।</span>
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => pick(null)}
            className="text-xs underline"
            style={{ color: "rgba(26,34,56,0.55)" }}
          >
            <span className="lang-en">Change</span>
            <span className="lang-hi">बदलें</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span style={{ color: "rgba(26,34,56,0.75)" }}>
            <span className="lang-en">Was this lesson helpful?</span>
            <span className="lang-hi">क्या यह पाठ सहायक था?</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => pick("up")}
              className="rounded-full px-3 py-1.5 text-sm border transition"
              style={{
                borderColor: "rgba(13,148,136,0.3)",
                background: "#fff",
                color: "var(--teal-700)",
                minWidth: 44,
              }}
              aria-label="Yes, helpful"
            >
              👍
            </button>
            <button
              type="button"
              onClick={() => pick("down")}
              className="rounded-full px-3 py-1.5 text-sm border transition"
              style={{
                borderColor: "rgba(249,112,98,0.3)",
                background: "#fff",
                color: "var(--coral)",
                minWidth: 44,
              }}
              aria-label="No, not helpful"
            >
              👎
            </button>
          </div>
          <div className="basis-full text-xs" style={{ color: "rgba(26,34,56,0.5)" }}>
            <span className="lang-en">Stays on your device. Nothing is sent anywhere.</span>
            <span className="lang-hi">आपके device पर रहता है। कहीं नहीं भेजा जाता।</span>
          </div>
        </div>
      )}
    </div>
  );
}
