import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Digitarth Foundation",
  description: "Reach the Digitarth Foundation team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
          Contact us
        </h1>
        <p className="mt-2 text-lg" style={{ color: "rgba(26,34,56,0.65)" }}>
          संपर्क करें
        </p>
        <p className="mt-6" style={{ color: "rgba(26,34,56,0.8)" }}>
          We respond to most enquiries within two working days.
        </p>

        <div className="mt-8 space-y-5">
          <ContactRow
            label="General · सामान्य"
            email="info@digitarth.in"
          />
          <ContactRow
            label="Partnerships & CSR · साझेदारी एवं CSR"
            email="info@digitarth.in"
          />
          <ContactRow
            label="Grievance Officer (IT Rules 2021)"
            email="grievance@digitarth.in"
          />
          <ContactRow
            label="Data Protection Officer (DPDP Act 2023)"
            email="dpo@digitarth.in"
          />
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "rgba(26,34,56,0.55)" }}
            >
              Registered office
            </div>
            <div className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
              [Street address, City, State, PIN]
            </div>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}

function ContactRow({ label, email }: { label: string; email: string }) {
  return (
    <div>
      <div
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: "rgba(26,34,56,0.55)" }}
      >
        {label}
      </div>
      <a
        href={`mailto:${email}`}
        className="mt-1 inline-block"
        style={{ color: "var(--teal-700)", textDecoration: "underline" }}
      >
        {email}
      </a>
    </div>
  );
}
