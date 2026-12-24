import type { Metadata } from "next";
import Link from "next/link";
import {
  tracks,
  articlesByTrack,
  articles as allArticles,
  startHerePicks,
  getArticle,
  levelMeta,
  daysSince,
  NEW_WINDOW_DAYS,
} from "@/lib/learn";
import { worksheets } from "@/content/worksheets";
import LearnFilter from "@/components/LearnFilter";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Free, bilingual (Hindi + English) lessons on digital literacy, AI, and safe online life  -  for every Bhartiya.",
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
        <span>●</span>
        <span className="lang-en">Learn</span>
        <span className="lang-hi">सीखें</span>
      </div>

      <h1
        className="lang-en mt-4 text-4xl md:text-6xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        Free lessons.
        <br />
        <span style={{ color: "var(--coral)" }}>Hindi + English.</span>
      </h1>
      <h1
        className="lang-hi mt-4 text-4xl md:text-6xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        मुफ़्त पाठ।
        <br />
        <span style={{ color: "var(--coral)" }}>हिन्दी + English.</span>
      </h1>

      <p className="lang-en mt-4 max-w-2xl text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        Short reads, downloadable PDFs, WhatsApp-shareable. No login, no ads, no data collected.
      </p>
      <p className="lang-hi mt-4 max-w-2xl text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        छोटे पाठ, डाउनलोड करने योग्य PDF, WhatsApp पर शेयर करने योग्य। कोई लॉगिन नहीं, कोई विज्ञापन नहीं, कोई data नहीं जमा होता।
      </p>

      {/* Start with these 3 */}
      <StartHereStrip />

      <LearnFilter articles={allArticles}>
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
                <span className="lang-en">{t.name.en}</span>
                <span className="lang-hi">{t.name.hi}</span>
                <span className="lang-hi block text-sm font-normal mt-0.5" style={{ color: "rgba(26,34,56,0.65)" }} />
              </h2>
              <p className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                {t.tagline.en}
              </p>
              <p className="lang-hi mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                {t.tagline.hi}
              </p>
              {(() => {
                const preview = articlesByTrack(t.key)
                  .filter((a) => a.status === "published")
                  .slice(0, 3);
                if (preview.length === 0) return null;
                return (
                  <ul className="mt-4 space-y-1 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
                    {preview.map((a) => (
                      <li key={a.slug} className="flex items-start gap-1.5">
                        <span aria-hidden style={{ color: c.bg }}>·</span>
                        <span className="min-w-0">
                          <span className="lang-en">{a.title.en}</span>
                          <span className="lang-hi">{a.title.hi}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                );
              })()}
              <div
                className="mt-4 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--ink)", opacity: 0.6 }}
              >
                {t.audience}
              </div>
              <div
                className="mt-2 text-sm font-semibold"
                style={{ color: c.bg }}
              >
                <span className="lang-en">All {count} lesson{count === 1 ? "" : "s"} →</span>
                <span className="lang-hi">सभी {count} पाठ →</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Track sections with articles */}
      {tracks.map((t) => {
        const c = colorMap[t.color];
        const list = articlesByTrack(t.key);
        const isEducators = t.key === "educators";
        return (
          <section key={t.key} id={t.key} className="mt-20 scroll-mt-20">
            <div className="flex items-end justify-between flex-wrap gap-3 border-b-2 pb-4"
              style={{ borderColor: c.bg }}
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: c.bg }}
                >
                  <span>{t.icon}</span>{" "}
                  <span className="lang-en">Track</span>
                  <span className="lang-hi">ट्रैक</span>
                </div>
                <h2 className="text-3xl font-bold mt-1" style={{ color: "var(--ink)" }}>
                  <span className="lang-en">{t.name.en}</span>
                  <span className="lang-hi">{t.name.hi}</span>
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
                      <span className="lang-en">{a.title.en}</span>
                      <span className="lang-hi">{a.title.hi}</span>
                    </h3>
                    <div className="shrink-0 flex items-center gap-1">
                      {a.status === "published" && daysSince(a.publishedISO) <= NEW_WINDOW_DAYS && (
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider"
                          style={{ background: "var(--coral)", color: "#fff" }}
                        >
                          <span className="lang-en">New</span>
                          <span className="lang-hi">नया</span>
                        </span>
                      )}
                      {a.status === "coming-soon" && (
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-semibold"
                          style={{ background: "rgba(244,201,93,0.25)", color: "#8a6a10" }}
                        >
                          <span className="lang-en">Coming soon</span>
                          <span className="lang-hi">जल्द आ रहा</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                    {a.summary.en}
                  </p>
                  <p className="lang-hi mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                    {a.summary.hi}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs" style={{ color: "rgba(26,34,56,0.55)" }}>
                    {(() => {
                      const lv = levelMeta[a.level];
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
                    <span>·</span>
                    <span>
                      {a.outcome ? (
                        <>
                          <span className="lang-en">⏱ {a.readingMinutes} min · {a.outcome.en}</span>
                          <span className="lang-hi">⏱ {a.readingMinutes} मिनट · {a.outcome.hi}</span>
                        </>
                      ) : (
                        <>
                          <span className="lang-en">⏱ {a.readingMinutes} min read</span>
                          <span className="lang-hi">⏱ {a.readingMinutes} मिनट</span>
                        </>
                      )}
                    </span>
                    {a.prerequisite && (
                      <>
                        <span>·</span>
                        <span>
                          <span className="lang-en">After: {getArticle(a.prerequisite)?.title.en}</span>
                          <span className="lang-hi">पहले: {getArticle(a.prerequisite)?.title.hi}</span>
                        </span>
                      </>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Teacher-only enrichment block, shown inside the Educators section */}
            {isEducators && (
              <EducatorsResources />
            )}
          </section>
        );
      })}
      </LearnFilter>

      {/* Footer note */}
      <div
        className="mt-20 rounded-2xl border p-6"
        style={{
          borderColor: "rgba(26,34,56,0.1)",
          background: "rgba(13,148,136,0.05)",
        }}
      >
        <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
          <span className="lang-en">A note on our content</span>
          <span className="lang-hi">हमारी सामग्री के बारे में</span>
        </div>
        <p className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          Lessons are authored by the Digitarth team with references to NCERT, MeitY, IndiaAI,
          NPCI, RBI, UNESCO and I4C materials. We welcome subject-matter reviewers  -  teachers,
          cyber-safety trainers, AI practitioners.{" "}
          <Link href="/volunteer" style={{ color: "var(--coral)", textDecoration: "underline" }}>
            Volunteer to review →
          </Link>
        </p>
        <p className="lang-hi mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          पाठ Digitarth टीम द्वारा NCERT, MeitY, IndiaAI, NPCI, RBI, UNESCO और I4C सामग्री के
          संदर्भ से लिखे गए हैं। हम विषय-विशेषज्ञ reviewers  -  शिक्षक, cyber-safety trainer, AI
          practitioners  -  का स्वागत करते हैं।{" "}
          <Link href="/volunteer" style={{ color: "var(--coral)", textDecoration: "underline" }}>
            Review के लिए volunteer करें →
          </Link>
        </p>
      </div>
    </div>
  );
}

/**
 * "Start with these 3" strip: curated first-step picks for common first-visitor intents.
 */
function StartHereStrip() {
  return (
    <section
      className="mt-10 rounded-3xl p-5 md:p-6"
      style={{
        background:
          "linear-gradient(180deg, rgba(13,148,136,0.06) 0%, rgba(249,112,98,0.04) 100%)",
      }}
    >
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <div>
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--teal-700)" }}
          >
            <span className="lang-en">✨ Start with these 3</span>
            <span className="lang-hi">✨ इन 3 से शुरू करें</span>
          </div>
          <h2
            className="mt-1 text-2xl md:text-3xl font-bold"
            style={{ color: "var(--ink)" }}
          >
            <span className="lang-en">New here? Pick the one that fits you.</span>
            <span className="lang-hi">नए हैं? जो आप पर लागू हो वो चुनें।</span>
          </h2>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {startHerePicks.map((pick) => {
          const a = getArticle(pick.slug);
          if (!a) return null;
          return (
            <Link
              key={pick.slug}
              href={`/learn/${a.slug}`}
              className="group rounded-2xl border p-5 bg-white transition hover:-translate-y-0.5 hover:shadow-sm"
              style={{ borderColor: "rgba(26,34,56,0.1)" }}
            >
              <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
                <span className="lang-en">{pick.intent.en}</span>
                <span className="lang-hi">{pick.intent.hi}</span>
              </div>
              <h3
                className="mt-2 font-bold text-lg leading-snug"
                style={{ color: "var(--ink)" }}
              >
                <span className="lang-en">{a.title.en}</span>
                <span className="lang-hi">{a.title.hi}</span>
              </h3>
              <p
                className="mt-2 text-sm"
                style={{ color: "rgba(26,34,56,0.65)" }}
              >
                <span className="lang-en">⏱ {a.readingMinutes} min read · free</span>
                <span className="lang-hi">⏱ {a.readingMinutes} मिनट · मुफ़्त</span>
              </p>
              <div
                className="mt-3 text-sm font-semibold"
                style={{ color: "var(--teal-700)" }}
              >
                <span className="lang-en">Start →</span>
                <span className="lang-hi">शुरू करें →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Teacher-facing resources listed under the Educators section.
 * Pulls every worksheet registered in src/content/worksheets and
 * surfaces the Myth-vs-Fact cards + Share templates for classroom use.
 */
function EducatorsResources() {
  const worksheetList = Object.values(worksheets);
  return (
    <div className="mt-10">
      <div className="flex items-end justify-between flex-wrap gap-2">
        <div>
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--mustard)" }}
          >
            <span className="lang-en">📝 Classroom downloads</span>
            <span className="lang-hi">📝 कक्षा downloads</span>
          </div>
          <h3 className="text-2xl font-bold mt-1" style={{ color: "var(--ink)" }}>
            <span className="lang-en">Teacher worksheets &amp; printables</span>
            <span className="lang-hi">शिक्षक worksheet और printables</span>
          </h3>
          <p className="lang-en text-sm mt-1" style={{ color: "rgba(26,34,56,0.65)" }}>
            Print-ready (A4, Save as PDF) · fill-in-the-blanks, MCQs, discussion prompts · with answer keys.
          </p>
          <p className="lang-hi text-sm mt-1" style={{ color: "rgba(26,34,56,0.65)" }}>
            Print के लिए तैयार (A4, Save as PDF) · खाली जगह भरें, MCQ, चर्चा के विषय · उत्तर कुंजी सहित।
          </p>
        </div>
        <div className="text-xs" style={{ color: "rgba(26,34,56,0.5)" }}>
          <span className="lang-en">Updated 2026-12-17</span>
          <span className="lang-hi">अद्यतन 2026-12-17</span>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {worksheetList.map((w) => (
          <Link
            key={w.slug}
            href={`/share/worksheets/${w.slug}`}
            className="group rounded-xl border p-3.5 transition hover:shadow-sm bg-white flex flex-col"
            style={{ borderColor: "rgba(244,201,93,0.5)" }}
          >
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-semibold text-sm leading-snug" style={{ color: "var(--ink)" }}>
                <span className="lang-en">{w.title.en}</span>
                <span className="lang-hi">{w.title.hi}</span>
              </h4>
              <span
                className="shrink-0 text-[10px] px-1.5 py-0.5 rounded font-semibold"
                style={{ background: "rgba(13,148,136,0.1)", color: "var(--teal-700)" }}
              >
                🖨 PDF
              </span>
            </div>
            <div
              className="mt-1.5 text-[11px]"
              style={{ color: "rgba(26,34,56,0.55)" }}
            >
              🎓 {w.classLevel} · ⏱ {w.duration}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Link
          href="/share/myth-cards"
          className="group rounded-xl border p-3.5 bg-white flex items-center justify-between"
          style={{ borderColor: "rgba(26,34,56,0.1)" }}
        >
          <div className="min-w-0">
            <h4 className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
              <span className="lang-en">🖨 Myth-vs-Fact cards (A4)</span>
              <span className="lang-hi">🖨 मिथक बनाम सच कार्ड (A4)</span>
            </h4>
            <p className="text-xs mt-0.5" style={{ color: "rgba(26,34,56,0.6)" }}>
              <span className="lang-en">5 cards · print &amp; cut</span>
              <span className="lang-hi">5 कार्ड · print और काटें</span>
            </p>
          </div>
          <div className="text-sm font-semibold shrink-0" style={{ color: "var(--teal-700)" }}>→</div>
        </Link>
        <Link
          href="/share"
          className="group rounded-xl border p-3.5 bg-white flex items-center justify-between"
          style={{ borderColor: "rgba(26,34,56,0.1)" }}
        >
          <div className="min-w-0">
            <h4 className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
              <span className="lang-en">💬 WhatsApp-ready safety messages</span>
              <span className="lang-hi">💬 WhatsApp के लिए तैयार संदेश</span>
            </h4>
            <p className="text-xs mt-0.5" style={{ color: "rgba(26,34,56,0.6)" }}>
              <span className="lang-en">5 bilingual messages · copy &amp; forward</span>
              <span className="lang-hi">5 द्विभाषी संदेश · copy और forward</span>
            </p>
          </div>
          <div className="text-sm font-semibold shrink-0" style={{ color: "var(--teal-700)" }}>→</div>
        </Link>
      </div>

      <div
        className="mt-6 rounded-xl border p-4 text-sm"
        style={{
          borderColor: "rgba(26,34,56,0.1)",
          background: "rgba(13,148,136,0.04)",
          color: "rgba(26,34,56,0.8)",
        }}
      >
        <span className="lang-en">
          <strong>Using these in school?</strong> Everything on this page is free for classroom and
          community use  -  attribution to Digitarth Foundation appreciated. If you&apos;d like a workshop,
          write to{" "}
          <a
            href="mailto:info@digitarth.in"
            className="underline"
            style={{ color: "var(--teal-700)" }}
          >
            info@digitarth.in
          </a>
          .
        </span>
        <span className="lang-hi">
          <strong>स्कूल में उपयोग कर रहे हैं?</strong> इस पृष्ठ पर सब कुछ कक्षा और समुदाय के उपयोग
          के लिए मुफ़्त है  -  Digitarth Foundation को श्रेय देना सराहनीय है। workshop चाहिए तो
          लिखें{" "}
          <a
            href="mailto:info@digitarth.in"
            className="underline"
            style={{ color: "var(--teal-700)" }}
          >
            info@digitarth.in
          </a>
          .
        </span>
      </div>
    </div>
  );
}
