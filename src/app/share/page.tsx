import type { Metadata } from "next";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";

export const metadata: Metadata = {
  title: "Share  -  WhatsApp-ready safety messages",
  description:
    "Ready-to-forward WhatsApp messages (Hindi + English) on UPI safety, AI literacy, deepfakes and 2026 digital scams. Copy, paste, protect one family.",
};

type Template = {
  id: string;
  label: { en: string; hi: string };
  audience: string;
  body: string;
  whatsappText: string; // the pure text to copy / forward
};

const SITE = "https://digitarth.in";

const templates: Template[] = [
  {
    id: "safe-upi",
    label: {
      en: "UPI safety  -  7 rules (for parents, seniors, household help)",
      hi: "UPI सुरक्षा  -  7 नियम (माता-पिता, बुज़ुर्गों, घरेलू सहायकों के लिए)",
    },
    audience: "Parents · Grandparents · Household help",
    body:
      "A short, screenshot-worthy list of the 7 rules that stop 95% of UPI frauds. Paste into any WhatsApp chat or group.",
    whatsappText: `🛡️ *UPI SAFETY  -  7 नियम / 7 RULES*

1. पैसा *लेने* के लिए PIN कभी न डालें
   Never enter UPI PIN to RECEIVE money.

2. OTP किसी से share न करें  -  बैंक/customer care से भी नहीं
   Never share OTP  -  not with bank, not with anyone.

3. Pay करने से पहले UPI app पर नाम देखें
   Verify the name on the app before you pay.

4. Daily limit अपने balance से कम रखें
   Set a daily UPI limit lower than your full balance.

5. किसी के कहने पर AnyDesk / TeamViewer install न करें
   Never install remote-access apps on someone's instruction.

6. शक हो तो app का Report / Block बटन दबाएँ
   Report suspicious requests in the app.

7. धोखा हो तो *1930* पर 24 घंटे में call करें  -  पैसा वापस मिल सकता है
   If scammed: call *1930* within 24 hours  -  money may be recovered.

🚨 Helpline: *1930* · Report: cybercrime.gov.in

पूरा पाठ / Full lesson:
${SITE}/learn/safe-upi-7-rules

 -  Digitarth Foundation (digitarth.in)
Digital & AI literacy for every Bhartiya 🇮🇳`,
  },
  {
    id: "digital-arrest",
    label: {
      en: "'Digital Arrest' scam  -  alert your parents today",
      hi: "'Digital Arrest' scam  -  आज माता-पिता को बताएँ",
    },
    audience: "Everyone with a family member above 50",
    body:
      "The single most expensive scam of 2024-26 in India. Share this before it reaches your family.",
    whatsappText: `🚨 *DIGITAL ARREST  -  यह scam भारत में सबसे बड़ा धोखा है*

"पुलिस" / "CBI" / "ED" / "Customs" का कोई भी video call *नकली* है।

भारत में *Digital Arrest* नाम की कोई प्रक्रिया नहीं है।
No such thing as "Digital Arrest" exists in India.

अगर ऐसा call आए:
If you get such a call:

✅ *Call काटें*  -  बात मत करें
   Hang up  -  do not engage.

✅ परिवार के सदस्य को बुलाएँ
   Call a family member immediately.

✅ *1930* पर call करें
   Call *1930*.

❌ पैसा *कभी* मत भेजें  -  चाहे कितना ही डराएँ
   NEVER send money  -  no matter how much they frighten you.

❌ Video call पर मत रहिए
   Do not stay on the video call.

🔴 ज़रूरी बात: असली पुलिस कभी video call पर नहीं पूछती। कभी नहीं।
Important: Real police NEVER investigate on a video call. Ever.

पूरी जानकारी / Full details:
${SITE}/learn/top-scams-2026

इसे अपने माता-पिता, दादा-दादी, पड़ोसी को भेजें।
Forward this to your parents, grandparents, neighbours.

 -  Digitarth Foundation (digitarth.in)`,
  },
  {
    id: "deepfake-check",
    label: {
      en: "Spot a deepfake in 30 seconds",
      hi: "30 सेकंड में deepfake पहचानें",
    },
    audience: "Everyone on WhatsApp / Instagram / Facebook",
    body:
      "Quick 5-point checklist for any suspicious video  -  of a celebrity, a politician, even a family member.",
    whatsappText: `🎭 *DEEPFAKE पहचानें  -  30 सेकंड में*

कोई भी video जो आपको चौंकाए, डराए, या पैसा माँगे  -  पहले *नकली* मानें।
Any video that shocks, scares or asks for money  -  assume FAKE first.

*5 पहचान / 5 signs:*

1. 👄 होंठ, दाँत, जीभ आवाज़ से मेल नहीं खाते
   Lips, teeth, tongue don't match the sound.

2. 👁️ आँखें कम झपकतीं हैं या बिल्कुल नहीं
   Eyes blink too little, or not at all.

3. 👤 चेहरे-बालों के किनारे धुँधले या चमकते हैं
   Face/hair edges are blurry or glow faintly.

4. 💡 परछाइयाँ और त्वचा का रंग दृश्य से मेल नहीं खाते
   Shadows and skin tone don't fit the scene.

5. 🎙️ आवाज़ बहुत सपाट  -  साँस ग़लत जगह
   Voice too flat  -  breaths in wrong places.

⚠️ *2024-26 में भारत में देखे गए*:
Rashmika Mandanna, Sachin Tendulkar, Mukesh Ambani, PM Modi  -  सबके deepfake scam में use हुए।

जाने हुए नंबर पर वापस call करके verify करें।
Call back on a KNOWN number before you act.

पूरा पाठ / Full guide:
${SITE}/learn/spotting-deepfakes

Report: cybercrime.gov.in · *1930*

 -  Digitarth Foundation (digitarth.in)`,
  },
  {
    id: "ai-basics",
    label: {
      en: "What is AI?  -  the one-sentence explainer",
      hi: "AI क्या है?  -  एक वाक्य में समझ",
    },
    audience: "Anyone confused by AI hype",
    body:
      "A friendly, jargon-free intro  -  ideal for a parent, student or colleague who's heard of AI but doesn't know what it is.",
    whatsappText: `🧠 *AI क्या है?  -  एक वाक्य में / What is AI?*

AI एक computer program है जो *बहुत सारे उदाहरणों* में pattern ढूँढता है, और उसी pattern से नए सवाल का जवाब अंदाज़ा लगाता है।

AI is a computer program that finds patterns in *huge amounts of examples*, and uses those patterns to guess the answer to a new question.

बस इतना। जादू नहीं। सोचने वाला robot नहीं।
That's it. Not magic. Not a thinking robot.

*आप रोज़ AI use करते हैं / You use AI every day:*

🗺️ Google Maps का traffic
🎵 YouTube / Reels का "Up next"
💳 UPI app का fraud alert
🌐 WhatsApp का auto-translate

*ज़रूरी नियम / Rules:*

🔴 Aadhaar, PAN, OTP, बैंक details, password  -  AI chatbot में *कभी* न डालें
   Never type sensitive data into any chatbot.

🔴 AI confidently झूठ भी बोलती है  -  ज़रूरी बात आधिकारिक स्रोत से verify करें
   AI confidently invents facts  -  verify important things officially.

🔴 "AI ने कहा" इसलिए सच नहीं होता
   "AI said" does not mean "true".

पूरा पाठ (5 मिनट) / Full lesson (5 min):
${SITE}/learn/what-is-ai

 -  Digitarth Foundation (digitarth.in)
Digital & AI literacy for every Bhartiya 🇮🇳`,
  },
  {
    id: "first-prompt",
    label: {
      en: "Your first useful ChatGPT prompt",
      hi: "आपका पहला काम का ChatGPT prompt",
    },
    audience: "Anyone who wants to try AI for real work",
    body:
      "A hands-on, copy-paste prompt that turns any AI chatbot into a useful assistant for a real Indian task.",
    whatsappText: `✍️ *पहली बार ChatGPT use कर रहे हैं? / First time using ChatGPT?*

कोई भी मुफ़्त AI chatbot खोलें (ChatGPT, Gemini, Claude, Meta AI in WhatsApp) और यह बिल्कुल ऐसे paste करें:

Open any free AI chatbot and paste this exactly:

━━━━━━━━━━━━━━━━━━━━

Act as a 10-year classroom teacher.

Task: Draft a 1-page leave application in English (and the same application in Hindi below it) for my child's class teacher.

Context: Child in Class 5, Delhi CBSE school. Child name: NAME. Reason: viral fever. Dates: 14-16 Jan 2026 (3 days). Doctor's prescription will be attached. I am the father, name RELATION.

Format: standard Indian letter format with To / Subject / Date, polite tone, under 150 words in each language.

Do not invent any fact I didn't give you.

━━━━━━━━━━━━━━━━━━━━

30 सेकंड में दो तैयार letter मिलेंगे।
In 30 seconds you get two polished letters.

फिर NAME और RELATION बदलें, prescription attach करें  -  हो गया।
Then swap NAME + RELATION, attach prescription  -  done.

*ज़रूरी: Aadhaar, OTP, password, बैंक details  -  chatbot में कभी न डालें।*
*IMPORTANT: Never type Aadhaar, OTP, password or bank details into any chatbot.*

पूरा पाठ (10 मिनट) / Full lesson (10 min):
${SITE}/learn/first-chatgpt-prompt

 -  Digitarth Foundation (digitarth.in)`,
  },
];

