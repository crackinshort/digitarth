import type { ReactNode } from "react";

/* ---------- small building blocks (bilingual-friendly) ---------- */

function Lede({ en, hi }: { en: string; hi: string }) {
  return (
    <div className="mt-8">
      <p className="text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>
        {en}
      </p>
      <p
        className="mt-2 text-lg leading-relaxed"
        style={{ color: "rgba(26,34,56,0.65)" }}
      >
        {hi}
      </p>
    </div>
  );
}

function H2({ en, hi }: { en: string; hi: string }) {
  return (
    <h2
      className="mt-14 text-2xl md:text-3xl font-bold"
      style={{ color: "var(--ink)" }}
    >
      {en}
      <span
        className="block text-base font-normal mt-1"
        style={{ color: "rgba(26,34,56,0.6)" }}
      >
        {hi}
      </span>
    </h2>
  );
}

function P({ en, hi }: { en: string; hi: string }) {
  return (
    <>
      <p className="mt-4 leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>
        {en}
      </p>
      <p
        className="mt-2 leading-relaxed"
        style={{ color: "rgba(26,34,56,0.6)" }}
      >
        {hi}
      </p>
    </>
  );
}

function Rule({
  n,
  en,
  hi,
  why,
  whyHi,
  example,
  exampleHi,
}: {
  n: number;
  en: string;
  hi: string;
  why: string;
  whyHi: string;
  example: string;
  exampleHi: string;
}) {
  return (
    <div
      className="mt-6 rounded-2xl border-2 p-5 md:p-6"
      style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
    >
      <div className="flex items-start gap-4">
        <div
          className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full text-white font-bold"
          style={{ background: "var(--coral)" }}
        >
          {n}
        </div>
        <div className="min-w-0">
          <div className="font-bold text-lg" style={{ color: "var(--ink)" }}>
            {en}
          </div>
          <div className="text-base" style={{ color: "rgba(26,34,56,0.7)" }}>
            {hi}
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div
          className="rounded-xl p-3 text-sm"
          style={{ background: "rgba(13,148,136,0.08)" }}
        >
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--teal-700)" }}
          >
            Why it matters · क्यों ज़रूरी
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>
            {why}
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>
            {whyHi}
          </div>
        </div>
        <div
          className="rounded-xl p-3 text-sm"
          style={{ background: "rgba(249,112,98,0.06)" }}
        >
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--coral)" }}
          >
            Real example · असली उदाहरण
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>
            {example}
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>
            {exampleHi}
          </div>
        </div>
      </div>
    </div>
  );
}

