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
              Digitarth Foundation · Section 8 non-profit
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]" style={{ color: "var(--ink)" }}>
              Digital &amp; AI literacy<br />
              for every{" "}
              <span style={{ color: "var(--coral)" }}>Bhartiya</span>.
            </h1>
            <p className="mt-6 text-lg md:text-xl" style={{ color: "rgba(26,34,56,0.75)" }}>
              From a village anganwadi to a city classroom — we bring
              age-appropriate digital and AI learning to every corner of
              Bharat.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/volunteer"
                className="inline-flex items-center rounded-full px-6 py-3 text-white font-medium hover:opacity-90 transition"
                style={{ background: "var(--coral)" }}
              >
                Volunteer with us →
              </Link>
              <Link
                href="/mission-vision"
                className="inline-flex items-center rounded-full border-2 px-6 py-3 font-medium hover:opacity-70 transition"
                style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
              >
                Our mission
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
                <div className="mt-2 text-sm uppercase tracking-wider opacity-80">
                  Learners we aim to reach by 2030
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
              What we do
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
              Three programs. One mission.
            </h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
            Built around India&apos;s national priorities and SDG 4 (Quality
            Education).
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Digital Literacy",
              body: "Device, internet, UPI, DigiLocker and online-safety skills — building on PMGDISHA.",
              bg: "var(--coral)",
              fg: "#fff",
            },
            {
              title: "AI Literacy",
              body: "Age-appropriate AI fundamentals, responsible use, prompt-craft and ethics — aligned with IndiaAI Mission.",
              bg: "var(--teal)",
              fg: "#fff",
            },
            {
              title: "Train the Trainer",
              body: "We certify local educators and SHG leaders so every village gains a resident digital guide.",
              bg: "var(--cream)",
              fg: "var(--ink)",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-3xl p-8 hover:-translate-y-1 transition"
              style={{ background: c.bg, color: c.fg }}
            >
              <div
                className="h-12 w-12 rounded-2xl grid place-items-center text-xl font-bold"
                style={{
                  background: c.fg === "#fff" ? "rgba(255,255,255,0.2)" : "var(--mustard)",
                }}
              >
                {c.title[0]}
              </div>
              <h3 className="mt-6 font-bold text-xl">{c.title}</h3>
              <p className="mt-3 text-sm opacity-90 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--cream)" }}>
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-sm font-medium" style={{ color: "var(--coral)" }}>
            Aligned with India&apos;s digital future
          </div>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
            Built on national frameworks.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4 text-sm">
            {[
              ["Digital India", "Universal digital inclusion"],
              ["NEP 2020", "Foundational & futures literacy"],
              ["IndiaAI Mission", "Responsible AI for all"],
              ["Viksit Bharat 2047", "Skills for a developed India"],
            ].map(([t, d]) => (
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
                <div className="mt-1" style={{ color: "rgba(26,34,56,0.65)" }}>
                  {d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
          Help bridge India&apos;s{" "}
          <span style={{ color: "var(--teal)" }}>AI divide</span>.
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(26,34,56,0.7)" }}>
          Student, teacher, technologist, CSR leader — there&apos;s a seat for
          you at this table.
        </p>
        <div className="mt-8 flex justify-center gap-3 flex-wrap">
          <Link
            href="/volunteer"
            className="rounded-full px-6 py-3 text-white font-medium hover:opacity-90 transition"
            style={{ background: "var(--coral)" }}
          >
            Volunteer
          </Link>
          <Link
            href="/contact"
            className="rounded-full border-2 px-6 py-3 font-medium hover:opacity-70 transition"
            style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
          >
            Partner with us
          </Link>
        </div>
      </section>
    </>
  );
}
