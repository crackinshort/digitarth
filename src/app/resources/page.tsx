import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Curated free digital and AI literacy resources from Government of India (MeitY, NCERT, IndiaAI, NPCI, I4C) and trusted global bodies.",
};

type Resource = {
  title: string;
  org: string;
  what: string;
  url: string;
  audience: string;
  free: boolean;
};

type Section = {
  id: string;
  name: { en: string; hi: string };
  intro: string;
  items: Resource[];
};

const sections: Section[] = [
  {
    id: "govt-india",
    name: { en: "Government of India", hi: "भारत सरकार" },
    intro:
      "Official programs and portals. Free, authoritative, available across India.",
    items: [
      {
        title: "Digital India",
        org: "MeitY",
        what: "Umbrella programme for a digitally empowered society  -  services, infrastructure, literacy.",
        url: "https://www.digitalindia.gov.in/",
        audience: "All citizens",
        free: true,
      },
      {
        title: "IndiaAI Mission",
        org: "MeitY",
        what: "National AI mission  -  datasets, compute, skilling, safe AI.",
        url: "https://indiaai.gov.in/",
        audience: "Students, developers, educators",
        free: true,
      },
      {
        title: "PMGDISHA  -  Pradhan Mantri Gramin Digital Saksharta Abhiyaan",
        org: "MeitY / CSC",
        what: "Rural digital literacy  -  6 crore households trained. Free courses via CSC.",
        url: "https://www.pmgdisha.in/",
        audience: "Rural adults",
        free: true,
      },
      {
        title: "DIKSHA",
        org: "NCERT / MoE",
        what: "National platform for school education  -  teachers, students, parents. Content in 30+ languages.",
        url: "https://diksha.gov.in/",
        audience: "K-12 teachers and students",
        free: true,
      },
      {
        title: "SWAYAM",
        org: "Ministry of Education",
        what: "Free online courses from IITs, IIMs, IGNOU  -  school to PhD.",
        url: "https://swayam.gov.in/",
        audience: "Students, adult learners",
        free: true,
      },
      {
        title: "NIELIT courses",
        org: "NIELIT (MeitY)",
        what: "Digital skills certifications  -  CCC, O Level, AI, cyber-security. Many free or subsidised.",
        url: "https://nielit.gov.in/",
        audience: "Adults, jobseekers",
        free: true,
      },
      {
        title: "National Cyber Crime Portal  -  cybercrime.gov.in",
        org: "I4C, MHA",
        what: "Report cybercrime (financial fraud, deepfakes, online abuse). Helpline 1930.",
        url: "https://cybercrime.gov.in/",
        audience: "All citizens",
        free: true,
      },
      {
        title: "Cyber Dost",
        org: "MHA",
        what: "Daily cyber-safety tips on X, Facebook, Instagram  -  in Hindi and English.",
        url: "https://x.com/CyberDost",
        audience: "All citizens",
        free: true,
      },
      {
        title: "Safe Banking  -  RBI Kehta Hai",
        org: "Reserve Bank of India",
        what: "Public awareness on UPI safety, digital payments, loan apps.",
        url: "https://www.rbi.org.in/commonperson/english/scripts/aboutus.aspx",
        audience: "All citizens",
        free: true,
      },
    ],
  },
  {
    id: "ai-learning",
    name: { en: "Learn AI  -  free courses", hi: "AI सीखें  -  मुफ़्त कोर्स" },
    intro:
      "Trusted beginner-friendly AI courses from Indian and global institutions.",
    items: [
      {
        title: "AI For All (Intel + CBSE)",
        org: "Intel · CBSE",
        what: "4-hour self-paced intro to AI for citizens. Hindi + English.",
        url: "https://ai-for-all.in/",
        audience: "Beginners, students",
        free: true,
      },
      {
        title: "Elements of AI",
        org: "University of Helsinki",
        what: "Globally respected free intro to AI  -  no code needed.",
        url: "https://www.elementsofai.com/",
        audience: "Beginners",
        free: true,
      },
      {
        title: "Google AI Essentials",
        org: "Google (via Coursera)",
        what: "Beginner AI course  -  uses Gemini. Free to audit.",
        url: "https://grow.google/ai-essentials/",
        audience: "Working adults",
        free: true,
      },
      {
        title: "NPTEL  -  Introduction to AI",
        org: "IIT Madras",
        what: "Free university-grade course. Certificate available.",
        url: "https://nptel.ac.in/",
        audience: "Students",
        free: true,
      },
    ],
  },
  {
    id: "educators",
    name: { en: "For educators", hi: "शिक्षकों के लिए" },
    intro: "Classroom-ready AI and digital literacy material.",
    items: [
      {
        title: "AI Curriculum  -  CBSE (Classes 6 - 12)",
        org: "CBSE",
        what: "Official AI textbooks and teacher handbooks, downloadable PDFs.",
        url: "https://cbseacademic.nic.in/ai.html",
        audience: "K-12 teachers",
        free: true,
      },
      {
        title: "NEP 2020  -  National Education Policy",
        org: "Ministry of Education",
        what: "The policy document that frames NEP-aligned learning design.",
        url: "https://www.education.gov.in/nep/about-nep",
        audience: "Educators, NGOs",
        free: true,
      },
      {
        title: "UNESCO  -  AI in Education",
        org: "UNESCO",
        what: "Global guidance on AI for teaching and learning.",
        url: "https://www.unesco.org/en/digital-education/artificial-intelligence",
        audience: "Educators, policymakers",
        free: true,
      },
      {
        title: "Google Teacher Center",
        org: "Google for Education",
        what: "Classroom tech training  -  free, India-specific tracks available.",
        url: "https://edu.google.com/for-educators/",
        audience: "Teachers",
        free: true,
      },
    ],
  },
  {
    id: "safety",
    name: { en: "Online safety", hi: "ऑनलाइन सुरक्षा" },
    intro: "Help lines, reporting, and safety guides.",
    items: [
      {
        title: "1930  -  National Cyber Crime Helpline",
        org: "I4C, MHA",
        what: "Call 1930 within 24 hours of financial fraud to freeze transactions.",
        url: "https://cybercrime.gov.in/Webform/Helpline.aspx",
        audience: "All citizens",
        free: true,
      },
      {
        title: "Sanchar Saathi",
        org: "Dept. of Telecommunications",
        what: "Check mobile connections in your name, block lost phones, report suspicious calls.",
        url: "https://www.sancharsaathi.gov.in/",
        audience: "All citizens",
        free: true,
      },
      {
        title: "Chakshu  -  report suspected fraud communications",
        org: "DoT",
        what: "Report suspicious calls / SMS / WhatsApp. Part of Sanchar Saathi.",
        url: "https://sancharsaathi.gov.in/sfc/",
        audience: "All citizens",
        free: true,
      },
      {
        title: "ISEA  -  Information Security Education & Awareness",
        org: "MeitY",
        what: "Posters, videos, courses on online safety in multiple Indian languages.",
        url: "https://www.isea.gov.in/",
        audience: "All citizens, schools",
        free: true,
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div
        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
        style={{
          borderColor: "rgba(26,34,56,0.15)",
          background: "rgba(249,112,98,0.08)",
          color: "var(--coral)",
        }}
      >
        <span>●</span> Resources · संसाधन
      </div>

      <h1
        className="mt-4 text-4xl md:text-5xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        <span className="lang-en">Everything we trust, in one place.</span>
        <span className="lang-hi">हम जिन पर भरोसा करते हैं  -  एक जगह।</span>
      </h1>
      <p className="lang-en mt-3 max-w-2xl" style={{ color: "rgba(26,34,56,0.75)" }}>
        Curated, free, from Government of India, UGC-trusted institutions and global bodies.
        Every link below is free to use.
      </p>
      <p className="lang-hi mt-3 max-w-2xl" style={{ color: "rgba(26,34,56,0.75)" }}>
        भारत सरकार, UGC-trusted संस्थानों और वैश्विक निकायों से चुनी गई, मुफ़्त
        संसाधन-सूची। नीचे दिए सभी links मुफ़्त हैं।
      </p>

      {/* TOC */}
      <nav className="mt-8 flex flex-wrap gap-2">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border px-3 py-1 text-sm transition hover:-translate-y-0.5"
            style={{
              borderColor: "rgba(26,34,56,0.15)",
              color: "var(--ink)",
              background: "#fff",
            }}
          >
            <span className="lang-en">{s.name.en}</span>
            <span className="lang-hi">{s.name.hi}</span>
          </a>
        ))}
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mt-16 scroll-mt-20">
          <div
            className="border-b-2 pb-3"
            style={{ borderColor: "var(--teal)" }}
          >
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--ink)" }}>
              <span className="lang-en">{s.name.en}</span>
              <span className="lang-hi">{s.name.hi}</span>
            </h2>
            <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
              {s.intro}
            </p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {s.items.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-sm bg-white"
                style={{ borderColor: "rgba(26,34,56,0.1)" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--teal-700)" }}
                    >
                      {r.org}
                    </div>
                    <div className="mt-1 font-semibold text-lg" style={{ color: "var(--ink)" }}>
                      {r.title}
                    </div>
                  </div>
                  {r.free && (
                    <span
                      className="shrink-0 text-xs px-2 py-0.5 rounded-full font-semibold"
                      style={{ background: "rgba(13,148,136,0.1)", color: "var(--teal-700)" }}
                    >
                      Free
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
                  {r.what}
                </p>
                <div className="mt-3 text-xs" style={{ color: "rgba(26,34,56,0.55)" }}>
                  👤 {r.audience}
                </div>
                <div className="mt-3 text-sm font-medium" style={{ color: "var(--coral)" }}>
                  Visit site ↗
                </div>
              </a>
            ))}
          </div>
        </section>
      ))}

      <div
        className="mt-20 rounded-2xl border p-6 text-sm"
        style={{
          borderColor: "rgba(26,34,56,0.1)",
          background: "rgba(249,112,98,0.05)",
          color: "rgba(26,34,56,0.8)",
        }}
      >
        <div className="lang-en">
          <strong style={{ color: "var(--ink)" }}>Found a broken link or know a resource we should add?</strong>{" "}
          Tell us at info@digitarth.in  -  we update this page monthly.
        </div>
        <div className="lang-hi">
          <strong style={{ color: "var(--ink)" }}>कोई link काम नहीं कर रहा, या कोई resource जोड़ना चाहिए?</strong>{" "}
          हमें info@digitarth.in पर बताइए  -  यह पृष्ठ हर महीने update होता है।
        </div>
      </div>
    </div>
  );
}
