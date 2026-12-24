import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Stories  -  real people, real wins",
  description:
    "Share a true story of a digital safety save, a first AI use, or a classroom success. Submissions help us learn what works across Bharat.",
};

type SampleStory = {
  title: { en: string; hi: string };
  byline: { en: string; hi: string };
  body: { en: string; hi: string };
  takeaway: { en: string; hi: string };
};

const samples: SampleStory[] = [
  {
    title: {
      en: "Mother almost sent ₹3 lakh. 1930 stopped it.",
      hi: "माँ लगभग ₹3 लाख भेजने वाली थीं। 1930 ने रोका।",
    },
    byline: {
      en: " -  Illustrative sample. Real stories from readers will appear here with consent.",
      hi: " -  उदाहरण-मात्र। पाठकों की असली कहानियाँ उनकी अनुमति से यहाँ छपेंगी।",
    },
    body: {
      en: "My 64-year-old mother in Gorakhpur got a WhatsApp video call from a man in CBI uniform, saying a courier in her name had drugs in it and she had to transfer ₹3 lakh to a 'safe RBI account' in 30 minutes or face arrest. She was shaking when she called me. I told her three things: close the bank app, hang up on them, and we'll call 1930 together. We did. The I4C operator was calm and clear. The cheating money was never sent. My mother now says the one thing she tells every neighbour is: 'Any video call about police  -  pehle apne beta ko phone karo.'",
      hi: "गोरखपुर में मेरी 64 साल की माँ को WhatsApp पर एक CBI वर्दी वाले का video call आया  -  उनके नाम का courier drug के साथ पकड़ा गया है, 30 मिनट में ₹3 लाख 'सुरक्षित RBI खाते' में भेजो या गिरफ़्तारी। उन्होंने काँपते हाथों से मुझे call किया। मैंने तीन बातें कहीं: bank app बंद करो, call काटो, और हम साथ 1930 पर call करेंगे। हमने किया। I4C operator शांत और स्पष्ट था। धोखे का पैसा कभी नहीं गया। माँ अब हर पड़ोसी को एक ही बात कहती हैं: 'पुलिस वाला कोई भी video call आए  -  पहले अपने बेटे को phone करो।'",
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
    byline: {
      en: " -  Illustrative sample. Real stories from readers will appear here with consent.",
      hi: " -  उदाहरण-मात्र। पाठकों की असली कहानियाँ उनकी अनुमति से यहाँ छपेंगी।",
    },
    body: {
      en: "I teach Class 8 Science at a school in Jaipur. Making three difficulty-levels of worksheets for every chapter used to take me my entire Saturday. I tried the R-T-C-F prompt from the Digitarth lesson: 'Act as a CBSE Class 7 Science teacher…' and asked for three versions of a worksheet on the chapter I was teaching. The first version was mediocre. I added 'use real Jaipur examples, keep answers in both English and simple Hindi', and the second version was good. I now spend 45 minutes on worksheets instead of 6 hours. I use the time to actually sit with my weakest five students.",
      hi: "मैं जयपुर के एक स्कूल में Class 8 Science पढ़ाती हूँ। हर chapter की तीन level की worksheet बनाने में मेरा पूरा शनिवार जाता था। मैंने Digitarth पाठ का R-T-C-F prompt आज़माया: 'Act as a CBSE Class 7 Science teacher…' और chapter पर तीन version माँगे। पहला ठीक-ठाक था। मैंने जोड़ा 'जयपुर के असली उदाहरण use करो, जवाब simple हिन्दी और English दोनों में रखो'  -  दूसरा version अच्छा था। अब worksheet पर 6 घंटे की जगह 45 मिनट लगते हैं। बचा समय मैं अपने 5 सबसे कमज़ोर छात्रों के साथ बिताती हूँ।",
    },
    takeaway: {
      en: "Good AI use starts with clear context. Add 'use local examples' to any prompt  -  the answer gets 10x more useful.",
      hi: "AI का अच्छा उपयोग साफ़ context से शुरू होता है। किसी भी prompt में 'local उदाहरण use करो' जोड़ें  -  जवाब 10 गुना बेहतर होगा।",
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
        <span>●</span>{" "}
        <span className="lang-en">Stories</span>
        <span className="lang-hi">कहानियाँ</span>
      </div>

      <h1
        className="mt-4 text-4xl md:text-6xl font-bold tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        <span className="lang-en">Real people, real wins.</span>
        <span className="lang-hi" style={{ color: "var(--coral)" }}>असली लोग, असली जीत।</span>
      </h1>

      <p className="lang-en mt-4 text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        A UPI fraud caught in time. A first prompt that worked. A classroom
        where AI finally made sense. Your story could help thousands of other
        Bhartiyas.
      </p>
      <p className="lang-hi mt-4 text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        समय पर पकड़ा गया UPI धोखा। पहला prompt जो चला। एक कक्षा जहाँ AI
        आख़िरकार समझ आई। आपकी कहानी हज़ारों अन्य भारतीयों की मदद कर सकती है।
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
          <span className="lang-en">Share your story</span>
          <span className="lang-hi">अपनी कहानी भेजें</span>
        </h2>
        <p className="lang-en mt-3 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          Email <strong>stories@digitarth.in</strong> or{" "}
          <Link href="/contact" className="underline" style={{ color: "var(--teal-700)" }}>
            use the contact form
          </Link>
          . Keep it short  -  4 to 8 sentences is perfect. Include:
        </p>
        <p className="lang-hi mt-3 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          <strong>stories@digitarth.in</strong> पर email करें या{" "}
          <Link href="/contact" className="underline" style={{ color: "var(--teal-700)" }}>
            contact form भरें
          </Link>
          । कहानी छोटी रखें  -  4 से 8 वाक्य सबसे अच्छे हैं। इनमें शामिल करें:
        </p>

        <ul
          className="mt-4 list-disc ml-5 space-y-1 text-sm"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          <li>
            <span className="lang-en">
              <strong>What happened</strong>  -  the one situation (UPI save, AI
              help, classroom moment).
            </span>
            <span className="lang-hi">
              <strong>क्या हुआ</strong>  -  एक घटना (UPI बचाव, AI की मदद,
              कक्षा का पल)।
            </span>
          </li>
          <li>
            <span className="lang-en">
              <strong>What you did</strong>  -  the one or two steps that worked.
            </span>
            <span className="lang-hi">
              <strong>आपने क्या किया</strong>  -  वो एक-दो कदम जो काम आए।
            </span>
          </li>
          <li>
            <span className="lang-en">
              <strong>What changed</strong>  -  the result in one line.
            </span>
            <span className="lang-hi">
              <strong>क्या बदला</strong>  -  एक पंक्ति में परिणाम।
            </span>
          </li>
          <li>
            <span className="lang-en">
              <strong>How you want to be credited</strong>  -  full name /
              first-name only / anonymous. We will never publish your contact
              details.
            </span>
            <span className="lang-hi">
              <strong>credit कैसे चाहिए</strong>  -  पूरा नाम / केवल पहला नाम /
              anonymous। आपका संपर्क विवरण हम कभी नहीं छापेंगे।
            </span>
          </li>
          <li>
            <span className="lang-en">
              <strong>Permission</strong>  -  a one-line &quot;I give Digitarth
              Foundation permission to publish this story on digitarth.in and
              its social channels.&quot;
            </span>
            <span className="lang-hi">
              <strong>अनुमति</strong>  -  एक पंक्ति &quot;मैं Digitarth
              Foundation को यह कहानी digitarth.in और उसके सामाजिक चैनलों पर
              प्रकाशित करने की अनुमति देता/देती हूँ।&quot;
            </span>
          </li>
        </ul>

        <div
          className="mt-5 rounded-xl p-4 text-sm"
          style={{
            background: "rgba(244,201,93,0.14)",
            color: "rgba(26,34,56,0.9)",
          }}
        >
          <div className="lang-en">
            <strong style={{ color: "#8a6a10" }}>Please do not share:</strong>{" "}
            bank details, transaction IDs, UPI PINs, Aadhaar / PAN numbers, FIR
            numbers, full phone numbers, or anyone else&apos;s name without
            their written consent. If your story names a minor, send your
            parent/guardian&apos;s written consent too.
          </div>
          <div className="lang-hi">
            <strong style={{ color: "#8a6a10" }}>कृपया share न करें:</strong>{" "}
            बैंक details, transaction ID, UPI PIN, Aadhaar / PAN नंबर, FIR
            नंबर, पूरे phone नंबर, या किसी और का नाम बिना उनकी लिखित अनुमति के।
            नाबालिग का नाम हो तो अभिभावक की लिखित अनुमति साथ भेजें।
          </div>
        </div>
      </div>

      {/* How we handle a story */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold" style={{ color: "var(--ink)" }}>
          <span className="lang-en">How we handle every story</span>
          <span className="lang-hi">हर कहानी के साथ हम क्या करते हैं</span>
        </h2>
        <ol
          className="mt-4 list-decimal ml-6 space-y-2 text-sm"
          style={{ color: "rgba(26,34,56,0.85)" }}
        >
          <li>
            <span className="lang-en">
              A Digitarth volunteer reads the story and, if needed, speaks with
              you to confirm the facts.
            </span>
            <span className="lang-hi">
              Digitarth का volunteer कहानी पढ़ता है और ज़रूरत पड़ने पर आपसे
              बात करके तथ्य confirm करता है।
            </span>
          </li>
          <li>
            <span className="lang-en">
              We edit for length and clarity  -  never for drama. The edited
              version is sent back to you for approval before it goes live.
            </span>
            <span className="lang-hi">
              हम केवल लंबाई और स्पष्टता के लिए edit करते हैं  -  नाटकीयता के लिए
              कभी नहीं। edited version प्रकाशन से पहले आपकी स्वीकृति के लिए भेजा
              जाता है।
            </span>
          </li>
          <li>
            <span className="lang-en">
              We remove or mask any sensitive information you may have included
              by habit (phone numbers, exact amounts, specific account hints).
            </span>
            <span className="lang-hi">
              आदतवश शामिल की गई संवेदनशील जानकारी (phone नंबर, सटीक राशि, specific
              खाते के संकेत) हम हटा देते हैं या mask कर देते हैं।
            </span>
          </li>
          <li>
            <span className="lang-en">
              If the story names any other person, we ask you to get their
              written OK before we publish.
            </span>
            <span className="lang-hi">
              कहानी में किसी और का नाम हो तो हम प्रकाशन से पहले उनकी लिखित
              सहमति लेने को कहते हैं।
            </span>
          </li>
          <li>
            <span className="lang-en">
              You can ask us to take the story down any time  -  no reason needed.
              Write to <strong>info@digitarth.in</strong>.
            </span>
            <span className="lang-hi">
              आप कभी भी कहानी हटाने का अनुरोध कर सकते हैं  -  कोई कारण ज़रूरी नहीं।
              लिखें <strong>info@digitarth.in</strong>।
            </span>
          </li>
        </ol>
      </section>

      {/* Sample stories (illustrative) */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold" style={{ color: "var(--ink)" }}>
          <span className="lang-en">What a published story looks like</span>
          <span className="lang-hi">प्रकाशित कहानी कैसी दिखती है</span>
        </h2>
        <p
          className="mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: "rgba(244,201,93,0.14)", color: "#8a6a10" }}
        >
          <span className="lang-en">Illustrative samples  -  not real people yet</span>
          <span className="lang-hi">उदाहरण मात्र  -  अभी असली लोग नहीं</span>
        </p>

        <div className="mt-6 space-y-8">
          {samples.map((s, i) => (
            <article
              key={i}
              className="rounded-2xl border bg-white p-6 md:p-7"
              style={{ borderColor: "rgba(26,34,56,0.1)" }}
            >
              <h3 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: "var(--ink)" }}>
                <span className="lang-en">{s.title.en}</span>
                <span className="lang-hi">{s.title.hi}</span>
              </h3>

              <p className="lang-en mt-4 text-base leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>
                {s.body.en}
              </p>
              <p className="lang-hi mt-4 text-base leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>
                {s.body.hi}
              </p>

              <div
                className="mt-4 text-xs italic"
                style={{ color: "rgba(26,34,56,0.5)" }}
              >
                <span className="lang-en">{s.byline.en}</span>
                <span className="lang-hi">{s.byline.hi}</span>
              </div>

              <div
                className="mt-5 rounded-xl p-3 text-sm"
                style={{ background: "rgba(13,148,136,0.08)" }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--teal-700)" }}
                >
                  <span className="lang-en">One line to take away</span>
                  <span className="lang-hi">एक बात याद रखें</span>
                </div>
                <div className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>
                  {s.takeaway.en}
                </div>
                <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>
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
          <span className="lang-en">Ready to send?</span>
          <span className="lang-hi">भेजने के लिए तैयार?</span>
        </div>
        <p className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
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
        <p className="lang-hi mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          Email{" "}
          <a
            href="mailto:stories@digitarth.in"
            className="underline"
            style={{ color: "var(--coral)" }}
          >
            stories@digitarth.in
          </a>{" "}
          या{" "}
          <Link href="/contact" className="underline" style={{ color: "var(--coral)" }}>
            contact form खोलें
          </Link>
          ।
        </p>
      </div>
    </div>
  );
}