export default function SharePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div
        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
        style={{
          borderColor: "rgba(26,34,56,0.15)",
          background: "rgba(13,148,136,0.08)",
          color: "var(--teal-700)",
        }}
      >
        <span>●</span> Share · साझा करें
      </div>

      <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
        <span className="lang-en">WhatsApp-ready safety messages.</span>
        <span className="lang-hi">WhatsApp के लिए तैयार सुरक्षा संदेश।</span>
      </h1>
      <p className="lang-en mt-3 max-w-2xl text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        Hindi + English. Copy, forward, protect one family this week.
      </p>
      <p className="lang-hi mt-3 max-w-2xl text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
        हिन्दी + English। Copy करें, forward करें, इस हफ़्ते एक परिवार बचाएँ।
      </p>

      <div
        className="mt-6 rounded-xl border p-4 text-sm"
        style={{
          borderColor: "rgba(244,201,93,0.5)",
          background: "rgba(244,201,93,0.12)",
          color: "rgba(26,34,56,0.85)",
        }}
      >
        <div className="lang-en">
          <strong style={{ color: "var(--ink)" }}>How to use:</strong>{" "}
          Tap <em>Copy</em>, open WhatsApp, long-press the chat box, paste, send.
          Every message ends with a link back to the full free lesson on digitarth.in.
        </div>
        <div className="lang-hi">
          <strong style={{ color: "var(--ink)" }}>तरीक़ा:</strong>{" "}
          <em>Copy</em> दबाएँ, WhatsApp खोलें, chat box पर दबाकर paste करें,
          send करें। हर संदेश के अंत में digitarth.in पर पूरे मुफ़्त पाठ का link है।
        </div>
      </div>

      <div
        className="mt-4 rounded-xl border-l-4 px-4 py-3 text-xs"
        style={{
          borderColor: "var(--teal-700)",
          background: "rgba(13,148,136,0.06)",
          color: "rgba(26,34,56,0.75)",
        }}
      >
        <span className="lang-en">
          <strong>Note:</strong> The message bodies below stay bilingual on
          purpose  -  forward them as-is so recipients get both languages in one
          message.
        </span>
        <span className="lang-hi">
          <strong>नोट:</strong> नीचे दिए संदेश जान-बूझकर दो-भाषी रखे गए हैं  - 
          इन्हें वैसा ही forward करें ताकि प्राप्तकर्ता को एक ही संदेश में
          दोनों भाषाएँ मिलें।
        </span>
      </div>

      <div className="mt-10 space-y-8">
        {templates.map((t) => (
          <section
            key={t.id}
            id={t.id}
            className="rounded-3xl border-2 bg-white p-6 md:p-8 scroll-mt-20"
            style={{ borderColor: "rgba(26,34,56,0.1)" }}
          >
            <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: "var(--ink)" }}>
              <span className="lang-en">{t.label.en}</span>
              <span className="lang-hi">{t.label.hi}</span>
            </h2>
            <div
              className="mt-2 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--coral)" }}
            >
              👥 {t.audience}
            </div>
            <p className="mt-3 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
              {t.body}
            </p>

            <pre
              className="mt-4 rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap font-sans"
              style={{
                background: "rgba(26,34,56,0.04)",
                border: "1px dashed rgba(26,34,56,0.2)",
                color: "var(--ink)",
                fontFamily:
                  "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
              }}
            >
              {t.whatsappText}
            </pre>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <CopyButton text={t.whatsappText} />
              <a
                href={`https://wa.me/?text=${encodeURIComponent(t.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-white transition hover:-translate-y-0.5"
                style={{ background: "#25D366" }}
              >
                Open in WhatsApp
              </a>
            </div>
          </section>
        ))}
      </div>

      <div
        className="mt-16 rounded-2xl border p-6"
        style={{ borderColor: "rgba(26,34,56,0.1)", background: "rgba(13,148,136,0.05)" }}
      >
        <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
          <span className="lang-en">Printable worksheets &amp; cards</span>
          <span className="lang-hi">प्रिंट करने योग्य worksheet और cards</span>
        </div>
        <p className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          For classrooms, community groups and anganwadi sessions:{" "}
          <Link
            href="/share/myth-cards"
            style={{ color: "var(--coral)", textDecoration: "underline" }}
          >
            Myth-vs-Fact cards
          </Link>{" "}
          ·{" "}
          <Link
            href="/share/worksheets/what-is-ai"
            style={{ color: "var(--coral)", textDecoration: "underline" }}
          >
            Teacher worksheets
          </Link>
          .
        </p>
        <p className="lang-hi mt-2 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          Classrooms, community groups और आँगनवाड़ी sessions के लिए:{" "}
          <Link
            href="/share/myth-cards"
            style={{ color: "var(--coral)", textDecoration: "underline" }}
          >
            Myth-vs-Fact cards
          </Link>{" "}
          ·{" "}
          <Link
            href="/share/worksheets/what-is-ai"
            style={{ color: "var(--coral)", textDecoration: "underline" }}
          >
            Teacher worksheets
          </Link>
          ।
        </p>
      </div>
    </div>
  );
}
