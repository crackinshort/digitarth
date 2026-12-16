import type { ReactNode } from "react";

/* ---------- small building blocks ---------- */

function Lede({ en, hi }: { en: string; hi: string }) {
  return (
    <div className="mt-8">
      <p className="text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>{en}</p>
      <p className="mt-2 text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.65)" }}>{hi}</p>
    </div>
  );
}

function H2({ en, hi }: { en: string; hi: string }) {
  return (
    <h2 className="mt-14 text-2xl md:text-3xl font-bold" style={{ color: "var(--ink)" }}>
      {en}
      <span className="block text-base font-normal mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{hi}</span>
    </h2>
  );
}

function P({ en, hi }: { en: string; hi: string }) {
  return (
    <>
      <p className="mt-4 leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>{en}</p>
      <p className="mt-2 leading-relaxed" style={{ color: "rgba(26,34,56,0.6)" }}>{hi}</p>
    </>
  );
}

function Scam({
  n,
  en,
  hi,
  how,
  howHi,
  who,
  whoHi,
  flags,
  flagsHi,
  action,
  actionHi,
}: {
  n: number;
  en: string;
  hi: string;
  how: string;
  howHi: string;
  who: string;
  whoHi: string;
  flags: string[];
  flagsHi: string[];
  action: string;
  actionHi: string;
}) {
  return (
    <div className="mt-6 rounded-2xl border-2 p-5 md:p-6" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="flex items-start gap-4">
        <div
          className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full text-white font-bold"
          style={{ background: "var(--coral)" }}
        >
          {n}
        </div>
        <div className="min-w-0">
          <div className="font-bold text-lg" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="text-base" style={{ color: "rgba(26,34,56,0.7)" }}>{hi}</div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(26,34,56,0.04)" }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--ink)", opacity: 0.6 }}>
            How it works · कैसे होता है
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{how}</div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{howHi}</div>
        </div>
        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(13,148,136,0.08)" }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--teal-700)" }}>
            Who's targeted · निशाना कौन
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{who}</div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{whoHi}</div>
        </div>
      </div>

      <div className="mt-3 rounded-xl p-3 text-sm" style={{ background: "rgba(249,112,98,0.08)" }}>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
          Red flags · ख़तरे के संकेत
        </div>
        <ul className="mt-1 space-y-1 list-disc ml-5" style={{ color: "rgba(26,34,56,0.85)" }}>
          {flags.map((f, i) => (
            <li key={i}>
              {f}
              <div style={{ color: "rgba(26,34,56,0.6)" }}>{flagsHi[i]}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 rounded-xl p-3 text-sm" style={{ background: "rgba(244,201,93,0.14)" }}>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#8a6a10" }}>
          What to do · क्या करें
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{action}</div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{actionHi}</div>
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
    <div className="mt-8 rounded-2xl border-l-4 p-5" style={{ background: palette.bg, borderColor: palette.border }}>
      <div className="flex items-start gap-3">
        <div className="text-xl">{palette.icon}</div>
        <div className="min-w-0">
          <div className="font-bold" style={{ color: "var(--ink)" }}>{title}</div>
          <div className="text-sm font-normal" style={{ color: "rgba(26,34,56,0.65)" }}>{titleHi}</div>
          <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the lesson ---------- */

export default function TopScams2026Lesson() {
  return (
    <div>
      <Lede
        en="In 2024, Indians lost over ₹22,000 crore to cyber fraud (source: I4C). 2025-26 numbers are higher because scammers now use AI — voice cloning, deepfake videos, instant fake documents. Five scam patterns account for most of the money lost. If you know these five, you block over 90% of attacks on you and your family. This 8-minute lesson covers each one: how it works, who it targets, the red flags, and the exact next step."
        hi="2024 में भारतीयों ने साइबर धोखाधड़ी में ₹22,000 करोड़ से अधिक गँवाए (स्रोत: I4C)। 2025-26 के आँकड़े और बड़े हैं क्योंकि ठग अब AI — voice cloning, deepfake video, तुरंत नकली documents — use कर रहे हैं। पाँच scam pattern ही अधिकांश नुक़सान के ज़िम्मेदार हैं। ये पाँच पहचान लें तो आप और आपका परिवार 90% से अधिक हमलों से बच जाते हैं। यह 8 मिनट का पाठ हर एक को समझाता है: कैसे होता है, निशाना कौन, ख़तरे के संकेत, और अगला सही क़दम।"
      />

      <Callout tone="danger" title="The one line that stops almost every scam" titleHi="लगभग हर scam रोकने वाली एक line">
        <strong>
          If a stranger makes you feel fear, greed, or urgency — pause. Real
          officials, real banks, real courts never pressure you on a phone
          call.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          <strong>
            कोई अजनबी आपको डर, लालच या जल्दी महसूस कराए — रुकें। असली अधिकारी,
            असली बैंक, असली अदालत फ़ोन पर दबाव नहीं डालते।
          </strong>
        </span>
        <br />
        <br />
        Every scam below runs on one of these three emotions. Catch the
        emotion, you catch the scam.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          नीचे हर scam इन्हीं तीन भावनाओं पर चलता है। भावना पकड़ी, scam पकड़ा।
        </span>
      </Callout>

      <H2 en="The 5 scams of 2026" hi="2026 के पाँच scams" />

      <Scam
        n={1}
        en="&quot;Digital Arrest&quot; — fake CBI / ED / Mumbai Police video call"
        hi="&quot;Digital Arrest&quot; — CBI / ED / मुंबई पुलिस के नाम पर नकली video call"
        how="A WhatsApp/Skype video call shows a man in uniform in front of a 'police station' background. He accuses you of a crime — drugs in your Aadhaar-linked parcel, money-laundering, child pornography on your IP. He demands you stay on the call, not tell family, and transfer money to a 'safe RBI account' for 'investigation'. Calls last 3 to 30 hours."
        howHi="WhatsApp/Skype video call पर वर्दीधारी व्यक्ति 'पुलिस station' background में दिखता है। आप पर अपराध का आरोप — आधार से जुड़े parcel में drugs, money-laundering, आपके IP पर child pornography। आपको call पर बने रहने, परिवार को न बताने, 'जाँच' के लिए 'सुरक्षित RBI खाते' में पैसे भेजने को कहता है। Call 3 से 30 घंटे तक चलती है।"
        who="Seniors, homemakers, first-time earners, NRIs — anyone who respects authority and does not know police procedure."
        whoHi="वरिष्ठ नागरिक, गृहिणियाँ, पहली कमाई वाले, NRI — हर वो व्यक्ति जो अधिकार का सम्मान करता है और पुलिस की प्रक्रिया नहीं जानता।"
        flags={[
          "Any video call from &quot;police&quot;, &quot;CBI&quot;, &quot;ED&quot;, &quot;RBI&quot; or &quot;Customs&quot;. India has no 'Digital Arrest' procedure.",
          "They tell you not to tell anyone, especially not your family.",
          "They ask you to transfer money to &quot;verify innocence&quot;.",
          "They stay on video and will not let you hang up.",
          "They show you fake official papers via screen-share.",
        ]}
        flagsHi={[
          "'पुलिस', 'CBI', 'ED', 'RBI' या 'Customs' से कोई video call। भारत में 'Digital Arrest' नामक कोई प्रक्रिया नहीं है।",
          "वे कहते हैं किसी को न बताएँ, ख़ासकर परिवार को।",
          "'निर्दोषता साबित' करने के लिए पैसा transfer कराते हैं।",
          "वे video पर बने रहते हैं, call काटने नहीं देते।",
          "Screen-share से नकली आधिकारिक papers दिखाते हैं।",
        ]}
        action="Hang up. Call a family member. Call 1930. File at cybercrime.gov.in. The Prime Minister&apos;s office and MHA have publicly said: no Indian agency conducts arrests on video call. Zero exceptions."
        actionHi="Call काटें। परिवार के सदस्य को call करें। 1930 पर call करें। cybercrime.gov.in पर शिकायत करें। PMO और गृह मंत्रालय ने सार्वजनिक रूप से कहा है: कोई भी भारतीय एजेंसी video call पर गिरफ़्तारी नहीं करती। कोई अपवाद नहीं।"
      />

      <Scam
        n={2}
        en="OTP scam — fake bank, KYC, electricity, insurance calls"
        hi="OTP scam — नकली बैंक, KYC, बिजली, insurance call"
        how="A caller claiming to be from your bank, PSP (Paytm/PhonePe), electricity company or insurance provider says your account/policy will be blocked in minutes. They ask you to share an OTP to 'prevent the block'. The OTP is actually a transaction OTP from your real bank — sharing it debits your account."
        howHi="कॉल करने वाला बैंक, PSP (Paytm/PhonePe), बिजली कंपनी या insurance कंपनी से होने का दावा करता है और कहता है आपका खाता/पॉलिसी मिनटों में block हो जाएगी। &quot;Block रोकने&quot; के लिए OTP माँगते हैं। असल में वह OTP आपके बैंक से transaction OTP होता है — share करते ही खाते से पैसा कटता है।"
        who="Everyone with a bank account. Especially targeted: senior citizens, migrant workers, people with limited English."
        whoHi="हर बैंक खाताधारक। विशेष निशाना: वरिष्ठ नागरिक, प्रवासी श्रमिक, सीमित English वाले लोग।"
        flags={[
          "Urgency: &quot;you have 5 minutes&quot;, &quot;account will be blocked&quot;.",
          "Any OTP or PIN requested on a phone call.",
          "Caller already knows your bank name, last 4 digits of account — this is NOT proof they are real (they bought leaked data).",
          "They tell you to ignore the SMS warning that says &quot;do not share OTP with anyone&quot;.",
          "They want you to walk to an ATM or open the bank app while they stay on call.",
        ]}
        flagsHi={[
          "जल्दी: &quot;5 मिनट हैं&quot;, &quot;खाता block हो जाएगा&quot;।",
          "फ़ोन call पर OTP या PIN माँगना।",
          "कॉल करने वाले को आपके बैंक का नाम, खाते के अंतिम 4 अंक पहले से पता — यह उनके असली होने का सबूत नहीं है (leaked data ख़रीदा होगा)।",
          "वे कहते हैं &quot;OTP किसी को न दें&quot; वाले SMS को न पढ़ें।",
          "आपसे कहते हैं कि call पर रहते हुए ATM जाएँ या bank app खोलें।",
        ]}
        action="Hang up. Call the number printed on the back of your debit card (never the number the caller gave you) to verify. Change your mobile banking password. Report at 1930 if you shared anything. Banks and PSPs never, ever ask for OTP, CVV, PIN or password on a call."
        actionHi="Call काटें। debit card के पीछे छपे नंबर पर call करके verify करें (कॉल करने वाले का नंबर नहीं)। mobile banking password बदलें। कुछ share किया हो तो 1930 पर शिकायत करें। बैंक और PSP कभी भी call पर OTP, CVV, PIN या password नहीं माँगते।"
      />

      <Scam
        n={3}
        en="Fake customer care — Google search poisoning + AnyDesk"
        hi="नकली customer care — Google search poisoning + AnyDesk"
        how="You Google 'Swiggy customer care' / 'IRCTC refund' / 'Amazon support'. A sponsored or high-ranking result shows a fake number. The 'agent' is helpful at first, then says they need to help you via a 'bank verification app' — AnyDesk, TeamViewer or QuickSupport. Install + 9-digit code sharing = they see every OTP and empty your account."
        howHi="आप Google पर 'Swiggy customer care' / 'IRCTC refund' / 'Amazon support' खोजते हैं। एक sponsored या ऊपर वाला result नकली नंबर दिखाता है। 'Agent' पहले मददगार लगता है, फिर कहता है 'bank verification app' से मदद करेंगे — AnyDesk, TeamViewer या QuickSupport। Install + 9-अंकीय code share = वे हर OTP देखते हैं और खाता खाली कर देते हैं।"
        who="Anyone searching for support numbers — especially for food delivery, travel booking, e-commerce returns."
        whoHi="कोई भी जो support नंबर खोजे — विशेष रूप से food delivery, travel booking, e-commerce return के लिए।"
        flags={[
          "You searched the number on Google instead of getting it from the official app.",
          "Any customer care asks you to install AnyDesk / TeamViewer / QuickSupport. ZERO legitimate company does this in India in 2026.",
          "They ask for a 9-digit code shown on your screen after install.",
          "They ask you to open your bank app &quot;to confirm refund account&quot;.",
        ]}
        flagsHi={[
          "आपने नंबर app से नहीं, Google से लिया।",
          "कोई customer care AnyDesk / TeamViewer / QuickSupport install करवाए। 2026 में कोई भी वैध भारतीय कंपनी यह नहीं करती।",
          "install के बाद screen पर दिखने वाला 9-अंकीय code माँगें।",
          "&quot;Refund खाता confirm&quot; करने के लिए bank app खोलने को कहें।",
        ]}
        action="Get support numbers ONLY from inside the official app (Swiggy / Amazon / IRCTC / bank). If you already installed a remote app, turn OFF data and Wi-Fi, uninstall the app, change your bank password, and call 1930. Switching OFF data is more important than deleting the app — do it first."
        actionHi="Support नंबर सिर्फ़ आधिकारिक app के अंदर से लें (Swiggy / Amazon / IRCTC / बैंक)। remote app install कर लिया हो तो data और Wi-Fi OFF करें, app uninstall करें, bank password बदलें, 1930 पर call करें। data बंद करना app delete करने से ज़्यादा ज़रूरी है — पहले यह करें।"
      />

      <Scam
        n={4}
        en="QR code scam — &quot;receive&quot; that actually sends"
        hi="QR code scam — &quot;लेने&quot; वाला असल में &quot;भेजने&quot; का"
        how="A buyer on OLX/Facebook Marketplace/Quikr says they want your used item. They offer the full price upfront. They send a &quot;payment request&quot; QR or ask you to scan a UPI link &quot;to receive&quot;. Scanning + entering PIN pays THEM. Also seen on fake &quot;refund&quot; links, &quot;prize&quot; QRs on WhatsApp, &quot;scholarship&quot; scanners."
        howHi="OLX/Facebook Marketplace/Quikr पर खरीदार आपकी पुरानी चीज़ ख़रीदने को तैयार होता है। पूरा दाम पहले देता है। &quot;Payment request&quot; QR भेजता है या UPI link scan करने को कहता है &quot;लेने के लिए&quot;। Scan + PIN से उन्हें पैसा जाता है। यही नकली &quot;refund&quot; links, WhatsApp पर &quot;inam&quot; QR, &quot;scholarship&quot; scanner में भी होता है।"
        who="OLX / Facebook Marketplace / Quikr sellers, students waiting for scholarships, anyone expecting a refund."
        whoHi="OLX / Facebook Marketplace / Quikr पर बेचने वाले, scholarship का इंतज़ार करते छात्र, refund की उम्मीद वाले।"
        flags={[
          "Any time a UPI screen asks for your PIN when you are supposed to RECEIVE money.",
          "The buyer wants to pay immediately, before seeing the item.",
          "They send a &quot;collect request&quot; or a link, not just their UPI ID.",
          "They push you to complete the scan &quot;now, now, now&quot;.",
        ]}
        flagsHi={[
          "जब भी UPI screen PIN माँगे और आप पैसा लेने वाले हों।",
          "खरीदार सामान देखने से पहले तुरंत pay करना चाहे।",
          "वे सिर्फ़ UPI ID नहीं, &quot;collect request&quot; या link भेजते हैं।",
          "&quot;अभी, अभी, अभी&quot; scan पूरा करने को दबाव डालते हैं।",
        ]}
        action="Do not scan. Do not enter PIN. UPI PIN is only for sending money, never for receiving. For sales, ask the buyer to send to your UPI ID; you do not need to do anything. See Lesson: Safe UPI — 7 Rules for the full walk-through."
        actionHi="Scan न करें। PIN न डालें। UPI PIN सिर्फ़ पैसा भेजने के लिए — लेने के लिए कभी नहीं। बेचते समय खरीदार से अपनी UPI ID पर भेजने को कहें; आपको कुछ नहीं करना। पूरा समझने के लिए पाठ: सुरक्षित UPI — 7 नियम।"
      />

      <Scam
        n={5}
        en="&quot;Easy job&quot; / Telegram task fraud / WFH investment scam"
        hi="&quot;आसान नौकरी&quot; / Telegram task fraud / WFH investment scam"
        how="SMS or WhatsApp: &quot;Earn ₹5,000 per day from home — like/review videos&quot;. You are added to a Telegram group. First 3 small tasks pay real money (₹100, ₹200). Then bigger tasks require you to &quot;invest&quot; ₹5,000 to ₹50,000 to unlock higher commissions. The &quot;withdrawal&quot; is blocked until you add more. Then the group vanishes."
        howHi="SMS या WhatsApp: &quot;घर बैठे रोज़ ₹5,000 कमाएँ — video like/review करें&quot;। आपको Telegram group में जोड़ा जाता है। पहले 3 छोटे task असली पैसा देते हैं (₹100, ₹200)। फिर बड़े task के लिए ₹5,000 से ₹50,000 तक &quot;invest&quot; करना पड़ता है ज़्यादा कमीशन खोलने के लिए। &quot;Withdrawal&quot; तब तक रुका रहता है जब तक और न डालें। फिर group ग़ायब।"
        who="Students, unemployed youth, homemakers, people with time and little cash — especially those looking for part-time income."
        whoHi="छात्र, बेरोज़गार युवा, गृहिणियाँ, समय और थोड़ी पूँजी वाले — विशेषकर part-time आय ढूँढते लोग।"
        flags={[
          "Unsolicited SMS/WhatsApp promising easy daily income.",
          "A task invites you to a Telegram group with hundreds of &quot;members&quot; (mostly fake).",
          "First few tasks really pay — this is the hook.",
          "Any step asks you to deposit your own money to &quot;unlock&quot; or &quot;upgrade&quot;.",
          "&quot;Mentor&quot; or &quot;manager&quot; messages privately, uses female profile photo, adds emotional pressure.",
        ]}
        flagsHi={[
          "माँगे बिना SMS/WhatsApp जो आसान रोज़ कमाई का वादा करे।",
          "Task आपको Telegram group में जोड़े जहाँ सैकड़ों &quot;सदस्य&quot; (ज़्यादातर नकली)।",
          "पहले 2-3 task में सच में पैसा मिलता है — यही फ़ंदा है।",
          "कोई step &quot;unlock&quot; या &quot;upgrade&quot; के लिए आपके पैसे जमा कराए।",
          "&quot;Mentor&quot; या &quot;manager&quot; निजी message करे, महिला profile photo use करे, भावनात्मक दबाव डाले।",
        ]}
        action="Leave the group. Block all numbers. Never send money to earn money — a real job pays YOU, not the other way around. If you have already paid, call 1930 within 24 hours — the first transaction can often be reversed. Report the Telegram group at cybercrime.gov.in; include screenshots of the group link, the &quot;mentor&quot; profile, and every UPI transaction."
        actionHi="Group से निकलें। सभी नंबर block करें। कमाने के लिए पैसा भेजना असली नौकरी नहीं है — असली नौकरी आपको pay करती है, उल्टा नहीं। पैसा दे चुके हों तो 24 घंटे में 1930 पर call करें — पहला transaction अक्सर वापस हो सकता है। Telegram group की cybercrime.gov.in पर शिकायत करें; group link, &quot;mentor&quot; profile और हर UPI transaction के screenshot लगाएँ।"
      />

      <H2 en="First 24 hours — your rescue window" hi="पहले 24 घंटे — आपकी बचाव खिड़की" />
      <P
        en="If any scam just happened, the money is often recoverable — but only if you act in the first 24 hours. In order:"
        hi="कोई scam अभी-अभी हुआ है तो अक्सर पैसा वापस मिल सकता है — पर सिर्फ़ पहले 24 घंटे में। क्रम से:"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Call 1930</strong> — national cyber-crime helpline, free, 24×7. Say the word &quot;fraud&quot; immediately.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            1930 पर call करें — राष्ट्रीय साइबर-क्राइम helpline, मुफ़्त, 24×7। &quot;Fraud&quot; शब्द तुरंत कहें।
          </div>
        </li>
        <li>
          <strong>File at{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>
            cybercrime.gov.in
          </a>.</strong> Keep the complaint reference number safe.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            cybercrime.gov.in पर शिकायत दर्ज करें। शिकायत का reference नंबर संभालकर रखें।
          </div>
        </li>
        <li>
          <strong>Call your bank&apos;s fraud line</strong> — number on the back of your debit card, or inside the bank app under &quot;Report fraud&quot;.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            बैंक की fraud helpline पर call करें — नंबर debit card के पीछे, या bank app में &quot;Report fraud&quot; में।
          </div>
        </li>
        <li>
          <strong>Freeze UPI</strong> and disable the compromised bank in every UPI app for 48 hours.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            UPI freeze करें और प्रभावित बैंक को हर UPI app में 48 घंटे के लिए disable करें।
          </div>
        </li>
        <li>
          <strong>If a remote app was installed,</strong> turn off Wi-Fi + mobile data first, then uninstall AnyDesk/TeamViewer/QuickSupport, then do a full factory reset only after saving contacts.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            Remote app install हुआ हो तो पहले Wi-Fi + mobile data OFF करें, फिर AnyDesk/TeamViewer/QuickSupport uninstall करें, contacts save करने के बाद factory reset करें।
          </div>
        </li>
        <li>
          <strong>Screenshot everything</strong> — calls, chats, UPI transactions, WhatsApp forwards, URLs. You will need these for the FIR.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            सब कुछ screenshot करें — call, chat, UPI transaction, WhatsApp forward, URLs। FIR में काम आएँगे।
          </div>
        </li>
        <li>
          <strong>File FIR</strong> at the nearest cyber police station if the amount lost is above ₹1 lakh or if remote access was given.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            नुक़सान ₹1 लाख से ऊपर हो या remote access दिया हो तो नज़दीकी cyber police station में FIR दर्ज कराएँ।
          </div>
        </li>
      </ol>

      <H2 en="Protect your parents and grandparents" hi="माता-पिता और दादा-दादी की रक्षा करें" />
      <P
        en="Over 60% of money lost in India is from people over 50 (source: I4C 2024). Three things, in order, that reduce their risk by more than half:"
        hi="भारत में गँवाए गए पैसे का 60% से अधिक 50 साल से ऊपर के लोगों से है (स्रोत: I4C 2024)। तीन काम जो उनका जोख़िम आधे से ज़्यादा घटाते हैं:"
      />
      <ul className="mt-3 space-y-2 list-disc ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Set their UPI daily limit low</strong> (₹10,000 is enough for most of them). Walk them through the app together today.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            उनकी UPI daily limit कम रखें (ज़्यादातरों के लिए ₹10,000 काफ़ी)। आज उनके साथ app में यह सेट करें।
          </div>
        </li>
        <li>
          <strong>Make a &quot;call me first&quot; promise.</strong> Any phone call from &quot;bank&quot;, &quot;police&quot;, &quot;child in trouble&quot;, or &quot;prize&quot; — they call you before doing anything. Write your number on a sticky note by the landline.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            &quot;पहले मुझे call करो&quot; का वादा लें। &quot;बैंक&quot;, &quot;पुलिस&quot;, &quot;बच्चा मुसीबत में&quot; या &quot;इनाम&quot; का कोई भी phone — कुछ भी करने से पहले वे आपको call करें। landline के पास एक चिट पर अपना नंबर चिपकाएँ।
          </div>
        </li>
        <li>
          <strong>Add 1930 to their phone contacts</strong> with the name &quot;CYBER HELP&quot; in capitals. Practice dialing it once together.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            उनके phone में 1930 को &quot;CYBER HELP&quot; (बड़े अक्षर) नाम से save करें। एक बार साथ practice करें।
          </div>
        </li>
      </ul>

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Forward this lesson on WhatsApp to a parent, grandparent, neighbour or senior colleague. Explicitly ask them to call you first if anything feels off. One honest conversation this week is worth more than a dozen warnings a year later.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          यह पाठ माता-पिता, दादा-दादी, पड़ोसी या वरिष्ठ सहकर्मी को WhatsApp पर भेजें। साफ़ कहें कि कुछ भी अजीब लगे तो पहले आपको call करें। इस हफ़्ते की एक ईमानदार बात एक साल बाद की दर्जन चेतावनियों से कहीं ज़्यादा काम की है।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="Your 68-year-old mother calls, panicked. A &quot;CBI officer&quot; on video said her Aadhaar is being used for drug trafficking, and she must transfer ₹2 lakh in the next 10 minutes to a &quot;safe RBI account&quot; to stay out of jail. She is about to open her bank app. What are the next three sentences you say to her?"
        hi="आपकी 68 साल की माँ घबराकर call करती हैं। video पर &quot;CBI अधिकारी&quot; ने कहा कि उनके आधार से drugs की तस्करी हो रही है, और जेल से बचने के लिए अगले 10 मिनट में &quot;सुरक्षित RBI खाते&quot; में ₹2 लाख भेजने होंगे। वे bank app खोलने वाली हैं। आप उनसे अगले कौन-से तीन वाक्य बोलेंगे?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> (1) &quot;Maa, stop. Close the bank app right
        now. Do nothing for 2 minutes.&quot; (2) &quot;There is NO such thing
        as Digital Arrest in India. CBI never calls on video. This is 100% a
        scam.&quot; (3) &quot;Hang up on them. We will call 1930 together
        right now, and we will not pay a single rupee.&quot; Then stay on the
        line with her, dial 1930 yourself on another phone, and walk her
        through blocking the scammer&apos;s number. This script has saved
        thousands of families.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> (1) &quot;माँ, रुको। अभी bank app बंद करो। 2
          मिनट कुछ मत करो।&quot; (2) &quot;भारत में Digital Arrest नाम की कोई
          चीज़ नहीं है। CBI video पर कभी call नहीं करती। यह 100% scam है।&quot;
          (3) &quot;उनसे call काटो। हम अभी साथ 1930 पर call करेंगे, एक रुपया
          नहीं देंगे।&quot; फिर उनसे call पर बनी रहें, दूसरे phone से 1930
          dial करें, और scammer का नंबर block कराएँ। इस script ने हज़ारों
          परिवारों को बचाया है।
        </div>
      </div>
    </div>
  );
}
