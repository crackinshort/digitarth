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
          <span className="lang-en">Contact us</span>
          <span className="lang-hi">संपर्क करें</span>
        </h1>
        <p className="lang-en mt-6" style={{ color: "rgba(26,34,56,0.8)" }}>
          We respond to most enquiries within two working days.
        </p>
        <p className="lang-hi mt-6" style={{ color: "rgba(26,34,56,0.8)" }}>
          हम अधिकांश संदेशों का उत्तर दो working दिनों में देते हैं।
        </p>

        <div className="mt-8 space-y-5">
          <ContactRow
            labelEn="General"
            labelHi="सामान्य"
            email="info@digitarth.in"
          />
          <ContactRow
            labelEn="Partnerships & CSR"
            labelHi="साझेदारी एवं CSR"
            email="info@digitarth.in"
          />
          <ContactRow
            labelEn="Grievance Officer (IT Rules 2021)"
            labelHi="Grievance Officer (IT Rules 2021)"
            email="grievance@digitarth.in"
          />
          <ContactRow
            labelEn="Data Protection Officer (DPDP Act 2023)"
            labelHi="Data Protection Officer (DPDP Act 2023)"
            email="dpo@digitarth.in"
          />
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "rgba(26,34,56,0.55)" }}
            >
              <span className="lang-en">Registered office</span>
              <span className="lang-hi">पंजीकृत कार्यालय</span>
            </div>
            <div className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
              <span className="lang-en">Shahdara, Delhi – 110032</span>
              <span className="lang-hi">शाहदरा, दिल्ली – 110032</span>
            </div>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}

function ContactRow({
  labelEn,
  labelHi,
  email,
}: {
  labelEn: string;
  labelHi: string;
  email: string;
}) {
  return (
    <div>
      <div
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: "rgba(26,34,56,0.55)" }}
      >
        <span className="lang-en">{labelEn}</span>
        <span className="lang-hi">{labelHi}</span>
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
