import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWorksheet, worksheetSlugs } from "@/content/worksheets";
import PrintButton from "@/components/PrintButton";
import PrintDocHeader from "@/components/PrintDocHeader";

export function generateStaticParams() {
  return worksheetSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const w = getWorksheet(slug);
  if (!w) return { title: "Worksheet not found — Digitarth" };
  return {
    title: `${w.title.en} — Digitarth`,
    description: `Classroom worksheet (${w.classLevel}, ${w.duration}) with answer key. Print-ready, free, bilingual.`,
  };
}

export default async function WorksheetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const w = getWorksheet(slug);
  if (!w) notFound();

  // Derive total marks: blanks 1 mark each + mcq 1 mark each + short 2 marks each + discussion 6 marks
  const totalMarks = w.blanks.length + w.mcq.length + w.short.length * 2 + 6;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PrintDocHeader
        path={`/share/worksheets/${w.slug}`}
        updated="2026-12-17"
        tag="Teacher worksheet"
      />

      {/* Screen-only chrome */}
      <div className="no-print">
        <Link href="/share" className="text-sm" style={{ color: "var(--teal-700)" }}>
          <span className="lang-en">← Back to Share</span>
          <span className="lang-hi">← Share पर वापस</span>
        </Link>

        <div
          className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: "rgba(26,34,56,0.15)",
            background: "rgba(244,201,93,0.14)",
            color: "#8a6a10",
          }}
        >
          <span>●</span>{" "}
          <span className="lang-en">Teacher worksheet</span>
          <span className="lang-hi">शिक्षक worksheet</span>
        </div>
      </div>

      <h1
        className="mt-4 text-3xl md:text-4xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        <span className="lang-en">{w.title.en}</span>
        <span className="lang-hi">{w.title.hi}</span>
      </h1>
      <h2
        className="lang-en no-print mt-1 text-xl md:text-2xl font-semibold"
        style={{ color: "var(--teal-700)" }}
      >
        {w.title.hi}
      </h2>

      <div
        className="mt-3 text-sm flex flex-wrap gap-x-4 gap-y-1 print-examinfo"
        style={{ color: "rgba(26,34,56,0.65)" }}
      >
        <span>🎓 {w.classLevel}</span>
        <span>⏱ {w.duration}</span>
        <span>
          📖{" "}
          <span className="lang-en">Based on</span>
          <span className="lang-hi">आधारित पाठ:</span>{" "}
          <Link
            href={`/learn/${w.lessonSlug}`}
            className="underline"
            style={{ color: "var(--teal-700)" }}
          >
            <span className="lang-en">this lesson</span>
            <span className="lang-hi">यह पाठ</span>
          </Link>
        </span>
      </div>

      <div className="no-print mt-5">
        <PrintButton />
      </div>

      {/* Instructions (styled as formal exam-paper instruction block on print) */}
      <section className="mt-10 print-keep print-instructions">
        <h3 className="text-lg font-bold lbl" style={{ color: "var(--ink)" }}>
          General instructions &middot; सामान्य निर्देश
        </h3>
        <ol
          className="mt-2 list-decimal ml-5 text-sm space-y-1"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          <li>All four sections are compulsory. Marks allotted appear in each section header.</li>
          <li>Materials permitted: {w.materials.join(" ")}</li>
          <li>For MCQs, darken the bubble next to the single best answer. For short answers, write 2–3 lines each in the space provided.</li>
          <li>
            Based on lesson:{" "}
            <Link href={`/learn/${w.lessonSlug}`} className="underline">
              digitarth.in/learn/{w.lessonSlug}
            </Link>
            .
          </li>
          <li>Maximum marks: <strong>{totalMarks}</strong>. Duration: <strong>{w.duration}</strong>.</li>
        </ol>
      </section>

      {/* Student particulars (bordered cells across the top) */}
      <section
        className="mt-6 print-keep rounded-xl border-2 p-5 print-particulars-wrap"
        style={{ borderColor: "rgba(26,34,56,0.15)" }}
      >
        <div className="grid grid-cols-2 gap-4 text-sm print-particulars" style={{ color: "rgba(26,34,56,0.85)" }}>
          <div>
            <div className="font-semibold lbl">Name / नाम</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
          <div>
            <div className="font-semibold lbl">Class / कक्षा</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
          <div>
            <div className="font-semibold lbl">School / स्कूल</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
          <div>
            <div className="font-semibold lbl">Date / तारीख़</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
        </div>
      </section>

      {/* Section 1: Fill in the blanks */}
      <section className="mt-10 print-keep">
        <h3 className="ws-section text-xl font-bold" style={{ color: "var(--ink)" }}>
          <span>Section A — Fill in the blanks</span>
          <span className="marks">{w.blanks.length} × 1 = {w.blanks.length} marks</span>
        </h3>
        <p className="ws-section-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          खाली जगह भरें (हर एक का 1 अंक)
        </p>
        <ol className="mt-3 list-decimal ml-6 space-y-3 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
          {w.blanks.map((b, i) => (
            <li key={i}>{b.q}</li>
          ))}
        </ol>
      </section>

      {/* Section 2: MCQ (with OMR-style bubbles on print) */}
      <section className="mt-10 print-keep">
        <h3 className="ws-section text-xl font-bold" style={{ color: "var(--ink)" }}>
          <span>Section B — Choose the correct answer</span>
          <span className="marks">{w.mcq.length} × 1 = {w.mcq.length} marks</span>
        </h3>
        <p className="ws-section-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          सही उत्तर चुनें (हर एक का 1 अंक)
        </p>
        <ol
          className="mt-3 list-decimal ml-6 space-y-5 text-base"
          style={{ color: "rgba(26,34,56,0.9)" }}
        >
          {w.mcq.map((m, i) => (
            <li key={i}>
              <div className="font-medium">{m.q}</div>
              <ul className="mt-2 ml-2 space-y-1">
                {m.options.map((opt, j) => (
                  <li key={j}>
                    <span className="print-bubble" aria-hidden />
                    <span
                      className="inline-block w-5 text-center"
                      style={{ color: "rgba(26,34,56,0.5)" }}
                    >
                      ({String.fromCharCode(65 + j)})
                    </span>{" "}
                    {opt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 3: Short answer */}
      <section className="mt-10 print-keep">
        <h3 className="ws-section text-xl font-bold" style={{ color: "var(--ink)" }}>
          <span>Section C — Short answer</span>
          <span className="marks">{w.short.length} × 2 = {w.short.length * 2} marks</span>
        </h3>
        <p className="ws-section-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          संक्षिप्त उत्तर (हर एक के 2 अंक)
        </p>
        <ol
          className="mt-3 list-decimal ml-6 space-y-6 text-base"
          style={{ color: "rgba(26,34,56,0.9)" }}
        >
          {w.short.map((s, i) => (
            <li key={i}>
              <div className="font-medium">{s.q}</div>
              <div
                className="mt-3 border-b"
                style={{ borderColor: "rgba(26,34,56,0.3)", minHeight: "1.4rem" }}
              />
              <div
                className="mt-3 border-b"
                style={{ borderColor: "rgba(26,34,56,0.3)", minHeight: "1.4rem" }}
              />
              <div
                className="mt-3 border-b"
                style={{ borderColor: "rgba(26,34,56,0.3)", minHeight: "1.4rem" }}
              />
            </li>
          ))}
        </ol>
      </section>

      {/* Section 4: Discussion */}
      <section className="mt-10 print-keep">
        <h3 className="ws-section text-xl font-bold" style={{ color: "var(--ink)" }}>
          <span>Section D — Pair discussion</span>
          <span className="marks">1 × 6 = 6 marks</span>
        </h3>
        <p className="ws-section-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          जोड़ी में चर्चा (6 अंक)
        </p>
        <p className="mt-3 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
          {w.discussion.prompt}
        </p>
        <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>
          {w.discussion.promptHi}
        </p>
      </section>

      {/* Divider before teacher-only key — hard page break on print */}
      <div
        className="mt-16 py-2 text-center text-xs font-bold uppercase tracking-widest print-page-break"
        style={{
          color: "rgba(26,34,56,0.5)",
          borderTop: "2px dashed rgba(26,34,56,0.25)",
          borderBottom: "2px dashed rgba(26,34,56,0.25)",
        }}
      >
        ✂️ Teacher&apos;s answer key — शिक्षक की उत्तर कुंजी ✂️
      </div>

      {/* Answer key */}
      <section className="mt-6 print-keep">
        <h3 className="ws-section text-lg font-bold" style={{ color: "var(--ink)" }}>
          <span>Section A — Answer key</span>
          <span className="marks">{w.blanks.length} marks</span>
        </h3>
        <ol
          className="mt-2 list-decimal ml-6 text-sm space-y-1"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          {w.blanks.map((b, i) => (
            <li key={i}>
              <strong>{b.a}</strong>
            </li>
          ))}
        </ol>

        <h3 className="ws-section mt-6 text-lg font-bold" style={{ color: "var(--ink)" }}>
          <span>Section B — Answer key</span>
          <span className="marks">{w.mcq.length} marks</span>
        </h3>
        <ol
          className="mt-2 list-decimal ml-6 text-sm space-y-1"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          {w.mcq.map((m, i) => (
            <li key={i}>
              <strong>
                ({String.fromCharCode(65 + m.correct)}) {m.options[m.correct]}
              </strong>
            </li>
          ))}
        </ol>

        <h3 className="ws-section mt-6 text-lg font-bold" style={{ color: "var(--ink)" }}>
          <span>Section C — Model answers</span>
          <span className="marks">{w.short.length * 2} marks</span>
        </h3>
        <ol
          className="mt-2 list-decimal ml-6 text-sm space-y-3"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          {w.short.map((s, i) => (
            <li key={i}>
              <div className="italic" style={{ color: "rgba(26,34,56,0.6)" }}>
                {s.q}
              </div>
              <div className="mt-1">{s.model}</div>
            </li>
          ))}
        </ol>

        <h3 className="ws-section mt-6 text-lg font-bold" style={{ color: "var(--ink)" }}>
          <span>Section D — Scoring rubric</span>
          <span className="marks">6 marks</span>
        </h3>
        <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          Award full marks for honest engagement: a specific example, a reflection on limits,
          and respectful listening to the partner. Depth over polish.
        </p>
      </section>

      <div
        className="mt-10 pt-4 text-xs text-center"
        style={{ color: "rgba(26,34,56,0.5)", borderTop: "1px solid rgba(26,34,56,0.1)" }}
      >
        &copy; Digitarth Foundation &middot; CIN U85499DC2026NPL477202 &middot; info@digitarth.in
        &middot; Free for personal, classroom and community use. Please attribute when sharing.
      </div>
    </div>
  );
}
