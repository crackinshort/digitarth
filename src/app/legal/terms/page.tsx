import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use — Digitarth Foundation",
  description:
    "Terms governing the use of digitarth.in, published by Digitarth Foundation, a Section 8 non-profit company incorporated in India.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>
        <span className="lang-en">Terms of use</span>
        <span className="lang-hi">उपयोग की शर्तें</span>
      </h1>
      <p className="lang-en">
        By using this website you agree to use it lawfully and respectfully.
        The content is published by Digitarth Foundation, a Section 8 non-profit company
        incorporated in India, for educational and informational purposes.
      </p>
      <p className="lang-hi">
        इस website का उपयोग करके आप सहमत हैं कि इसे वैधानिक और सम्मानजनक ढंग
        से उपयोग करेंगे। सामग्री Digitarth Foundation द्वारा — भारत में पंजीकृत
        Section 8 non-profit कंपनी — शैक्षिक एवं सूचनात्मक उद्देश्यों से
        प्रकाशित की गई है।
      </p>
      <p className="lang-en">
        Any disputes shall be governed by the laws of India and subject to the
        exclusive jurisdiction of courts at Delhi.
      </p>
      <p className="lang-hi">
        किसी भी विवाद पर भारत के क़ानून लागू होंगे और विशेष क्षेत्राधिकार
        दिल्ली के न्यायालयों का होगा।
      </p>
    </div>
  );
}
