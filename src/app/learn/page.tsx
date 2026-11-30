import type { Metadata } from "next";
import Link from "next/link";
import { tracks, articlesByTrack } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Learn — Digitarth Foundation",
  description:
    "Free, bilingual (Hindi + English) lessons on digital literacy, AI, and safe online life — for every Bhartiya.",
};

const colorMap = {
  coral: { bg: "var(--coral)", soft: "rgba(249,112,98,0.08)" },
  teal: { bg: "var(--teal)", soft: "rgba(13,148,136,0.08)" },
  mustard: { bg: "var(--mustard)", soft: "rgba(244,201,93,0.14)" },
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div
        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
        style={{
          borderColor: "rgba(26,34,56,0.15)",
          background: "rgba(13,148,136,0.08)",
          color: "var(--teal-700)",
        }}
      >
        <span>●</span> Learn · सीखें
      </div>

      <h1
        className="mt-4 text-4xl md:text-6xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        Free lessons.
        <br />
        <span style={{ color: "var(--coral)" }}>हिन्दी + English.</span>
      </h1>

      <p className="mt-4 max-w-2xl text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        Short reads, downloadable PDFs, WhatsApp-shareable. No login, no ads, no data collected.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          छोटे पाठ, डाउनलोड करने योग्य PDF, WhatsApp पर शेयर करने योग्य। कोई लॉगिन नहीं, कोई विज्ञापन नहीं।
        </span>
      </p>

      {/* Three tracks */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {tracks.map((t) => {
          const c = colorMap[t.color];
          const count = articlesByTrack(t.key).length;
          return (
            <Link
              key={t.key}
              href={`#${t.key}`}
              className="group rounded-3xl border-2 p-6 transition hover:-translate-y-0.5"
              style={{
                borderColor: "rgba(26,34,56,0.1)",
                background: c.soft,
              }}
            >
              <div
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                style={{ background: c.bg, color: "#fff" }}
              >
                {t.icon}
              </div>
              <h2
                className="mt-4 text-xl font-bold"
                style={{ color: "var(--ink)" }}
              >
                {t.name.en}
                <span className="block text-sm font-normal mt-0.5" style={{ color: "rgba(26,34,56,0.65)" }}>
                  {t.name.hi}
                </span>
              </h2>
              <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                {t.tagline.en}
              </p>
              <p className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.55)" }}>
                {t.tagline.hi}
              </p>
              <div
                className="mt-4 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--ink)", opacity: 0.6 }}
              >
                {t.audience}
              </div>
              <div
                className="mt-3 text-sm font-semibold"
                style={{ color: c.bg }}
              >
                {count} lesson{count === 1 ? "" : "s"} →
              </div>
            </Link>
          );
        })}
      </div>

      {/* Track sections with articles */}
      {tracks.map((t) => {
        const c = colorMap[t.color];
        const list = articlesByTrack(t.key);
        return (
          <section key={t.key} id={t.key} className="mt-20 scroll-mt-20">
            <div className="flex items-end justify-between flex-wrap gap-3 border-b-2 pb-4"
              style={{ borderColor: c.bg }}
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: c.bg }}
                >
                  {t.icon} Track
                </div>
                <h2 className="text-3xl font-bold mt-1" style={{ color: "var(--ink)" }}>
                  {t.name.en} · {t.name.hi}
                </h2>
              </div>
              <div className="text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>
                {t.audience}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {list.map((a) => (
                <Link
                  key={a.slug}
                  href={a.status === "published" ? `/learn/${a.slug}` : `/learn/${a.slug}`}
                  className="group rounded-2xl border p-5 transition hover:shadow-sm bg-white"
                  style={{ borderColor: "rgba(26,34,56,0.1)" }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-lg leading-snug" style={{ color: "var(--ink)" }}>
                      {a.title.en}
                      <span className="block text-sm font-normal mt-0.5" style={{ color: "rgba(26,34,56,0.65)" }}>
                        {a.title.hi}
                      </span>
                    </h3>
                    {a.status === "coming-soon" && (
                      <span
                        className="shrink-0 text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: "rgba(244,201,93,0.25)", color: "#8a6a10" }}
                      >
                        Coming soon
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                    {a.summary.en}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs" style={{ color: "rgba(26,34,56,0.55)" }}>
                    <span>⏱ {a.readingMinutes} min read</span>
                    <span>·</span>
                    <span>{a.tags.slice(0, 2).join(" · ")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {/* Footer note */}
      <div
        className="mt-20 rounded-2xl border p-6"
        style={{
          borderColor: "rgba(26,34,56,0.1)",
          background: "rgba(13,148,136,0.05)",
        }}
      >
        <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
          A note on our content · हमारी सामग्री के बारे में
        </div>
        <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          Lessons are authored by the Digitarth team with references to NCERT, MeitY, IndiaAI,
          NPCI, RBI, UNESCO and I4C materials. We welcome subject-matter reviewers — teachers,
          cyber-safety trainers, AI practitioners.{" "}
          <Link href="/volunteer" style={{ color: "var(--coral)", textDecoration: "underline" }}>
            Volunteer to review →
          </Link>
        </p>
      </div>
    </div>
  );
}
