import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(1200px 500px at 85% 0%, rgba(249,112,98,0.18), transparent 60%), radial-gradient(900px 400px at 10% 100%, rgba(13,148,136,0.18), transparent 60%), var(--cream-50)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-3">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
              style={{ background: "rgba(13,148,136,0.1)", color: "var(--teal-700)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--coral)" }} />
              <span className="lang-en">Digitarth Foundation · Section 8 non-profit</span>
              <span className="lang-hi">Digitarth Foundation · Section 8 गैर-लाभकारी</span>
            </span>
            <h1 className="lang-en mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]" style={{ color: "var(--ink)" }}>
              Digital &amp; AI literacy<br />
              for every{" "}
              <span style={{ color: "var(--coral)" }}>Bhartiya</span>.
            </h1>
            <h1 className="lang-hi mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]" style={{ color: "var(--ink)" }}>
              हर{" "}
              <span style={{ color: "var(--coral)" }}>भारतीय</span>{" "}
              के लिए<br />
              डिजिटल और AI साक्षरता।
            </h1>
            <p className="lang-en mt-6 text-lg md:text-xl" style={{ color: "rgba(26,34,56,0.75)" }}>
              From a village anganwadi to a city classroom  -  we bring
              age-appropriate digital and AI learning to every corner of
              Bharat.
            </p>
            <p className="lang-hi mt-6 text-lg md:text-xl" style={{ color: "rgba(26,34,56,0.75)" }}>
              गाँव के आँगनवाड़ी से शहर की कक्षा तक  -  हम भारत के हर कोने में
              उम्र-अनुकूल डिजिटल और AI शिक्षा लाते हैं।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/volunteer"
                className="inline-flex items-center rounded-full px-6 py-3 text-white font-medium hover:opacity-90 transition"
                style={{ background: "var(--coral)" }}
              >
                <span className="lang-en">Volunteer with us →</span>
                <span className="lang-hi">हमारे साथ Volunteer करें →</span>
              </Link>
              <Link
                href="/mission-vision"
                className="inline-flex items-center rounded-full border-2 px-6 py-3 font-medium hover:opacity-70 transition"
                style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
              >
                <span className="lang-en">Our mission</span>
                <span className="lang-hi">हमारा लक्ष्य</span>
              </Link>
            </div>
          </div>
          <div className="md:col-span-2 relative">
            <div
              className="aspect-square rounded-[2rem] p-8 flex items-end relative overflow-hidden"
              style={{ background: "var(--ink)" }}
            >
              <div
                className="absolute -top-10 -right-10 h-40 w-40 rounded-full"
                style={{ background: "var(--coral)", opacity: 0.6 }}
              />
              <div
                className="absolute top-20 -left-10 h-32 w-32 rounded-full"
                style={{ background: "var(--teal)", opacity: 0.5 }}
              />
              <div
                className="absolute top-10 right-10 h-12 w-12 rounded-full"
                style={{ background: "var(--mustard)" }}
              />
              <div className="relative text-white">
                <div className="text-6xl md:text-7xl font-bold">1M+</div>
                <div className="lang-en mt-2 text-sm uppercase tracking-wider opacity-80">
                  Learners we aim to reach by 2030
                </div>
                <div className="lang-hi mt-2 text-sm uppercase tracking-wider opacity-80">
                  2030 तक जिन learners तक पहुँचना है
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <div className="text-sm font-medium" style={{ color: "var(--coral)" }}>
              <span className="lang-en">What we do</span>
              <span className="lang-hi">हम क्या करते हैं</span>
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
              <span className="lang-en">Three programs. One mission.</span>
              <span className="lang-hi">तीन कार्यक्रम। एक लक्ष्य।</span>
            </h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
            <span className="lang-en">Built around India&apos;s national priorities and SDG 4 (Quality Education).</span>
            <span className="lang-hi">भारत की राष्ट्रीय प्राथमिकताओं और SDG 4 (गुणवत्ता शिक्षा) पर आधारित।</span>
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              titleEn: "Digital Literacy",
              titleHi: "डिजिटल साक्षरता",
              bodyEn: "Device, internet, UPI, DigiLocker and online-safety skills  -  building on PMGDISHA.",
              bodyHi: "डिवाइस, इंटरनेट, UPI, DigiLocker और online-safety कौशल  -  PMGDISHA पर आधारित।",
              bg: "var(--coral)",
              fg: "#fff",
            },
            {
              titleEn: "AI Literacy",
              titleHi: "AI साक्षरता",
              bodyEn: "Age-appropriate AI fundamentals, responsible use, prompt-craft and ethics  -  aligned with IndiaAI Mission.",
              bodyHi: "उम्र-अनुकूल AI की बुनियाद, ज़िम्मेदार उपयोग, prompt-craft और नैतिकता  -  IndiaAI Mission के अनुरूप।",
              bg: "var(--teal)",
              fg: "#fff",
            },
            {
              titleEn: "Train the Trainer",
              titleHi: "Train the Trainer",
              bodyEn: "We certify local educators and SHG leaders so every village gains a resident digital guide.",
              bodyHi: "हम स्थानीय शिक्षकों और SHG leaders को प्रमाणित करते हैं ताकि हर गाँव में निवासी डिजिटल guide हो।",
              bg: "var(--cream)",
              fg: "var(--ink)",
            },
          ].map((c) => (
            <div
              key={c.titleEn}
              className="rounded-3xl p-8 hover:-translate-y-1 transition"
              style={{ background: c.bg, color: c.fg }}
            >
              <div
                className="h-12 w-12 rounded-2xl grid place-items-center text-xl font-bold"
                style={{
                  background: c.fg === "#fff" ? "rgba(255,255,255,0.2)" : "var(--mustard)",
                }}
              >
                {c.titleEn[0]}
              </div>
              <h3 className="mt-6 font-bold text-xl">
                <span className="lang-en">{c.titleEn}</span>
                <span className="lang-hi">{c.titleHi}</span>
              </h3>
              <p className="lang-en mt-3 text-sm opacity-90 leading-relaxed">{c.bodyEn}</p>
              <p className="lang-hi mt-3 text-sm opacity-90 leading-relaxed">{c.bodyHi}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--cream)" }}>
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-sm font-medium" style={{ color: "var(--coral)" }}>
            <span className="lang-en">Aligned with India&apos;s digital future</span>
            <span className="lang-hi">भारत के डिजिटल भविष्य के साथ</span>
          </div>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
            <span className="lang-en">Built on national frameworks.</span>
            <span className="lang-hi">राष्ट्रीय framework पर आधारित।</span>
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4 text-sm">
            {[
              { t: "Digital India", dEn: "Universal digital inclusion", dHi: "सार्वभौमिक डिजिटल समावेशन" },
              { t: "NEP 2020", dEn: "Foundational & futures literacy", dHi: "मूलभूत और भविष्य की साक्षरता" },
              { t: "IndiaAI Mission", dEn: "Responsible AI for all", dHi: "सबके लिए ज़िम्मेदार AI" },
              { t: "Viksit Bharat 2047", dEn: "Skills for a developed India", dHi: "विकसित भारत के लिए कौशल" },
            ].map(({ t, dEn, dHi }) => (
              <div
                key={t}
                className="rounded-2xl p-6 border-2"
                style={{
                  background: "var(--cream-50)",
                  borderColor: "rgba(26,34,56,0.08)",
                }}
              >
                <div className="font-bold" style={{ color: "var(--ink)" }}>
                  {t}
                </div>
                <div className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.65)" }}>
                  {dEn}
                </div>
                <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.65)" }}>
                  {dHi}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h2 className="lang-en text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
          Help bridge India&apos;s{" "}
          <span style={{ color: "var(--teal)" }}>AI divide</span>.
        </h2>
        <h2 className="lang-hi text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
          भारत के{" "}
          <span style={{ color: "var(--teal)" }}>AI अंतर</span>{" "}
          को पाटने में मदद करें।
        </h2>
        <p className="lang-en mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(26,34,56,0.7)" }}>
          Student, teacher, technologist, CSR leader  -  there&apos;s a seat for
          you at this table.
        </p>
        <p className="lang-hi mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(26,34,56,0.7)" }}>
          विद्यार्थी, शिक्षक, technologist, CSR leader  -  इस मेज़ पर आपके लिए भी जगह है।
        </p>
        <div className="mt-8 flex justify-center gap-3 flex-wrap">
          <Link
            href="/volunteer"
            className="rounded-full px-6 py-3 text-white font-medium hover:opacity-90 transition"
            style={{ background: "var(--coral)" }}
          >
            <span className="lang-en">Volunteer</span>
            <span className="lang-hi">Volunteer करें</span>
          </Link>
          <Link
            href="/contact"
            className="rounded-full border-2 px-6 py-3 font-medium hover:opacity-70 transition"
            style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
          >
            <span className="lang-en">Partner with us</span>
            <span className="lang-hi">Partner बनें</span>
          </Link>
        </div>
      </section>
    </>
  );
}
