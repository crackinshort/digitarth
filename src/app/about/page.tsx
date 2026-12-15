import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Digitarth Foundation",
  description: "Who we are, what we stand for, and how we are governed.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">About Digitarth Foundation</h1>
      <p className="mt-4 text-lg text-slate-700">
        Digitarth Foundation is a non-profit company incorporated under Section 8 of the
        Companies Act, 2013, with the exclusive object of promoting education,
        skill development and social welfare. We focus on bridging India&apos;s
        digital and AI divide through community-rooted programs.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Our story</h2>
      <p className="mt-3 text-slate-700">
        [Placeholder — share the founding story: where the idea began, the gap
        the founders saw, and the first community served. Keep it 3–5
        sentences.]
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Values</h2>
      <ul className="mt-3 grid gap-4 md:grid-cols-2">
        {[
          ["Inclusion", "Age, gender, income and language are never barriers to digital opportunity."],
          ["Responsibility", "AI is taught with ethics, safety and Indian context at its core."],
          ["Transparency", "Public programs, audited books, open outcomes."],
          ["Partnership", "We build with — not for — governments, schools and SHGs."],
        ].map(([t, d]) => (
          <li key={t} className="rounded-lg border border-slate-200 p-5">
            <div className="font-semibold">{t}</div>
            <div className="mt-1 text-slate-600 text-sm">{d}</div>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">Governance & compliance</h2>
      <p className="mt-3 text-slate-700">
        As a Section 8 company we are governed by the Board of Directors and
        audited annually. We maintain or are applying for the following
        statutory registrations:
      </p>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li>Incorporated under Section 8, Companies Act, 2013 — <strong>CIN U85499DC2026NPL477202</strong> (8 December 2026, ROC Delhi)</li>
        <li>PAN: <strong>AANCD3206H</strong> · TAN: <strong>DELD35725E</strong></li>
        <li>Registration u/s 12A &amp; 80G (Income Tax Act) — applying</li>
        <li>CSR-1 registration with MCA for receiving CSR funds — to apply after 12A/80G</li>
        <li>NITI Aayog Darpan ID for grant eligibility — to apply</li>
        <li>FCRA registration (to be obtained after 3 years, if foreign contributions are sought)</li>
        <li>GST registration (where applicable)</li>
        <li>POSH Act, 2013 — Internal Complaints Committee to be constituted on team induction</li>
        <li>DPDP Act, 2023 — Data Protection Officer designated (dpo@digitarth.in)</li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">Leadership</h2>
      <p className="mt-3 text-slate-700">
        [List directors / founders / advisors with one-line credentials.]
      </p>
    </div>
  );
}
