import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mission & Vision — Digitarth Foundation",
  description:
    "Our mission, vision and guiding principles — aligned with the Constitution of India, Digital India, NEP 2020 and the IndiaAI Mission.",
};

export default function MissionVisionPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="text-sm font-medium text-sky-700">Mission & Vision</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">
        An equitable, AI-ready India.
      </h1>

      <section className="mt-10 rounded-2xl border border-slate-200 p-8 bg-gradient-to-br from-sky-50 to-white">
        <h2 className="text-2xl font-semibold">Vision</h2>
        <p className="mt-3 text-lg text-slate-800">
          A Bharat where every citizen — regardless of age, gender, income or
          geography — can confidently use digital tools and artificial
          intelligence to improve their life, livelihood and community.
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 p-8 bg-gradient-to-br from-emerald-50 to-white">
        <h2 className="text-2xl font-semibold">Mission</h2>
        <p className="mt-3 text-lg text-slate-800">
          To deliver free, high-quality digital- and AI-literacy programs to
          underserved learners across India, in partnership with government,
          schools, panchayats and self-help groups — and to certify a cadre of
          local trainers who sustain the work in their own communities.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Objects of the Company (as per MoA)</h2>
        <p className="mt-3 text-slate-700">
          In accordance with Section 8(1) of the Companies Act, 2013, Digitarth Foundation
          is formed for the following charitable objects (illustrative — final
          text per the Memorandum of Association):
        </p>
        <ol className="mt-3 list-decimal list-inside space-y-2 text-slate-700">
          <li>To promote education in digital technologies and artificial intelligence among underserved populations in India.</li>
          <li>To design, develop and disseminate learning materials in Indian languages aligned with NEP 2020 and the IndiaAI Mission.</li>
          <li>To train teachers, anganwadi &amp; ASHA workers, SHG leaders and youth as community digital guides.</li>
          <li>To collaborate with the Government of India, State Governments, local bodies and other charitable institutions to further the Digital India vision.</li>
          <li>To undertake research, publication and advocacy on responsible, ethical and safe use of AI.</li>
          <li>To apply all income and assets solely towards the above objects, with no portion paid as dividend to members.</li>
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Alignment with national frameworks</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            ["Constitution of India", "Article 21A (Right to Education) and Directive Principles (Articles 39, 41, 45, 46)."],
            ["Digital India Programme", "Universal digital literacy, inclusive access and empowered citizens."],
            ["National Education Policy, 2020", "Foundational literacy &amp; numeracy, 21st-century and futures skills."],
            ["IndiaAI Mission", "Responsible AI skilling, safety and inclusion."],
            ["SDG 4, 5, 10", "Quality education, gender equality and reduced inequalities."],
            ["Viksit Bharat @2047", "Skilled, inclusive, technology-enabled India."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-slate-200 p-5">
              <div className="font-semibold">{t}</div>
              <div
                className="mt-1 text-slate-600 text-sm"
                dangerouslySetInnerHTML={{ __html: d }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Non-political &amp; non-discriminatory</h2>
        <p className="mt-3 text-slate-700">
          Digitarth Foundation does not engage in political activity, does not
          discriminate on grounds of religion, caste, gender, language or
          region, and complies with all applicable Indian laws including the
          Income Tax Act, 1961, the Foreign Contribution (Regulation) Act,
          2010, the POSH Act, 2013 and the Digital Personal Data Protection
          Act, 2023.
        </p>
      </section>
    </div>
  );
}
