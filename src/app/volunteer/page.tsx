import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Volunteer — Digitarth Foundation",
  description: "Lend your time and skills to India's digital and AI literacy movement.",
};

export default function VolunteerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Volunteer with us</h1>
      <p className="mt-4 text-lg text-slate-700">
        Teach a class, translate a module, mentor a trainer, or contribute from
        your laptop. Every hour you give makes an Indian community more
        AI-ready.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {[
          { title: "Classroom volunteer", body: "Teach weekend digital-literacy sessions in your city." },
          { title: "AI curriculum contributor", body: "Co-create age-appropriate AI learning modules." },
          { title: "Language translator", body: "Translate content to Hindi and regional languages." },
          { title: "Tech & product", body: "Help build our LMS, data pipelines and learner portal." },
          { title: "Research & policy", body: "Co-author briefs on responsible AI in education." },
          { title: "CSR & partnerships", body: "Introduce us to corporates, foundations, schools." },
        ].map((r) => (
          <div key={r.title} className="rounded-xl border border-slate-200 p-6">
            <div className="font-semibold">{r.title}</div>
            <div className="mt-2 text-sm text-slate-600">{r.body}</div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-sky-50 border border-sky-100 p-8">
        <h2 className="text-2xl font-semibold">Ready to start?</h2>
        <p className="mt-2 text-slate-700">
          Write to us at{" "}
          <a className="text-sky-700 underline" href="mailto:volunteer@digitarth.org">
            volunteer@digitarth.org
          </a>{" "}
          with your interests and availability — or use our{" "}
          <Link href="/contact" className="text-sky-700 underline">contact form</Link>.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Digitarth Foundation is a safe-workplace organisation. All volunteers accept our
          Code of Conduct, Child-Protection Policy and POSH Policy before
          deployment.
        </p>
      </div>
    </div>
  );
}
