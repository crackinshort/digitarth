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
          ← Back to Share
        </Link>

        <div
          className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: "rgba(26,34,56,0.15)",
            background: "rgba(244,201,93,0.14)",
            color: "#8a6a10",
          }}
        >
          <span>●</span> Teacher worksheet · शिक्षक worksheet
        </div>
      </div>

      <h1
        className="mt-4 text-3xl md:text-4xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        {w.title.en}
      </h1>
      <h2
        className="mt-1 text-xl md:text-2xl font-semibold"
        style={{ color: "var(--teal-700)" }}
      >
        {w.title.hi}
      </h2>

      <div
        className="mt-3 text-sm flex flex-wrap gap-x-4 gap-y-1"
        style={{ color: "rgba(26,34,56,0.65)" }}
      >
        <span>🎓 {w.classLevel}</span>
        <span>⏱ {w.duration}</span>
        <span>
          📖 Based on{" "}
          <Link
            href={`/learn/${w.lessonSlug}`}
            className="underline"
            style={{ color: "var(--teal-700)" }}
          >
            this lesson
          </Link>
        </span>
      </div>

      <div className="no-print mt-5">
        <PrintButton />
      </div>

      {/* Instructions for the teacher */}
      <section className="mt-10 print-keep">
        <h3 className="text-lg font-bold" style={{ color: "var(--ink)" }}>
          Materials needed
        </h3>
        <ul
          className="mt-2 list-disc ml-5 text-sm space-y-1"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          {w.materials.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </section>

      {/* Student fields */}
      <section
        className="mt-10 print-keep rounded-xl border-2 p-5"
        style={{ borderColor: "rgba(26,34,56,0.15)" }}
      >
        <div className="grid grid-cols-2 gap-4 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          <div>
            <div className="font-semibold">Name / नाम</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
          <div>
            <div className="font-semibold">Class / कक्षा</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
          <div>
            <div className="font-semibold">Section / Section</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
          <div>
            <div className="font-semibold">Date / तारीख़</div>
            <div
              className="mt-2 border-b"
              style={{ borderColor: "rgba(26,34,56,0.4)", minHeight: "1.5rem" }}
            />
          </div>
        </div>
      </section>

      {/* Section 1: Fill in the blanks */}
      <section className="mt-10 print-keep">
        <h3 className="text-xl font-bold" style={{ color: "var(--ink)" }}>
          Section 1 — Fill in the blanks (1 mark each)
        </h3>
        <p className="text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          खाली जगह भरें (हर एक का 1 अंक)
        </p>
        <ol className="mt-3 list-decimal ml-6 space-y-3 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
          {w.blanks.map((b, i) => (
            <li key={i}>{b.q}</li>
          ))}
        </ol>
      </section>

      {/* Section 2: MCQ */}
      <section className="mt-10 print-keep">
        <h3 className="text-xl font-bold" style={{ color: "var(--ink)" }}>
          Section 2 — Choose the correct answer (1 mark each)
        </h3>
        <p className="text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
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
        <h3 className="text-xl font-bold" style={{ color: "var(--ink)" }}>
          Section 3 — Short answer (2–3 marks each)
        </h3>
        <p className="text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          संक्षिप्त उत्तर (हर एक के 2–3 अंक)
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
        <h3 className="text-xl font-bold" style={{ color: "var(--ink)" }}>
          Section 4 — Pair discussion (5 marks)
        </h3>
        <p className="text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          जोड़ी में चर्चा (5 अंक)
        </p>
        <p className="mt-3 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
          {w.discussion.prompt}
        </p>
        <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>
          {w.discussion.promptHi}
        </p>
      </section>

      {/* Divider before teacher-only key */}
      <div
        className="mt-16 py-2 text-center text-xs font-bold uppercase tracking-widest"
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
        <h3 className="text-lg font-bold" style={{ color: "var(--ink)" }}>
          Section 1 answers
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

        <h3 className="mt-6 text-lg font-bold" style={{ color: "var(--ink)" }}>
          Section 2 answers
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

        <h3 className="mt-6 text-lg font-bold" style={{ color: "var(--ink)" }}>
          Section 3 — model answers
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

        <h3 className="mt-6 text-lg font-bold" style={{ color: "var(--ink)" }}>
          Section 4 — scoring tip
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
        Digitarth Foundation · digitarth.in · Free for classroom use · CC-BY recommended
      </div>
    </div>
  );
}