function Callout({
  tone,
  title,
  titleHi,
  children,
}: {
  tone: "danger" | "info" | "ok";
  title: string;
  titleHi: string;
  children: ReactNode;
}) {
  const palette = {
    danger: { bg: "rgba(249,112,98,0.1)", border: "var(--coral)", icon: "⚠️" },
    info: { bg: "rgba(13,148,136,0.08)", border: "var(--teal)", icon: "ℹ️" },
    ok: { bg: "rgba(244,201,93,0.14)", border: "var(--mustard)", icon: "✅" },
  }[tone];
  return (
    <div
      className="mt-8 rounded-2xl border-l-4 p-5"
      style={{ background: palette.bg, borderColor: palette.border }}
    >
      <div className="flex items-start gap-3">
        <div className="text-xl">{palette.icon}</div>
        <div className="min-w-0">
          <div className="font-bold" style={{ color: "var(--ink)" }}>
            {title}
          </div>
          <div
            className="text-sm font-normal"
            style={{ color: "rgba(26,34,56,0.65)" }}
          >
            {titleHi}
          </div>
          <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the lesson ---------- */

export default function SafeUpiLesson() {
  return (
    <div>
      <Lede
        en="UPI is the fastest, cheapest way to pay in India. It's also where the most money is stolen. The good news: nearly every UPI fraud fails if you follow seven simple rules. This lesson takes four minutes and could save you ₹1,000, ₹1 lakh, or more."
        hi="UPI भारत में भुगतान का सबसे तेज़ और सस्ता तरीक़ा है। यहीं सबसे ज़्यादा पैसा भी चोरी होता है। अच्छी ख़बर: लगभग हर UPI धोखाधड़ी नाकाम हो जाती है अगर आप सात सरल नियम मानें। यह पाठ चार मिनट का है और आपके ₹1,000, ₹1 लाख, या इससे ज़्यादा बचा सकता है।"
      />

      <Callout
        tone="info"
        title="The one line to remember"
        titleHi="एक बात जो याद रखें"
      >
        <strong>Receiving money never needs a PIN.</strong> If anyone asks you to
        enter your UPI PIN to <em>receive</em> money — it is a fraud. Stop there.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          <strong>पैसा लेने के लिए PIN कभी नहीं लगती।</strong> अगर कोई पैसे{" "}
          <em>लेने</em> के लिए UPI PIN माँगे — वो धोखा है। वहीं रुक जाइए।
        </span>
      </Callout>

      <H2 en="The 7 rules" hi="सात नियम" />

      <Rule
        n={1}
        en="Never enter your UPI PIN to RECEIVE money."
        hi="पैसा लेने के लिए UPI PIN कभी न डालें।"
        why="UPI PIN is only to send or pay — never to receive. If a screen asks for PIN after someone 'sent' you money, it is a payment request in reverse, not a credit."
        whyHi="UPI PIN सिर्फ़ पैसे भेजने के लिए है — लेने के लिए नहीं। अगर स्क्रीन पैसे 'भेजने' के बाद PIN माँगे, तो वो भेजने का request है, क्रेडिट नहीं।"
        example="OLX scam: 'buyer' sends a QR code 'to pay you ₹5,000'. Scanning + entering PIN debits ₹5,000 from your account."
        exampleHi="OLX धोखा: 'खरीदार' ₹5,000 'देने' के लिए QR भेजता है। स्कैन करने और PIN डालने पर आपके खाते से ₹5,000 कट जाते हैं।"
      />

      <Rule
        n={2}
        en="Never share OTP — not with bank, not with customer care, not with family."
        hi="OTP कभी किसी से share न करें — न बैंक, न customer care, न परिवार।"
        why="Real banks and real PSPs (Paytm, PhonePe, GPay) NEVER call to ask for OTP. The moment an OTP leaves your phone, so does your money."
        whyHi="असली बैंक और Paytm/PhonePe/GPay OTP के लिए कभी call नहीं करते। जैसे ही OTP आपके फ़ोन से निकला, पैसा भी निकला।"
        example="'KYC pending' calls from fake bank numbers — in 2025 alone this scam cost Indians over ₹700 crore (source: I4C)."
        exampleHi="'KYC pending' वाले फ़ोन नकली बैंक नंबरों से — 2025 में इसी घोटाले से भारतीयों को ₹700 करोड़ से ज़्यादा का नुक़सान हुआ।"
      />

      <Rule
        n={3}
        en="Verify the name on the UPI app BEFORE you pay."
        hi="भुगतान से पहले UPI app पर नाम ज़रूर देखें।"
        why="The name that appears above the amount is the real beneficiary — not what the sticker, QR label or SMS claims. Verify every time, even for ₹10."
        whyHi="UPI app में amount के ऊपर जो नाम दिखता है, वही असली receiver है — sticker, QR label या SMS पर कुछ भी लिखा हो। हर बार देखें, चाहे ₹10 का हो।"
        example="Petrol pump 'Hindustan Petroleum' QR that actually credits 'Rohit Kumar'. Pay only if the owner's name matches."
        exampleHi="पेट्रोल पंप 'Hindustan Petroleum' QR जो असल में 'Rohit Kumar' को पैसे भेजता है। मालिक का नाम मिले तभी pay करें।"
      />

      <Rule
        n={4}
        en="Set a daily UPI limit lower than your full balance."
        hi="UPI daily limit अपने balance से कम रखें।"
        why="Every UPI app lets you cap daily spend. If your account has ₹2 lakh, set a ₹10,000 daily limit. A compromised PIN then loses ₹10k, not ₹2L."
        whyHi="हर UPI app में daily limit सेट होती है। अगर खाते में ₹2 लाख हैं, limit ₹10,000 रखें। PIN चोरी हो भी जाए तो ₹10k जाएँगे, ₹2 लाख नहीं।"
        example="GPay → Settings → Payment methods → tap your bank → daily limit. PhonePe and Paytm have similar options."
        exampleHi="GPay → Settings → Payment methods → अपना बैंक चुनें → daily limit। PhonePe और Paytm में भी यही विकल्प है।"
      />

      <Rule
        n={5}
        en="Never install apps on someone else's instruction — especially 'AnyDesk', 'TeamViewer', 'QuickSupport'."
        hi="किसी के कहने पर app install न करें — ख़ासकर 'AnyDesk', 'TeamViewer', 'QuickSupport'।"
        why="These apps give total control of your phone to someone else. 'Bank executive' or 'insurance helper' asking you to install one = guaranteed fraud."
        whyHi="ये apps आपके फ़ोन पर दूसरे को पूरा control देते हैं। 'बैंक अधिकारी' या 'insurance मदद' वाले इन्हें install करवाएँ = पक्का धोखा।"
        example="'Your SBI card is blocked, install this to unblock.' Once installed, scammer sees your OTPs and empties your account."
        exampleHi="'आपका SBI card block है, इसे install करो।' Install होते ही scammer आपके OTP देखता है और खाता खाली कर देता है।"
      />

      <Rule
        n={6}
        en="Use the app's own 'Report' or 'Block' button on suspicious requests."
        hi="शक होने पर app के 'Report' या 'Block' बटन का इस्तेमाल करें।"
        why="PSPs block repeat scammers across all users once reported. Your 10-second report protects thousands of others."
        whyHi="Report करते ही PSP उस scammer को सब users के लिए block कर देता है। आपका 10-second का report हज़ारों की रक्षा करता है।"
        example="GPay payment request from unknown → long-press → Report / Block. PhonePe: tap three dots → Report."
        exampleHi="GPay पर अनजान payment request → long-press → Report / Block। PhonePe: तीन dots → Report।"
      />

      <Rule
        n={7}
        en="Call 1930 WITHIN 24 HOURS of any fraud. Money can still be recovered."
        hi="धोखा होते ही 24 घंटे के अंदर 1930 पर call करें। पैसे वापस मिल सकते हैं।"
        why="1930 is India's national cyber-crime helpline. A report within 24 hours lets banks freeze the receiver's account before money is withdrawn. Also file at cybercrime.gov.in."
        whyHi="1930 भारत का राष्ट्रीय साइबर-क्राइम helpline है। 24 घंटे में report करने पर बैंक receiver का खाता freeze कर सकते हैं। cybercrime.gov.in पर भी शिकायत करें।"
        example="In 2024, over ₹1,400 crore of fraud money was frozen thanks to early 1930 calls (source: I4C)."
        exampleHi="2024 में, जल्दी 1930 पर call करने की वजह से ₹1,400 करोड़ से ज़्यादा की धोखाधड़ी राशि रोकी गई।"
      />

      <H2 en="What to do if it just happened" hi="अगर अभी-अभी हुआ है, तो क्या करें" />
      <P
        en="You have about 24 hours to recover the money. In order, right now:"
        hi="पैसा वापस पाने के लिए लगभग 24 घंटे हैं। अभी, इसी क्रम में:"
      />
      <ol
        className="mt-3 space-y-2 list-decimal ml-6 text-base"
        style={{ color: "rgba(26,34,56,0.9)" }}
      >
        <li>
          <strong>Call 1930</strong> — national cyber-crime helpline (free, 24×7).
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            1930 पर call करें — राष्ट्रीय साइबर-क्राइम helpline (मुफ़्त, 24×7)।
          </div>
        </li>
        <li>
          <strong>File a report at{" "}
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--teal-700)", textDecoration: "underline" }}
          >
            cybercrime.gov.in
          </a>.</strong>
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            cybercrime.gov.in पर शिकायत दर्ज करें।
          </div>
        </li>
        <li>
          <strong>Call your bank's fraud line</strong> — numbers are on the back of your debit card, or in the bank app.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            बैंक की fraud helpline पर call करें — नंबर debit card पर या bank app में है।
          </div>
        </li>
        <li>
          <strong>Freeze your UPI</strong> — in the app, disable UPI or remove the bank for a day.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            UPI freeze करें — app में UPI disable करें या बैंक हटा दें।
          </div>
        </li>
        <li>
          <strong>Screenshot everything</strong> — chats, transaction IDs, phone numbers. You will need them for the FIR.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            सब कुछ screenshot करें — chats, transaction ID, phone numbers। FIR में काम आएँगे।
          </div>
        </li>
      </ol>

      <Callout
        tone="ok"
        title="Teach one person this week"
        titleHi="इस हफ़्ते एक को सिखाएँ"
      >
        Send this lesson to one parent, grandparent or neighbour on WhatsApp. One
        share can save one family.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          यह पाठ अपने माता-पिता, दादा-दादी या पड़ोसी को WhatsApp पर भेजें। एक
          share एक परिवार बचा सकता है।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="Someone sends you a UPI link saying 'click to receive ₹2,500 refund from Income Tax'. You click and it asks for your UPI PIN. What do you do?"
        hi="कोई आपको UPI link भेजता है — 'Income Tax से ₹2,500 refund के लिए click करें'। Click करने पर UPI PIN माँगा जाता है। आप क्या करेंगे?"
      />
      <div
        className="mt-3 rounded-xl p-4 text-sm"
        style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}
      >
        <strong>Answer:</strong> Do not enter PIN. Close the app. The Income Tax
        Department never asks for UPI PIN. Refunds come directly to your bank
        account.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> PIN न डालें। App बंद करें। Income Tax विभाग कभी
          UPI PIN नहीं माँगता। Refund सीधे बैंक खाते में आता है।
        </div>
      </div>
    </div>
  );
}
