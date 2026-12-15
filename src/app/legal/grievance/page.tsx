import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grievance Redressal — Digitarth Foundation",
  description: "Grievance redressal mechanism as required under Indian law.",
};

export default function GrievancePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>Grievance redressal</h1>
      <p>
        In accordance with the Information Technology (Intermediary Guidelines
        and Digital Media Ethics Code) Rules, 2021 and the Digital Personal
        Data Protection Act, 2023, Digitarth Foundation has appointed a Grievance
        Officer.
      </p>
      <p>
        <strong>Grievance Officer:</strong> Ms. Charu Goel, Director
        <br />
        <strong>Email:</strong>{" "}
        <a href="mailto:grievance@digitarth.in">grievance@digitarth.in</a>
        <br />
        <strong>Postal:</strong> Digitarth Foundation, Shahdara, Delhi – 110032
        <br />
        <strong>Working hours:</strong> Mon–Fri, 10:00–18:00 IST
      </p>
      <p>
        Grievances are acknowledged within 24 hours and resolved within 15
        days.
      </p>
    </div>
  );
}
