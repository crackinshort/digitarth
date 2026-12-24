import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  articles,
  getArticle,
  trackMeta,
  levelMeta,
  articlesByTrack,
  daysSince,
  RECENTLY_UPDATED_WINDOW_DAYS,
} from "@/lib/learn";
import { getLessonBody } from "@/content/lessons";
import { getWorksheet } from "@/content/worksheets";
import PrintButton from "@/components/PrintButton";
import PrintDocHeader from "@/components/PrintDocHeader";
import FloatingLangToggle from "@/components/FloatingLangToggle";
import LessonTOC from "@/components/LessonTOC";
import LessonFeedback from "@/components/LessonFeedback";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Lesson not found" };
  return {
    title: `${a.title.en} · ${a.title.hi}`,
    description: a.summary.en,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const t = trackMeta(article.track);
  const Body = getLessonBody(article.slug);
  const isComingSoon = article.status === "coming-soon" || !Body;
  const worksheet = getWorksheet(article.slug);

  return (
    <article className="lesson-article mx-auto max-w-3xl px-4 py-12">
      <PrintDocHeader
        path={`/learn/${article.slug}`}
        updated={article.updatedISO}
        tag={`${t.name.en} · Learn series`}
      />

      <Link
        href="/learn"
        className="no-print text-sm"
        style={{ color: "var(--teal-700)" }}
      >
        <span className="lang-en">← Back to Learn</span>
        <span className="lang-hi">← सीखें पर वापस</span>
      </Link>

      <div className="mt-6">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: "rgba(26,34,56,0.15)",
            color: "var(--ink)",
          }}
        >
          <span>{t.icon}</span>
          <span className="lang-en">{t.name.en}</span>
          <span className="lang-hi">{t.name.hi}</span>
        </div>

        <h1
          className="lang-en mt-4 text-3xl md:text-5xl font-bold tracking-tight"
          style={{ color: "var(--ink)" }}
        >
          {article.title.en}
        </h1>
        <h1
          className="lang-hi mt-4 text-3xl md:text-5xl font-bold tracking-tight"
          style={{ color: "var(--ink)" }}
        >
          {article.title.hi}
        </h1>
        <h2
          className="lang-en mt-2 text-2xl md:text-3xl font-semibold"
          style={{ color: "var(--teal-700)" }}
        >
          {article.title.hi}
          <span
            className="block text-base font-normal mt-1"
            style={{ color: "rgba(26,34,56,0.55)" }}
          >
            {article.title.roman}
          </span>
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs"
          style={{ color: "rgba(26,34,56,0.6)" }}
        >
          {(() => {
            const lv = levelMeta[article.level];
            const lvSoft =
              lv.color === "teal"
                ? "rgba(13,148,136,0.1)"
                : lv.color === "coral"
                  ? "rgba(249,112,98,0.1)"
                  : "rgba(244,201,93,0.2)";
            const lvFg =
              lv.color === "teal"
                ? "var(--teal-700)"
                : lv.color === "coral"
                  ? "var(--coral)"
                  : "#8a6a10";
            return (
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 font-semibold"
                style={{ background: lvSoft, color: lvFg }}
              >
                <span className="lang-en">{lv.label.en}</span>
                <span className="lang-hi">{lv.label.hi}</span>
              </span>
            );
          })()}
          <span>
            <span className="lang-en">⏱ {article.readingMinutes} min read</span>
            <span className="lang-hi">⏱ {article.readingMinutes} मिनट</span>
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1.5">
            {daysSince(article.updatedISO) <= RECENTLY_UPDATED_WINDOW_DAYS && (
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: "#2ecc71" }}
                title="Recently updated"
              />
            )}
            <span className="lang-en">Updated {article.updatedISO}</span>
            <span className="lang-hi">अद्यतन {article.updatedISO}</span>
          </span>
          {article.reviewedBy && (
            <>
              <span>·</span>
              <span>
                <span className="lang-en">Reviewed by {article.reviewedBy}</span>
                <span className="lang-hi">समीक्षक: {article.reviewedBy}</span>
              </span>
            </>
          )}
        </div>

        {article.prerequisite && (() => {
          const pre = getArticle(article.prerequisite);
          if (!pre) return null;
          return (
            <div
              className="mt-4 rounded-xl border-l-4 px-4 py-3 text-sm"
              style={{
                background: "rgba(13,148,136,0.06)",
                borderColor: "var(--teal)",
                color: "rgba(26,34,56,0.85)",
              }}
            >
              <span className="lang-en">
                📘 Read first: <Link href={`/learn/${pre.slug}`} className="font-semibold underline" style={{ color: "var(--teal-700)" }}>{pre.title.en}</Link>
              </span>
              <span className="lang-hi">
                📘 पहले पढ़ें: <Link href={`/learn/${pre.slug}`} className="font-semibold underline" style={{ color: "var(--teal-700)" }}>{pre.title.hi}</Link>
              </span>
            </div>
          );
        })()}

        {article.status === "published" && (
          <div className="mt-4">
            <PrintButton />
          </div>
        )}
      </div>

      <p className="lang-en mt-6 text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.85)" }}>
        {article.summary.en}
      </p>
      <p className="lang-hi mt-2 text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.65)" }}>
        {article.summary.hi}
      </p>

      {isComingSoon ? (
        <div
          className="mt-10 rounded-3xl border-2 p-8 text-center"
          style={{
            borderColor: "rgba(244,201,93,0.5)",
            background: "rgba(244,201,93,0.12)",
          }}
        >
          <div className="text-4xl">✍️</div>
          <div className="lang-en mt-3 text-xl font-bold" style={{ color: "var(--ink)" }}>
            Lesson in writing
          </div>
          <div className="lang-hi mt-3 text-xl font-bold" style={{ color: "var(--ink)" }}>
            पाठ लिखा जा रहा है
          </div>
          <div className="lang-hi mt-1 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
            जल्द ही उपलब्ध
          </div>
          <p className="lang-en mt-4 text-sm max-w-md mx-auto" style={{ color: "rgba(26,34,56,0.7)" }}>
            This lesson is being written by the Digitarth team. Check back soon, or{" "}
            <Link href="/volunteer" style={{ color: "var(--coral)", textDecoration: "underline" }}>
              volunteer
            </Link>{" "}
            to help review it.
          </p>
          <p className="lang-hi mt-4 text-sm max-w-md mx-auto" style={{ color: "rgba(26,34,56,0.7)" }}>
            यह पाठ Digitarth टीम लिख रही है। जल्द ही देखें, या इसे{" "}
            <Link href="/volunteer" style={{ color: "var(--coral)", textDecoration: "underline" }}>
              volunteer
            </Link>{" "}
            के रूप में review करें।
          </p>
        </div>
      ) : (
        <>
          <LessonTOC />
          <div className="mt-2">{Body && <Body />}</div>
        </>
      )}

      {/* Matching teacher worksheet callout (screen only) */}
      {worksheet && !isComingSoon && (
        <div
          className="no-print mt-12 rounded-2xl border-2 p-6"
          style={{
            borderColor: "rgba(244,201,93,0.5)",
            background: "rgba(244,201,93,0.08)",
          }}
        >
          <div className="flex items-start gap-4 flex-wrap">
            <div className="text-3xl">📝</div>
            <div className="flex-1 min-w-0">
              <div
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "#8a6a10" }}
              >
                <span className="lang-en">For Educators</span>
                <span className="lang-hi">शिक्षकों के लिए</span>
              </div>
              <h3
                className="lang-en mt-1 text-xl font-bold"
                style={{ color: "var(--ink)" }}
              >
                {worksheet.title.en}
              </h3>
              <h3
                className="lang-hi mt-1 text-xl font-bold"
                style={{ color: "var(--ink)" }}
              >
                {worksheet.title.hi}
              </h3>
              <p
                className="lang-en mt-1 text-sm"
                style={{ color: "rgba(26,34,56,0.7)" }}
              >
                Print-ready classroom worksheet &middot; {worksheet.classLevel} &middot; {worksheet.duration}
                &middot; {worksheet.blanks.length} fill-in-the-blanks + {worksheet.mcq.length} MCQs
                + {worksheet.short.length} short-answer + teacher&apos;s answer key.
              </p>
              <p
                className="lang-hi mt-1 text-sm"
                style={{ color: "rgba(26,34,56,0.7)" }}
              >
                Print-ready कक्षा worksheet &middot; {worksheet.classLevel} &middot; {worksheet.duration}
                &middot; {worksheet.blanks.length} खाली जगह + {worksheet.mcq.length} MCQ
                + {worksheet.short.length} लघु-उत्तर + शिक्षक की उत्तर कुंजी।
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href={`/share/worksheets/${worksheet.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium text-white"
                  style={{ background: "var(--teal)" }}
                >
                  <span className="lang-en">Download the teacher worksheet →</span>
                  <span className="lang-hi">शिक्षक worksheet download करें →</span>
                </Link>
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm"
                  style={{ borderColor: "rgba(26,34,56,0.2)", color: "var(--ink)" }}
                >
                  <span className="lang-en">All classroom downloads</span>
                  <span className="lang-hi">सभी कक्षा downloads</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sources */}
      {article.sources.length > 0 && (
        <div className="mt-12 pt-6 border-t" style={{ borderColor: "rgba(26,34,56,0.1)" }}>
          <h3 className="text-sm font-bold uppercase tracking-wider"
            style={{ color: "rgba(26,34,56,0.6)" }}
          >
            <span className="lang-en">Sources</span>
            <span className="lang-hi">स्रोत</span>
          </h3>
          <ul className="mt-3 space-y-1 text-sm">
            {article.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--teal-700)", textDecoration: "underline" }}
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Teach one person  -  pre-filled WhatsApp share */}
      {article.status === "published" && (
        <div
          className="no-print mt-10 rounded-2xl border-2 p-5 md:p-6"
          style={{
            borderColor: "rgba(249,112,98,0.35)",
            background: "rgba(249,112,98,0.05)",
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="min-w-0 md:flex-1">
              <div
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--coral)" }}
              >
                <span className="lang-en">💛 Teach one person this week</span>
                <span className="lang-hi">💛 इस हफ़्ते एक को सिखाएँ</span>
              </div>
              <p
                className="mt-1 text-base"
                style={{ color: "var(--ink)" }}
              >
                <span className="lang-en">
                  Share this lesson with a parent, a neighbour, or a colleague who needs it today.
                </span>
                <span className="lang-hi">
                  किसी माता-पिता, पड़ोसी या सहकर्मी को भेजें जिन्हें आज इसकी ज़रूरत है।
                </span>
              </p>
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `${article.title.en} · ${article.title.hi}\n\n${article.summary.en}\n\nhttps://digitarth.in/learn/${article.slug}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              style={{ background: "#25D366", minHeight: 44 }}
            >
              <span className="lang-en">Send on WhatsApp</span>
              <span className="lang-hi">WhatsApp पर भेजें</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      )}

      {/* Private, on-device lesson feedback */}
      {article.status === "published" && <LessonFeedback slug={article.slug} />}

      {/* Keep learning  -  Next in this track + Pair this with */}
      {(() => {
        const trackList = articlesByTrack(article.track).filter(
          (a) => a.status === "published" && a.slug !== article.slug
        );
        const idx = trackList.findIndex(
          (a) => a.slug === article.slug
        );
        // Prefer the next published article in the same track;
        // fall back to the first other article in that track.
        const next = trackList[idx + 1] ?? trackList[0] ?? null;
        const pairSlugs = (article.pairs ?? []).filter(
          (s) => s !== article.slug && s !== next?.slug
        );
        const pair = pairSlugs
          .map((s) => getArticle(s))
          .find((a) => a && a.status === "published") ?? null;
        if (!next && !pair) return null;
        return (
          <div className="no-print mt-12 border-t pt-8" style={{ borderColor: "rgba(26,34,56,0.1)" }}>
            <div
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: "var(--teal-700)" }}
            >
              <span className="lang-en">Keep learning</span>
              <span className="lang-hi">सीखते रहें</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {next && (
                <Link
                  href={`/learn/${next.slug}`}
                  className="group rounded-2xl border p-5 bg-white transition hover:-translate-y-0.5 hover:shadow-sm"
                  style={{ borderColor: "rgba(26,34,56,0.1)" }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--teal-700)" }}>
                    <span className="lang-en">Next in this track →</span>
                    <span className="lang-hi">इस track में अगला →</span>
                  </div>
                  <h3 className="mt-2 font-bold text-lg leading-snug" style={{ color: "var(--ink)" }}>
                    <span className="lang-en">{next.title.en}</span>
                    <span className="lang-hi">{next.title.hi}</span>
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
                    <span className="lang-en">⏱ {next.readingMinutes} min{next.outcome ? ` · ${next.outcome.en}` : ""}</span>
                    <span className="lang-hi">⏱ {next.readingMinutes} मिनट{next.outcome ? ` · ${next.outcome.hi}` : ""}</span>
                  </p>
                </Link>
              )}
              {pair && (
                <Link
                  href={`/learn/${pair.slug}`}
                  className="group rounded-2xl border p-5 bg-white transition hover:-translate-y-0.5 hover:shadow-sm"
                  style={{ borderColor: "rgba(26,34,56,0.1)" }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
                    <span className="lang-en">Pair this with →</span>
                    <span className="lang-hi">इसके साथ पढ़ें →</span>
                  </div>
                  <h3 className="mt-2 font-bold text-lg leading-snug" style={{ color: "var(--ink)" }}>
                    <span className="lang-en">{pair.title.en}</span>
                    <span className="lang-hi">{pair.title.hi}</span>
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
                    <span className="lang-en">⏱ {pair.readingMinutes} min{pair.outcome ? ` · ${pair.outcome.en}` : ""}</span>
                    <span className="lang-hi">⏱ {pair.readingMinutes} मिनट{pair.outcome ? ` · ${pair.outcome.hi}` : ""}</span>
                  </p>
                </Link>
              )}
            </div>
          </div>
        );
      })()}

      {/* Share (screen only) */}
      <div className="no-print mt-8 flex flex-wrap items-center gap-3">
        <span className="text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>
          <span className="lang-en">Share this lesson:</span>
          <span className="lang-hi">यह पाठ साझा करें:</span>
        </span>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(
            `${article.title.en} · ${article.title.hi}  -  https://digitarth.in/learn/${article.slug}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium text-white"
          style={{ background: "#25D366" }}
        >
          WhatsApp
        </a>
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm"
          style={{ borderColor: "rgba(26,34,56,0.2)", color: "var(--ink)" }}
        >
          <span className="lang-en">More lessons</span>
          <span className="lang-hi">और पाठ</span>
        </Link>
      </div>

      {/* Print-only footer attribution */}
      <div
        className="print-only"
        style={{
          marginTop: "8mm",
          paddingTop: "3mm",
          borderTop: "0.5pt solid #000",
          fontSize: "8.5pt",
          color: "#444",
          textAlign: "center",
        }}
      >
        © Digitarth Foundation · Section 8 non-profit · CIN U85499DC2026NPL477202 ·
        info@digitarth.in · Free for personal, classroom and community use. Please
        attribute Digitarth Foundation when sharing.
      </div>
      <FloatingLangToggle />
    </article>
  );
}
