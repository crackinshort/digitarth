"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ALL_AUDIENCES,
  ALL_TOPICS,
  tracks,
  type Article,
  type Audience,
  type Topic,
  levelMeta,
  daysSince,
  NEW_WINDOW_DAYS,
} from "@/lib/learn";

type Props = {
  articles: Article[];
  // The default (no-filter) rendered children  -  the tracks grid, per-track lists, etc.
  children: React.ReactNode;
};

const colorMap = {
  coral: { bg: "var(--coral)", soft: "rgba(249,112,98,0.08)" },
  teal: { bg: "var(--teal)", soft: "rgba(13,148,136,0.08)" },
  mustard: { bg: "var(--mustard)", soft: "rgba(244,201,93,0.14)" },
} as const;

export default function LearnFilter({ articles, children }: Props) {
  const [audience, setAudience] = useState<Audience | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [query, setQuery] = useState("");

  const anyFilter = audience !== null || topic !== null || query.trim().length > 0;

  const filtered = useMemo(() => {
    if (!anyFilter) return [];
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (audience && !a.audiences.includes(audience)) return false;
      if (topic && !a.topics.includes(topic)) return false;
      if (q) {
        const hay = (
          a.title.en +
          " " +
          a.title.hi +
          " " +
          a.title.roman +
          " " +
          a.summary.en +
          " " +
          a.summary.hi +
          " " +
          a.tags.join(" ")
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [anyFilter, articles, audience, topic, query]);

  function clearAll() {
    setAudience(null);
    setTopic(null);
    setQuery("");
  }

  return (
    <div>
      {/* Filter bar */}
      <div
        className="mt-10 rounded-2xl border p-4 md:p-5"
        style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
      >
        <div className="flex flex-col md:flex-row md:items-start md:gap-6 gap-4">
          <div className="min-w-0 md:flex-1">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "rgba(26,34,56,0.55)" }}>
              <span className="lang-en">For whom</span>
              <span className="lang-hi">किसके लिए</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {ALL_AUDIENCES.map((a) => {
                const active = audience === a;
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAudience(active ? null : a)}
                    className="rounded-full px-3 py-1 text-xs font-semibold border transition"
                    style={{
                      borderColor: active ? "var(--teal)" : "rgba(26,34,56,0.15)",
                      background: active ? "var(--teal)" : "#fff",
                      color: active ? "#fff" : "var(--ink)",
                    }}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 md:flex-1">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "rgba(26,34,56,0.55)" }}>
              <span className="lang-en">About what</span>
              <span className="lang-hi">किस बारे में</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {ALL_TOPICS.map((t) => {
                const active = topic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(active ? null : t)}
                    className="rounded-full px-3 py-1 text-xs font-semibold border transition"
                    style={{
                      borderColor: active ? "var(--coral)" : "rgba(26,34,56,0.15)",
                      background: active ? "var(--coral)" : "#fff",
                      color: active ? "#fff" : "var(--ink)",
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons / पाठ खोजें…"
            className="flex-1 rounded-xl border px-4 py-2 text-base outline-none focus:ring-2"
            style={{
              borderColor: "rgba(26,34,56,0.15)",
              background: "#fff",
              color: "var(--ink)",
            }}
          />
          {anyFilter && (
            <button
              type="button"
              onClick={clearAll}
              className="shrink-0 rounded-xl px-3 py-2 text-sm font-semibold"
              style={{ background: "rgba(26,34,56,0.06)", color: "var(--ink)" }}
            >
              <span className="lang-en">Clear</span>
              <span className="lang-hi">साफ़ करें</span>
            </button>
          )}
        </div>
      </div>

      {/* Results or default content */}
      {anyFilter ? (
        <FilteredList articles={filtered} total={articles.length} onClear={clearAll} />
      ) : (
        children
      )}
    </div>
  );
}

function FilteredList({
  articles,
  total,
  onClear,
}: {
  articles: Article[];
  total: number;
  onClear: () => void;
}) {
  return (
    <section className="mt-10">
      <div className="flex items-baseline justify-between gap-3 flex-wrap border-b pb-3" style={{ borderColor: "rgba(26,34,56,0.1)" }}>
        <h2 className="text-2xl font-bold" style={{ color: "var(--ink)" }}>
          <span className="lang-en">
            {articles.length} of {total} lessons
          </span>
          <span className="lang-hi">
            {total} में से {articles.length} पाठ
          </span>
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-semibold"
          style={{ color: "var(--teal-700)" }}
        >
          <span className="lang-en">← Back to all tracks</span>
          <span className="lang-hi">← सभी tracks पर लौटें</span>
        </button>
      </div>

      {articles.length === 0 ? (
        <div
          className="mt-6 rounded-2xl border p-8 text-center"
          style={{ borderColor: "rgba(26,34,56,0.1)", background: "rgba(249,112,98,0.04)" }}
        >
          <div className="text-4xl">🔎</div>
          <p className="mt-3 text-base" style={{ color: "rgba(26,34,56,0.8)" }}>
            <span className="lang-en">
              No lesson matches these filters yet. Try removing one, or come back soon  -  we add new lessons every few weeks.
            </span>
            <span className="lang-hi">
              इन filter से मेल खाने वाला अभी कोई पाठ नहीं है। एक filter हटाकर देखें, या जल्द आइए  -  हम हर कुछ हफ़्तों में नए पाठ जोड़ते हैं।
            </span>
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {articles.map((a) => {
            const t = tracks.find((tk) => tk.key === a.track)!;
            const c = colorMap[t.color];
            const lv = levelMeta[a.level];
            const lvc = colorMap[lv.color];
            return (
              <Link
                key={a.slug}
                href={`/learn/${a.slug}`}
                className="group rounded-2xl border p-5 bg-white transition hover:shadow-sm"
                style={{ borderColor: "rgba(26,34,56,0.1)" }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: c.bg }}>
                  <span>{t.icon}</span>
                  <span className="lang-en">{t.name.en}</span>
                  <span className="lang-hi">{t.name.hi}</span>
                </div>
                <div className="mt-2 flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-lg leading-snug" style={{ color: "var(--ink)" }}>
                    <span className="lang-en">{a.title.en}</span>
                    <span className="lang-hi">{a.title.hi}</span>
                  </h3>
                  {a.status === "published" && daysSince(a.publishedISO) <= NEW_WINDOW_DAYS && (
                    <span
                      className="shrink-0 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider"
                      style={{ background: "var(--coral)", color: "#fff" }}
                    >
                      <span className="lang-en">New</span>
                      <span className="lang-hi">नया</span>
                    </span>
                  )}
                </div>
                <p className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                  {a.summary.en}
                </p>
                <p className="lang-hi mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                  {a.summary.hi}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs" style={{ color: "rgba(26,34,56,0.55)" }}>
                  <span
                    className="inline-flex items-center rounded-full px-2 py-0.5 font-semibold"
                    style={{ background: lvc.soft, color: lvc.bg }}
                  >
                    <span className="lang-en">{lv.label.en}</span>
                    <span className="lang-hi">{lv.label.hi}</span>
                  </span>
                  <span>·</span>
                  <span>
                    {a.outcome ? (
                      <>
                        <span className="lang-en">⏱ {a.readingMinutes} min · {a.outcome.en}</span>
                        <span className="lang-hi">⏱ {a.readingMinutes} मिनट · {a.outcome.hi}</span>
                      </>
                    ) : (
                      <>
                        <span className="lang-en">⏱ {a.readingMinutes} min</span>
                        <span className="lang-hi">⏱ {a.readingMinutes} मिनट</span>
                      </>
                    )}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
