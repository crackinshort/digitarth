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
        Digitarth Foundation was incorporated on 8 December 2026 as a Section 8
        non-profit company. We came together around a shared worry: as AI
        reshapes work, money, learning and even the scams at our doorstep, the
        gap between people who understand these tools and people who don&apos;t
        is becoming one of India&apos;s defining divides. We&apos;re starting
        with what is immediately useful — safe UPI habits, spotting AI-driven
        scams, understanding what AI actually is — in plain Hindi and English,
        free for anyone, with a bias for the villages, seniors and schools that
        are usually last in line for new technology.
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
        Digitarth Foundation is governed by its founding Board of Directors:
      </p>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li><strong>Ms. Charu Goel</strong> — Founding Director &amp; Grievance Officer</li>
        <li><strong>Mr. Mohit Thakur</strong> — Founding Director</li>
        <li><strong>Ms. Pushpa</strong> — Founding Director</li>
      </ul>
      <p className="mt-3 text-sm text-slate-500">
        We welcome subject-matter advisors in education, AI safety, cyber-crime
        and community mobilisation. Write to{" "}
        <a href="mailto:info@digitarth.in" className="underline" style={{ color: "var(--teal-700)" }}>info@digitarth.in</a>.
      </p>
    </div>
  );
}
