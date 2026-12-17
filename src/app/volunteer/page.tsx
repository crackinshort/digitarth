import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Volunteer — Digitarth Foundation",
  description: "Lend your time and skills to India's digital and AI literacy movement.",
};

export default function VolunteerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        <span className="lang-en">Volunteer with us</span>
        <span className="lang-hi">हमारे साथ Volunteer करें</span>
      </h1>
      <p className="lang-en mt-4 text-lg text-slate-700">
        Teach a class, translate a module, mentor a trainer, or contribute from
        your laptop. Every hour you give makes an Indian community more
        AI-ready.
      </p>
      <p className="lang-hi mt-4 text-lg text-slate-700">
        एक class पढ़ाइए, कोई module अनुवाद कीजिए, किसी trainer को mentor कीजिए,
        या अपने laptop से योगदान दीजिए। आपका दिया हर घंटा किसी भारतीय समुदाय को
        AI-तैयार बनाता है।
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {[
          {
            tEn: "Classroom volunteer",
            tHi: "Classroom volunteer",
            dEn: "Teach weekend digital-literacy sessions in your city.",
            dHi: "अपने शहर में weekend digital-literacy sessions लें।",
          },
          {
            tEn: "AI curriculum contributor",
            tHi: "AI curriculum contributor",
            dEn: "Co-create age-appropriate AI learning modules.",
            dHi: "आयु-अनुकूल AI learning modules मिलकर बनाइए।",
          },
          {
            tEn: "Language translator",
            tHi: "भाषा अनुवादक",
            dEn: "Translate content to Hindi and regional languages.",
            dHi: "हमारी सामग्री को हिंदी और क्षेत्रीय भाषाओं में अनुवाद कीजिए।",
          },
          {
            tEn: "Tech & product",
            tHi: "Tech एवं product",
            dEn: "Help build our LMS, data pipelines and learner portal.",
            dHi: "हमारा LMS, data pipelines और learner portal बनाने में मदद कीजिए।",
          },
          {
            tEn: "Research & policy",
            tHi: "Research एवं नीति",
            dEn: "Co-author briefs on responsible AI in education.",
            dHi: "शिक्षा में ज़िम्मेदार AI पर briefs सह-लेखक के रूप में लिखिए।",
          },
          {
            tEn: "CSR & partnerships",
            tHi: "CSR एवं साझेदारी",
            dEn: "Introduce us to corporates, foundations, schools.",
            dHi: "हमें corporates, foundations और स्कूलों से परिचय कराइए।",
          },
        ].map((r) => (
          <div key={r.tEn} className="rounded-xl border border-slate-200 p-6">
            <div className="font-semibold">
              <span className="lang-en">{r.tEn}</span>
              <span className="lang-hi">{r.tHi}</span>
            </div>
            <div className="mt-2 text-sm text-slate-600">
              <span className="lang-en">{r.dEn}</span>
              <span className="lang-hi">{r.dHi}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-sky-50 border border-sky-100 p-8">
        <h2 className="text-2xl font-semibold">
          <span className="lang-en">Ready to start?</span>
          <span className="lang-hi">शुरू करने के लिए तैयार?</span>
        </h2>
        <p className="lang-en mt-2 text-slate-700">
          Write to us at{" "}
          <a className="text-sky-700 underline" href="mailto:info@digitarth.in">
            info@digitarth.in
          </a>{" "}
          with your interests and availability — or use our{" "}
          <Link href="/contact" className="text-sky-700 underline">contact form</Link>.
        </p>
        <p className="lang-hi mt-2 text-slate-700">
          अपनी रुचियाँ और उपलब्धता के साथ हमें लिखिए:{" "}
          <a className="text-sky-700 underline" href="mailto:info@digitarth.in">
            info@digitarth.in
          </a>{" "}
          — या हमारा{" "}
          <Link href="/contact" className="text-sky-700 underline">contact form</Link>{" "}
          भरिए।
        </p>
        <p className="lang-en mt-3 text-xs text-slate-500">
          Digitarth Foundation is a safe-workplace organisation. All volunteers accept our
          Code of Conduct, Child-Protection Policy and POSH Policy before
          deployment.
        </p>
        <p className="lang-hi mt-3 text-xs text-slate-500">
          Digitarth Foundation एक safe-workplace संस्था है। सभी volunteers
          deployment से पहले हमारी Code of Conduct, Child-Protection Policy और
          POSH Policy को स्वीकार करते हैं।
        </p>
      </div>
    </div>
  );
}
