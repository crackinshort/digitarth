import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Governance — Digitarth Foundation",
  description:
    "Governance, statutory registrations and transparency commitments of Digitarth Foundation.",
};

export default function GovernancePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
        Governance
      </h1>
      <p className="mt-2 text-lg" style={{ color: "rgba(26,34,56,0.65)" }}>
        शासन एवं पारदर्शिता
      </p>

      <p className="mt-6 text-slate-700">
        Digitarth Foundation is a Section 8 non-profit company incorporated under
        the Companies Act, 2013 and is governed by its Board of Directors.
        Transparency is one of our founding values — this page will grow as
        statutory reports and audited financials become available.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Statutory registrations</h2>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li><strong>CIN:</strong> U85499DC2026NPL477202</li>
        <li><strong>PAN:</strong> AANCD3206H</li>
        <li><strong>TAN:</strong> DELD35725E</li>
        <li><strong>Date of incorporation:</strong> 8 December 2026</li>
        <li><strong>Jurisdiction:</strong> Registrar of Companies, Delhi (CRC Manesar)</li>
        <li><strong>12A &amp; 80G (Income Tax Act):</strong> application in progress</li>
        <li><strong>CSR-1 (MCA):</strong> to be filed after 12A/80G</li>
        <li><strong>NITI Aayog Darpan ID:</strong> to be obtained</li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">Board of directors</h2>
      <p className="mt-3 text-slate-700">
        See our <Link href="/about" className="underline" style={{ color: "var(--teal-700)" }}>About page</Link>{" "}
        for the current list of founding directors.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Annual reports &amp; audited financials</h2>
      <p className="mt-3 text-slate-700">
        As we were incorporated in December 2026, our first annual report and
        audited financial statements will be published after the close of our
        first financial year (FY 2027–28). These will be shared openly on this
        page, along with the Form ADT-1 auditor appointment details.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Policies</h2>
      <p className="mt-3 text-slate-700">
        The following policies will be adopted by the Board as the team grows
        beyond the founding directors, and published here once formally approved:
      </p>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li>POSH Policy (Sexual Harassment of Women at Workplace Act, 2013)</li>
        <li>Child Protection &amp; Safeguarding Policy</li>
        <li>Conflict of Interest Policy</li>
        <li>Whistle-blower Policy</li>
        <li>Data Protection Policy (DPDP Act, 2023) — see also our <Link href="/legal/privacy" className="underline" style={{ color: "var(--teal-700)" }}>Privacy page</Link></li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">Contact</h2>
      <p className="mt-3 text-slate-700">
        For governance queries, grievances or compliance verification, write to{" "}
        <a href="mailto:info@digitarth.in" className="underline" style={{ color: "var(--teal-700)" }}>info@digitarth.in</a>{" "}
        or see our{" "}
        <Link href="/legal/grievance" className="underline" style={{ color: "var(--teal-700)" }}>grievance redressal page</Link>.
      </p>
    </div>
  );
}
