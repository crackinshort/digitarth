import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import PrintDocHeader from "@/components/PrintDocHeader";

export const metadata: Metadata = {
  title: "Myth vs Fact cards  -  print at home",
  description:
    "Print-ready Myth-vs-Fact cards on AI for classrooms, anganwadi and community sessions. Bilingual Hindi + English, A4.",
};

type Card = {
  n: number;
  myth: { en: string; hi: string };
  fact: { en: string; hi: string };
};

const cards: Card[] = [
  {
    n: 1,
    myth: {
      en: "AI knows me personally and understands what I mean.",
      hi: "AI मुझे personally जानती है और मेरा मतलब समझती है।",
    },
    fact: {
      en: "AI predicts what word usually comes next in sentences like yours. No memory between chats unless 'memory' is turned on. It pattern-matches, it does not understand.",
      hi: "AI अंदाज़ा लगाती है कि आपके जैसे वाक्यों में अगला word आमतौर पर क्या आता है। 'memory' on न हो तो नई chat में आपकी कोई याद नहीं। यह समझती नहीं, pattern मिलाती है।",
    },
  },
  {
    n: 2,
    myth: {
      en: "If AI said it, it must be true.",
      hi: "अगर AI ने कहा है, तो सच ही होगा।",
    },
    fact: {
      en: "AI confidently invents facts, dates, laws and quotes  -  called 'hallucination'. For anything medical, legal, financial or news  -  verify at an official source.",
      hi: "AI पूरे आत्मविश्वास से झूठे तथ्य, तारीख़ें, क़ानून और quotes बना देती है  -  इसे 'hallucination' कहते हैं। कोई भी medical, legal, financial या news बात  -  आधिकारिक स्रोत से verify करें।",
    },
  },
  {
    n: 3,
    myth: {
      en: "AI will take all our jobs tomorrow.",
      hi: "AI कल ही सारी नौकरियाँ ले लेगी।",
    },
    fact: {
      en: "AI is a tool, not a replacement  -  the way Excel didn't end accountants and calculators didn't end teachers. The person who learns to use AI well will out-perform the person who refuses to touch it.",
      hi: "AI एक tool है, replacement नहीं  -  जैसे Excel ने accountants को नहीं हटाया। जो AI अच्छे से इस्तेमाल करना सीखेगा, वह इसे न छूने वाले से आगे निकलेगा।",
    },
  },
  {
    n: 4,
    myth: {
      en: "AI is free  -  there's no cost or risk.",
      hi: "AI मुफ़्त है  -  कोई लागत या ख़तरा नहीं।",
    },
    fact: {
      en: "Free AI tools pay for themselves with your data. Whatever you type can be used to train the next model. Never paste Aadhaar, bank details, OTPs, passwords, medical reports or private company data.",
      hi: "मुफ़्त AI tools आपके data से कमाते हैं। जो आप type करते हैं, वो अगले model को train करने में use हो सकता है। Aadhaar, बैंक details, OTP, password, medical report या company data कभी paste न करें।",
    },
  },
  {
    n: 5,
    myth: {
      en: "AI is one super-intelligent thing.",
      hi: "AI एक ही बहुत होशियार चीज़ है।",
    },
    fact: {
      en: "There is no single 'AI'. Each tool is trained for a specific job  -  a chatbot, a photo editor, a fraud detector, a translator. Mixing them up is like calling every medicine 'dawai'  -  true in words, dangerous in practice.",
      hi: "कोई एक 'AI' नहीं होती। हर tool किसी ख़ास काम के लिए trained है  -  chatbot, photo editor, fraud detector, translator। इन्हें एक समझना हर दवा को 'दवाई' कहने जैसा है  -  शब्दों में सही, practice में ख़तरनाक।",
    },
  },
];

export default function MythCardsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <PrintDocHeader
        path="/share/myth-cards"
        updated="2026-12-17"
        tag="Printable · Myth vs Fact"
      />

      {/* Screen header  -  hidden on print via .no-print rules on our chrome */}
      <div className="no-print">
        <Link href="/share" className="text-sm" style={{ color: "var(--teal-700)" }}>
          <span className="lang-en">← Back to Share</span>
          <span className="lang-hi">← Share पर वापस</span>
        </Link>

        <div
          className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: "rgba(26,34,56,0.15)",
            background: "rgba(244,201,93,0.14)",
            color: "#8a6a10",
          }}
        >
          <span>●</span>{" "}
          <span className="lang-en">Printable</span>
          <span className="lang-hi">प्रिंट करने योग्य</span>
        </div>

        <h1
          className="mt-4 text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: "var(--ink)" }}
        >
          <span className="lang-en">Myth vs Fact  -  AI cards</span>
          <span className="lang-hi">Myth vs Fact  -  AI cards</span>
        </h1>
        <p className="lang-en mt-2 text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
          For classrooms, anganwadi sessions, youth clubs, SHG meetings.
        </p>
        <p className="lang-hi mt-2 text-lg" style={{ color: "rgba(26,34,56,0.75)" }}>
          कक्षा, आँगनवाड़ी, युवा क्लब, SHG बैठक के लिए।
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
            <strong style={{ color: "var(--ink)" }}>How to print:</strong>{" "}
            Click <em>Print / Save as PDF</em> below. Each card prints on half an
            A4 page. Fold or cut along the dashed lines to make two cards per
            sheet. Printed cards stay bilingual on purpose.
          </div>
          <div className="lang-hi">
            <strong style={{ color: "var(--ink)" }}>प्रिंट कैसे करें:</strong>{" "}
            नीचे <em>Print / Save as PDF</em> दबाएँ। हर card A4 के आधे पर
            प्रिंट होगा। डॉट वाली लकीर पर मोड़ें या काटें  -  एक sheet पर दो
            cards। प्रिंट होने वाले cards जान-बूझकर दो-भाषी रहते हैं।
          </div>
        </div>

        <div className="mt-5">
          <PrintButton />
        </div>
      </div>

      {/* Printable area: 2-up grid on paper; 1-col preview on screen */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 print-cards-2up">
        {cards.map((c) => (
          <article
            key={c.n}
            className="print-card rounded-2xl border-2 bg-white p-6"
            style={{ borderColor: "rgba(26,34,56,0.12)" }}
          >
            <div
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white font-bold"
              style={{ background: "var(--coral)" }}
            >
              {c.n}
            </div>

            <div className="mt-4">
              <div
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--coral)" }}
              >
                <span className="lang-en">Myth</span>
                <span className="lang-hi">मिथक</span>
              </div>
              <p className="lang-en mt-1 font-semibold" style={{ color: "var(--ink)" }}>
                {c.myth.en}
              </p>
              <p className="lang-hi mt-1 font-semibold" style={{ color: "var(--ink)" }}>
                {c.myth.hi}
              </p>
            </div>

            <div className="mt-5">
              <div
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--teal-700)" }}
              >
                <span className="lang-en">Fact</span>
                <span className="lang-hi">सच्चाई</span>
              </div>
              <p className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>
                {c.fact.en}
              </p>
              <p className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>
                {c.fact.hi}
              </p>
            </div>

            <div
              className="mt-6 pt-3 border-t text-xs"
              style={{ borderColor: "rgba(26,34,56,0.1)", color: "rgba(26,34,56,0.5)" }}
            >
              Digitarth Foundation · digitarth.in/learn/what-is-ai
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
