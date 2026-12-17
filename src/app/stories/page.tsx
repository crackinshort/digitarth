import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Stories — real people, real digital & AI literacy wins | Digitarth Foundation",
  description:
    "Share a true story of a digital safety save, a first AI use, or a classroom success. Submissions help us learn what works across Bharat.",
};

type SampleStory = {
  title: { en: string; hi: string };
  byline: string; // e.g. "— Aasha, Class 10, Lucknow (as told to Digitarth volunteer)"
  body: { en: string; hi: string };
  takeaway: { en: string; hi: string };
};

const samples: SampleStory[] = [
  {
    title: {
      en: "Mother almost sent ₹3 lakh. 1930 stopped it.",
      hi: "माँ लगभग ₹3 लाख भेजने वाली थीं। 1930 ने रोका।",
    },
    byline:
      "— Illustrative sample. Real stories from readers will appear here with consent.",
    body: {
      en: "My 64-year-old mother in Gorakhpur got a WhatsApp video call from a man in CBI uniform, saying a courier in her name had drugs in it and she had to transfer ₹3 lakh to a 'safe RBI account' in 30 minutes or face arrest. She was shaking when she called me. I told her three things: close the bank app, hang up on them, and we'll call 1930 together. We did. The I4C operator was calm and clear. The cheating money was never sent. My mother now says the one thing she tells every neighbour is: 'Any video call about police — pehle apne beta ko phone karo.'",
      hi: "गोरखपुर में मेरी 64 साल की माँ को WhatsApp पर एक CBI वर्दी वाले का video call आया — उनके नाम का courier drug के साथ पकड़ा गया है, 30 मिनट में ₹3 लाख 'सुरक्षित RBI खाते' में भेजो या गिरफ़्तारी। उन्होंने काँपते हाथों से मुझे call किया। मैंने तीन बातें कहीं: bank app बंद करो, call काटो, और हम साथ 1930 पर call करेंगे। हमने किया। I4C operator शांत और स्पष्ट था। धोखे का पैसा कभी नहीं गया। माँ अब हर पड़ोसी को एक ही बात कहती हैं: 'पुलिस वाला कोई भी video call आए — पहले अपने बेटे को phone करो।'",
    },
    takeaway: {
      en: "Teach ONE older person in your family: any video call from 'police' = hang up and call 1930.",
      hi: "परिवार के एक बुज़ुर्ग को सिखाएँ: 'पुलिस' का कोई भी video call = call काटो और 1930 पर call करो।",
    },
  },
  {
    title: {
      en: "A Class 8 teacher saved 6 hours a week with one AI prompt.",
      hi: "एक Class 8 शिक्षिका ने एक AI prompt से हफ़्ते के 6 घंटे बचाए।",
    },
    byline:
      "— Illustrative sample. Real stories from readers will appear here with consent.",
    body: {
      en: "I teach Class 8 Science at a school in Jaipur. Making three difficulty-levels of worksheets for every chapter used to take me my entire Saturday. I tried the R-T-C-F prompt from the Digitarth lesson: 'Act as a CBSE Class 7 Science teacher…' and asked for three versions of a worksheet on the chapter I was teaching. The first version was mediocre. I added 'use real Jaipur examples, keep answers in both English and simple Hindi', and the second version was good. I now spend 45 minutes on worksheets instead of 6 hours. I use the time to actually sit with my weakest five students.",
      hi: "मैं जयपुर के एक स्कूल में Class 8 Science पढ़ाती हूँ। हर chapter की तीन level की worksheet बनाने में मेरा पूरा शनिवार जाता था। मैंने Digitarth पाठ का R-T-C-F prompt आज़माया: 'Act as a CBSE Class 7 Science teacher…' और chapter पर तीन version माँगे। पहला ठीक-ठाक था। मैंने जोड़ा 'जयपुर के असली उदाहरण use करो, जवाब simple हिन्दी और English दोनों में रखो' — दूसरा version अच्छा था। अब worksheet पर 6 घंटे की जगह 45 मिनट लगते हैं। बचा समय मैं अपने 5 सबसे कमज़ोर छात्रों के साथ बिताती हूँ।",
    },
    takeaway: {
      en: "Good AI use starts with clear context. Add 'use local examples' to any prompt — the answer gets 10x more useful.",
      hi: "AI का अच्छा उपयोग साफ़ context से शुरू होता है। किसी भी prompt में 'local उदाहरण use करो' जोड़ें — जवाब 10 गुना बेहतर होगा।",
    },
  },
];

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div
        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
        style={{
          borderColor: "rgba(26,34,56,0.15)",
          background: "rgba(249,112,98,0.08)",
          color: "var(--coral)",
        }}
      >
        <span>●</span> Stories · कहानियाँ
      </div>

      <h1
        className="mt-4 text-4xl md:text-6xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        Real people, real wins.
        <br />
        <span style={{ color: "var(--coral)" }}>असली लोग, असली जीत।</span>
      </h1>

      <p className="mt-4 text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        A UPI fraud caught in time. A first prompt that worked. A classroom
        where AI finally made sense. Your story could help thousands of other
        Bhartiyas.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          समय पर पकड़ा गया UPI धोखा। पहला prompt जो चला। एक कक्षा जहाँ AI
          आख़िरकार समझ आई। आपकी कहानी हज़ारों अन्य भारतीयों की मदद कर सकती है।
        </span>
      </p>

      {/* Submission block */}
      <div
        className="mt-10 rounded-3xl border-2 p-6 md:p-8"
        style={{
          borderColor: "rgba(13,148,136,0.35)",
          background: "rgba(13,148,136,0.06)",
        }}
      >
        <h2 className="text-2xl font-bold" style={{ color: "var(--ink)" }}>
          Share your story · अपनी कहानी भेजें
        </h2>
        <p className="mt-3 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          Email <strong>stories@digitarth.in</strong> or{" "}
          <Link href="/contact" className="underline" style={{ color: "var(--teal-700)" }}>
            use the contact form
          </Link>
          . Keep it short — 4 to 8 sentences is perfect. Include:
        </p>

        <ul
          className="mt-4 list-disc ml-5 space-y-1 text-sm"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          <li>
            <strong>What happened</strong> — the one situation (UPI save, AI
            help, classroom moment).
          </li>
          <li>
            <strong>What you did</strong> — the one or two steps that worked.
          </li>
          <li>
            <strong>What changed</strong> — the result in one line.
          </li>
          <li>
            <strong>How you want to be credited</strong> — full name /
            first-name only / anonymous. We will never publish your contact
            details.
          </li>
          <li>
            <strong>Permission</strong> — a one-line &quot;I give Digitarth
            Foundation permission to publish this story on digitarth.in and
            its social channels.&quot;
          </li>
        </ul>

        <div
          className="mt-5 rounded-xl p-4 text-sm"
          style={{
            background: "rgba(244,201,93,0.14)",
            color: "rgba(26,34,56,0.9)",
          }}
        >
          <strong style={{ color: "#8a6a10" }}>Please do not share:</strong>{" "}
          bank details, transaction IDs, UPI PINs, Aadhaar / PAN numbers, FIR
          numbers, full phone numbers, or anyone else&apos;s name without
          their written consent. If your story names a minor, send your
          parent/guardian&apos;s written consent too.
          <br />
          <span style={{ color: "rgba(26,34,56,0.6)" }}>
            <strong>कृपया share न करें:</strong> बैंक details, transaction
            ID, UPI PIN, Aadhaar / PAN नंबर, FIR नंबर, पूरे phone नंबर, या किसी और
            का नाम बिना उनकी लिखित अनुमति के। नाबालिग का नाम हो तो अभिभावक की
            लिखित अनुमति साथ भेजें।
          </span>
        </div>
      </div>

      {/* How we handle a story */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold" style={{ color: "var(--ink)" }}>
          How we handle every story · हर कहानी के साथ हम क्या करते हैं
        </h2>
        <ol
          className="mt-4 list-decimal ml-6 space-y-2 text-sm"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          <li>
            A Digitarth volunteer reads the story and, if needed, speaks with
            you to confirm the facts.
          </li>
          <li>
            We edit for length and clarity — never for drama. The edited
            version is sent back to you for approval before it goes live.
          </li>
          <li>
            We remove or mask any sensitive information you may have included
            by habit (phone numbers, exact amounts, specific account hints).
          </li>
          <li>
            If the story names any other person, we ask you to get their
            written OK before we publish.
          </li>
          <li>
            You can ask us to take the story down any time — no reason needed.
            Write to <strong>info@digitarth.in</strong>.
          </li>
        </ol>
      </section>

      {/* Sample stories (illustrative) */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold" style={{ color: "var(--ink)" }}>
          What a published story looks like
        </h2>
        <p className="text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
          प्रकाशित कहानी कैसी दिखती है
        </p>
        <p
          className="mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: "rgba(244,201,93,0.14)", color: "#8a6a10" }}
        >
          Illustrative samples — not real people yet
        </p>

        <div className="mt-6 space-y-8">
          {samples.map((s, i) => (
            <article
              key={i}
              className="rounded-2xl border bg-white p-6 md:p-7"
              style={{ borderColor: "rgba(26,34,56,0.1)" }}
            >
              <h3 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: "var(--ink)" }}>
                {s.title.en}
                <span
                  className="block text-base font-normal mt-1"
                  style={{ color: "rgba(26,34,56,0.65)" }}
                >
                  {s.title.hi}
                </span>
              </h3>

              <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>
                {s.body.en}
              </p>
              <p className="mt-3 text-base leading-relaxed" style={{ color: "rgba(26,34,56,0.6)" }}>
                {s.body.hi}
              </p>

              <div
                className="mt-4 text-xs italic"
                style={{ color: "rgba(26,34,56,0.5)" }}
              >
                {s.byline}
              </div>

              <div
                className="mt-5 rounded-xl p-3 text-sm"
                style={{ background: "rgba(13,148,136,0.08)" }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--teal-700)" }}
                >
                  One line to take away · एक बात याद रखें
                </div>
                <div className="mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>
                  {s.takeaway.en}
                </div>
                <div className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>
                  {s.takeaway.hi}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA back */}
      <div
        className="mt-16 rounded-2xl border p-6"
        style={{
          borderColor: "rgba(26,34,56,0.1)",
          background: "rgba(249,112,98,0.05)",
        }}
      >
        <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
          Ready to send? · भेजने के लिए तैयार?
        </div>
        <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          Email{" "}
          <a
            href="mailto:stories@digitarth.in"
            className="underline"
            style={{ color: "var(--coral)" }}
          >
            stories@digitarth.in
          </a>{" "}
          or{" "}
          <Link href="/contact" className="underline" style={{ color: "var(--coral)" }}>
            open the contact form
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
