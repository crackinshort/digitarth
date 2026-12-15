import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Digitarth Foundation",
  description:
    "How Digitarth Foundation collects, uses and protects personal data under the Digital Personal Data Protection Act, 2023.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>Privacy Policy</h1>
      <p><em>Last updated: 15 December 2026</em></p>
      <p>
        Digitarth Foundation (&quot;we&quot;, &quot;us&quot;) is a Section 8 non-profit
        company registered in India. This policy explains how we process
        personal data in accordance with the{" "}
        <strong>Digital Personal Data Protection Act, 2023</strong> (&quot;DPDP
        Act&quot;) and the Information Technology Act, 2000 and rules framed
        thereunder.
      </p>

      <h2>1. Data we collect</h2>
      <ul>
        <li>Identity &amp; contact data: name, email, phone, city.</li>
        <li>Enrolment data for learners (age band, language, assessment results).</li>
        <li>Donor data: name, PAN (for 80G receipts), address, payment reference.</li>
        <li>Volunteer data: skills, availability, background-check consent (for roles with minors).</li>
        <li>Website analytics in aggregate form only.</li>
      </ul>

      <h2>2. Purpose &amp; lawful basis</h2>
      <p>
        We process personal data only for specified, lawful purposes, with your
        consent or on another lawful ground under Section 7 of the DPDP Act:
        delivering programs, issuing receipts and certificates, communicating
        updates, and statutory reporting.
      </p>

      <h2>3. Children&apos;s data</h2>
      <p>
        For data principals under 18, we obtain verifiable parental or guardian
        consent. We do not undertake tracking, behavioural monitoring or
        targeted advertising directed at children.
      </p>

      <h2>4. Security &amp; retention</h2>
      <p>
        We implement reasonable security safeguards (encryption in transit,
        access controls, logging) and retain personal data only as long as
        required for the purpose or by law.
      </p>

      <h2>5. Your rights</h2>
      <p>
        Under the DPDP Act you may access, correct, update or erase your data,
        withdraw consent and nominate a person to exercise these rights after
        you. Write to our Data Protection Officer at{" "}
        <a href="mailto:dpo@digitarth.in">dpo@digitarth.in</a>.
      </p>

      <h2>6. Grievance redressal</h2>
      <p>
        Complaints may be sent to our Grievance Officer at{" "}
        <a href="mailto:grievance@digitarth.in">grievance@digitarth.in</a>. If
        unresolved, you may approach the Data Protection Board of India.
      </p>

      <h2>7. Foreign contributions</h2>
      <p>
        Donations from foreign sources are accepted only in accordance with the
        Foreign Contribution (Regulation) Act, 2010 and only after FCRA
        registration or prior permission is obtained.
      </p>

      <h2>8. Updates</h2>
      <p>
        We may update this policy from time to time. The latest version will
        always be posted on this page.
      </p>
    </div>
  );
}
