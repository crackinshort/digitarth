import type { ReactNode } from "react";
import { Lede, H2, P } from "./_components";

/* ---------- small building blocks ---------- */

function VersusRow({
  left,
  leftHi,
  right,
  rightHi,
  verdict,
  verdictHi,
  tone,
}: {
  left: string;
  leftHi: string;
  right: string;
  rightHi: string;
  verdict: string;
  verdictHi: string;
  tone: "give" | "stop";
}) {
  const palette =
    tone === "give"
      ? { bg: "rgba(13,148,136,0.08)", accent: "var(--teal-700)", chip: "SHARE · दें" }
      : { bg: "rgba(249,112,98,0.08)", accent: "var(--coral)", chip: "DO NOT · न दें" };
  return (
    <div className="mt-4 rounded-2xl border-2 p-5" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider" style={{ background: palette.bg, color: palette.accent }}>
        {palette.chip}
      </div>
      <div className="mt-2 font-bold text-lg" style={{ color: "var(--ink)" }}>
        <span className="lang-en">{left}</span>
        <span className="lang-hi"> · {leftHi}</span>
      </div>
      <div className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
        <span className="lang-en">{right}</span>
        <span className="lang-hi"> {rightHi}</span>
      </div>
      <div className="mt-3 rounded-xl p-3 text-sm" style={{ background: palette.bg, color: "rgba(26,34,56,0.9)" }}>
        <span className="lang-en"><strong>Why:</strong> {verdict}</span>
        <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>क्यों:</strong> {verdictHi}
        </div>
      </div>
    </div>
  );
}

function Step({
  n,
  en,
  hi,
  detail,
  detailHi,
}: {
  n: number;
  en: string;
  hi: string;
  detail: string;
  detailHi: string;
}) {
  return (
    <div className="mt-4 rounded-xl border p-4" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold text-sm"
          style={{ background: "var(--teal)" }}
        >
          {n}
        </div>
        <div className="min-w-0">
          <div className="lang-en font-semibold" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>{hi}</div>
          <div className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{detail}</div>
          <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{detailHi}</div>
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
    <div className="mt-8 rounded-2xl border-l-4 p-5" style={{ background: palette.bg, borderColor: palette.border }}>
      <div className="flex items-start gap-3">
        <div className="text-xl">{palette.icon}</div>
        <div className="min-w-0">
          <div className="lang-en font-bold" style={{ color: "var(--ink)" }}>{title}</div>
          <div className="lang-hi text-sm font-normal" style={{ color: "rgba(26,34,56,0.65)" }}>{titleHi}</div>
          <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the lesson ---------- */

export default function AadhaarWhatToShareLesson() {
  return (
    <div>
      <Lede
        en="Aadhaar is the most-asked-for ID in India  -  and the most-misused one. The number itself is not a secret (it's printed on every KYC form), but the full 12-digit number PLUS your biometric or OTP lets someone open a loan, SIM, or bank account in your name. UIDAI gives you four powerful tools  -  masked Aadhaar, VID, mAadhaar app, and biometric lock  -  that almost nobody uses. This 8-minute lesson teaches all four, plus the exact rule for when to say &quot;no&quot;."
        hi="भारत में सबसे ज़्यादा माँगी जाने वाली ID  -  और सबसे ज़्यादा दुरुपयोग होने वाली  -  आधार है। नंबर ख़ुद गुप्त नहीं है (हर KYC form पर छपा है), पर पूरे 12 अंक + आपका biometric या OTP से कोई आपके नाम पर loan, SIM, bank खाता खुलवा सकता है। UIDAI चार ताक़तवर tool देती है  -  masked आधार, VID, mAadhaar app, और biometric lock  -  जिनका लगभग कोई इस्तेमाल नहीं करता। यह 8 मिनट का पाठ चारों सिखाता है, और &quot;नहीं&quot; कहने का सही नियम बताता है।"
      />

      <Callout tone="info" title="The core rule" titleHi="मूल नियम">
        <strong>
          Share Aadhaar only when a law says they must collect it, and even
          then share the LEAST revealing form: masked Aadhaar, VID, or offline
          XML  -  never the plain photocopy. Never share the OTP that arrives on
          your phone when someone else is &quot;verifying&quot; you.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          आधार सिर्फ़ तब दें जब क़ानून उन्हें माँगने को कहता हो, और तब भी सबसे
          कम उजागर करने वाला रूप दें: masked आधार, VID, या offline XML  -  plain
          photocopy कभी नहीं। कोई आपको &quot;verify&quot; कर रहा हो और phone पर
          OTP आए तो वह OTP कभी किसी से share न करें।
        </span>
      </Callout>

      <H2 en="Your 4 UIDAI tools  -  set up today" hi="UIDAI के 4 tool  -  आज सेट करें" />

      <Step
        n={1}
        en="Masked Aadhaar  -  first 8 digits hidden"
        hi="Masked आधार  -  पहले 8 अंक छिपे हुए"
        detail="Go to myaadhaar.uidai.gov.in → Download Aadhaar → tick 'Do you want a masked Aadhaar?'. The PDF shows only the last 4 digits (xxxx-xxxx-1234). Legally equivalent to full Aadhaar as ID proof. Use this for hotel check-in, courier delivery, event registration, coaching class, library  -  any place that says 'Aadhaar photocopy' but doesn't legally need the full number."
        detailHi="myaadhaar.uidai.gov.in → Download Aadhaar → 'Do you want a masked Aadhaar?' पर tick करें। PDF में सिर्फ़ अंतिम 4 अंक दिखते हैं (xxxx-xxxx-1234)। ID proof के रूप में पूरे आधार के बराबर मान्य। Hotel check-in, courier delivery, event registration, coaching class, library  -  हर उस जगह इस्तेमाल करें जो 'आधार photocopy' माँगती है पर क़ानूनी रूप से पूरे नंबर की ज़रूरत नहीं है।"
      />

      <Step
        n={2}
        en="VID  -  16-digit Virtual ID that replaces Aadhaar"
        hi="VID  -  16-अंकीय Virtual ID जो आधार की जगह काम करती है"
        detail="A temporary 16-digit number that maps to your Aadhaar internally but reveals nothing. Generate at myaadhaar.uidai.gov.in → Virtual ID → Generate. Valid until you regenerate. Use it anywhere eKYC is done  -  new SIM, new bank account, mutual fund KYC. The bank/telecom gets the same verification, but your real Aadhaar never touches their database."
        detailHi="एक अस्थायी 16-अंकीय नंबर जो अंदर से आपके आधार से जुड़ा है पर कुछ भी ज़ाहिर नहीं करता। myaadhaar.uidai.gov.in → Virtual ID → Generate करें। नया बनाने तक मान्य। जहाँ भी eKYC होती है  -  नया SIM, नया bank account, mutual fund KYC  -  वहाँ इस्तेमाल करें। Bank/telecom को वही verification मिलता है, पर आपका असली आधार उनके database में कभी नहीं जाता।"
      />

      <Step
        n={3}
        en="mAadhaar app  -  your Aadhaar on your phone"
        hi="mAadhaar app  -  आपका आधार आपके phone में"
        detail="Download 'mAadhaar' (publisher: Unique Identification Authority of India) from Play Store / App Store. Set a 4-digit app PIN. You can now show your Aadhaar on your phone at airports, railway stations, hotels  -  no carrying a photocopy. The app also generates offline XML, locks/unlocks biometrics, and shows your Aadhaar history (which agency verified you, when)."
        detailHi="Play Store / App Store से 'mAadhaar' app (publisher: Unique Identification Authority of India) download करें। 4-अंकीय app PIN सेट करें। अब airport, रेलवे station, hotel पर phone में आधार दिखा सकते हैं  -  photocopy साथ ले जाने की ज़रूरत नहीं। App offline XML भी बनाती है, biometric lock/unlock करती है, और आधार history दिखाती है (किस agency ने कब verify किया)।"
      />

      <Step
        n={4}
        en="Lock your biometrics  -  unlock only when needed"
        hi="Biometric lock करें  -  ज़रूरत पर ही खोलें"
        detail="In mAadhaar app → More → Biometric Lock. Once locked, no one can use your fingerprint or iris to authenticate  -  even with a cloned fingerprint on a rubber sheet (a real reported attack on property registrations). Unlock only for 10 minutes when you need biometric eKYC done. Re-lock when done. This single setting stops Aadhaar-enabled Payment System (AePS) fraud dead."
        detailHi="mAadhaar app → More → Biometric Lock। Lock के बाद कोई आपके fingerprint या iris से authenticate नहीं कर सकता  -  rubber sheet पर cloned fingerprint से भी नहीं (property registration पर असली हुआ हमला)। biometric eKYC की ज़रूरत पर सिर्फ़ 10 मिनट के लिए खोलें। काम हो जाए तो दोबारा lock करें। यह एक setting Aadhaar-enabled Payment System (AePS) fraud को पूरी तरह रोकती है।"
      />

      <H2 en="Share or not?  -  8 everyday situations" hi="दें या नहीं?  -  8 रोज़मर्रा की स्थितियाँ" />

      <VersusRow
        tone="give"
        left="Opening a new bank account at a branch"
        leftHi="शाखा में नया bank account खोलना"
        right="Bank asks for Aadhaar for eKYC."
        rightHi="eKYC के लिए bank आधार माँगता है।"
        verdict="PMLA and RBI require it. Prefer VID if offered. Ask the bank to NOT keep a photocopy in their file  -  eKYC through the biometric scanner is the right process."
        verdictHi="PMLA और RBI इसे ज़रूरी कहते हैं। विकल्प मिले तो VID दें। Bank से कहें file में photocopy न रखे  -  biometric scanner से eKYC ही सही प्रक्रिया है।"
      />

      <VersusRow
        tone="give"
        left="New SIM card, income-tax return (PAN linking), ration card"
        leftHi="नया SIM, income-tax return (PAN linking), ration card"
        right="All three are statutorily linked to Aadhaar."
        rightHi="तीनों क़ानूनी रूप से आधार से जुड़े हैं।"
        verdict="Use VID or masked Aadhaar where accepted. For SIM eKYC, biometric scanner is now standard  -  no photocopy needed."
        verdictHi="जहाँ स्वीकार्य हो VID या masked आधार दें। SIM eKYC में अब biometric scanner मानक है  -  photocopy की ज़रूरत नहीं।"
      />

      <VersusRow
        tone="give"
        left="Admission in a government school or university, scholarship forms"
        leftHi="सरकारी स्कूल/विश्वविद्यालय में दाख़िला, छात्रवृत्ति form"
        right="Permitted under Aadhaar Act schemes list."
        rightHi="आधार Act की स्कीम सूची के तहत अनुमत।"
        verdict="Use masked Aadhaar PDF. Keep one copy of the full Aadhaar at home for cases where masking is refused."
        verdictHi="Masked आधार PDF दें। घर पर पूरे आधार की एक copy उन स्थितियों के लिए रखें जहाँ masking अस्वीकार हो।"
      />

      <VersusRow
        tone="stop"
        left="Hotel check-in, PG, guest house, Airbnb host"
        leftHi="Hotel check-in, PG, guest house, Airbnb host"
        right="They ask for a photocopy &quot;for record&quot;."
        rightHi="&quot;Record के लिए&quot; photocopy माँगते हैं।"
        verdict="No law requires Aadhaar here. Any government-issued photo ID works  -  Driving Licence, Voter ID, Passport. If they insist, give masked Aadhaar PDF only. Never leave the full number at an unverified counter."
        verdictHi="यहाँ आधार क़ानूनन ज़रूरी नहीं है। कोई भी सरकारी photo ID काम करती है  -  Driving Licence, Voter ID, Passport। वे ज़िद करें तो केवल masked आधार PDF दें। पूरा नंबर कभी भी बिना verify काउंटर पर न छोड़ें।"
      />

      <VersusRow
        tone="stop"
        left="Courier/delivery agent asking to verify ID"
        leftHi="Courier/delivery agent ID verify करने के लिए"
        right="&quot;Aadhaar दिखाइए / OTP बोलिए&quot;"
        rightHi="&quot;Aadhaar दिखाइए / OTP बोलिए&quot;"
        verdict="They can see any ID, but NO company (Amazon, Flipkart, Blue Dart, India Post) requires an OTP to deliver a parcel. &quot;OTP for delivery&quot; is now one of the top fraud entries  -  the OTP is actually for a loan or SIM in your name."
        verdictHi="वे कोई भी ID देख सकते हैं, पर कोई company (Amazon, Flipkart, Blue Dart, India Post) parcel देने के लिए OTP नहीं माँगती। &quot;Delivery का OTP&quot; अब top fraud entry है  -  वह OTP असल में आपके नाम पर loan या SIM का होता है।"
      />

      <VersusRow
        tone="stop"
        left="Loan agent / investment helper on phone or WhatsApp"
        leftHi="फ़ोन या WhatsApp पर loan agent / investment मदद"
        right="&quot;सिर्फ़ Aadhaar भेजो, loan 2 घंटे में&quot;"
        rightHi="&quot;सिर्फ़ Aadhaar भेजो, loan 2 घंटे में&quot;"
        verdict="Instant loans against Aadhaar photocopy = guaranteed fraud. Real banks and NBFCs do their own eKYC. If you must share, lock biometrics first (Step 4) and use VID, and verify the lender on the RBI website before sending anything."
        verdictHi="आधार photocopy पर instant loan = पक्का fraud। असली bank और NBFC अपनी eKYC ख़ुद करते हैं। share ज़रूरी हो तो पहले biometric lock करें (Step 4), VID दें, और कुछ भी भेजने से पहले RBI website पर lender जाँचें।"
      />

      <VersusRow
        tone="stop"
        left="Property registration  -  fingerprint on a biometric scanner"
        leftHi="Property registration  -  biometric scanner पर fingerprint"
        right="Sub-registrar office scans your fingerprint on a visitor device."
        rightHi="Sub-registrar कार्यालय visitor device पर आपका fingerprint scan करता है।"
        verdict="This is the #1 route for AePS fraud: rogue agents clone the print from the scanner. Lock biometrics BEFORE visiting the office (via mAadhaar app). Unlock only for the exact moment of scan. Re-lock before leaving."
        verdictHi="AePS fraud का यह #1 रास्ता है: भ्रष्ट agent scanner से print clone कर लेते हैं। कार्यालय जाने से पहले mAadhaar app से biometric lock करें। scan के ठीक समय ही unlock करें। निकलने से पहले दोबारा lock करें।"
      />

      <VersusRow
        tone="stop"
        left="Any WhatsApp message asking you to &quot;verify Aadhaar&quot;"
        leftHi="कोई भी WhatsApp message जो &quot;आधार verify करें&quot; कहे"
        right="A link, a PDF, a form, or an OTP-share request."
        rightHi="एक link, PDF, form, या OTP-share की माँग।"
        verdict="UIDAI NEVER verifies Aadhaar over WhatsApp, SMS or email. All real services are at uidai.gov.in or in the mAadhaar app. Report the sender in WhatsApp (chat menu → Report)."
        verdictHi="UIDAI कभी भी WhatsApp, SMS या email से आधार verify नहीं करती। सभी असली सेवाएँ uidai.gov.in या mAadhaar app में हैं। भेजने वाले को WhatsApp में report करें (chat menu → Report)।"
      />

      <H2 en="If your Aadhaar is already compromised" hi="आधार पहले से compromise हो चुका है?" />
      <P
        en="Signs: unknown SMS 'Rs X debited from your Aadhaar-linked account', a loan EMI you never took, a SIM you never requested is active on your number, or your Aadhaar history (mAadhaar → Authentication History) shows agencies you don't recognise. Act in this order:"
        hi="पहचान: अनजान SMS 'आपके आधार-जुड़े खाते से ₹X कटा', कभी न लिया EMI, कभी न माँगा SIM आपके number पर active, या आपकी आधार history (mAadhaar → Authentication History) में अजनबी agency। इस क्रम में करें:"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Lock biometrics immediately</strong> via mAadhaar app → Biometric Lock. Stops any future AePS transaction.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            mAadhaar app → Biometric Lock से तुरंत biometric lock करें। आगे की कोई AePS transaction रुक जाती है।
          </div>
        </li>
        <li>
          <strong>Download Authentication History</strong> from mAadhaar app for the last 6 months. Note the exact agency + date + time of every entry you don&apos;t recognise. These are your evidence.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            mAadhaar app से पिछले 6 महीने की Authentication History download करें। हर अजनबी entry की agency + तारीख़ + समय नोट करें। यही आपका सबूत है।
          </div>
        </li>
        <li>
          <strong>Call UIDAI helpline 1947</strong> (free, 24×7) and report. They give a complaint reference number  -  save it.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            UIDAI helpline 1947 (मुफ़्त, 24×7) पर call कर report करें। वे complaint reference नंबर देते हैं  -  संभाल कर रखें।
          </div>
        </li>
        <li>
          <strong>Call 1930 and file at{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>
            cybercrime.gov.in
          </a>.</strong> Attach the authentication history and any SMS screenshots.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            1930 पर call करें और cybercrime.gov.in पर शिकायत करें। authentication history और SMS screenshot लगाएँ।
          </div>
        </li>
        <li>
          <strong>Freeze CIBIL / Experian credit report</strong> at cibil.com → My Account → place a security freeze. New loans in your name will be denied for the freeze period.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            cibil.com → My Account से CIBIL/Experian credit report freeze करें। freeze अवधि में आपके नाम पर नया loan अस्वीकार होगा।
          </div>
        </li>
        <li>
          <strong>Dispute every unknown loan / SIM</strong> directly with the bank / telecom. Under RBI/TRAI rules, the burden is on them to prove you took it, not on you to prove you didn&apos;t.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            हर अनजान loan / SIM को सीधे bank / telecom से dispute करें। RBI/TRAI नियमों के तहत साबित करने का बोझ उन पर है कि आपने लिया, आप पर नहीं कि नहीं लिया।
          </div>
        </li>
      </ol>

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Pick one elder in your family. Install mAadhaar on their phone. Download their masked Aadhaar PDF. Lock their biometrics. Save it all on their home screen. 15 minutes once, and the single biggest attack surface in India  -  their full Aadhaar  -  becomes practically unusable to a scammer.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          परिवार के एक बुज़ुर्ग को चुनें। उनके phone पर mAadhaar install करें। उनका masked आधार PDF download करें। biometric lock करें। सब home screen पर रखें। एक बार के 15 मिनट, और भारत का सबसे बड़ा attack surface  -  उनका पूरा आधार  -  scammer के लिए लगभग बेकार हो जाता है।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="A courier agent arrives with your parcel and says: 'Please read out the 6-digit OTP that just came on your phone  -  it's for delivery confirmation.' You check and the OTP really did just arrive. What do you do, and what is actually happening?"
        hi="एक courier agent आपका parcel लेकर आता है और कहता है: 'अपने phone पर अभी-अभी आया 6-अंकीय OTP बोलिए  -  delivery confirmation के लिए है।' आप देखते हैं कि OTP सच में अभी आया है। आप क्या करेंगे, और असल में क्या हो रहा है?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> Do NOT share the OTP. No courier company in India uses an OTP to confirm delivery. What is actually happening: a scammer with your Aadhaar number has started an Aadhaar-OTP based eKYC  -  for a new SIM, instant loan or wallet  -  in your name. The OTP that arrived is on YOUR Aadhaar-linked mobile. If you read it out, the eKYC completes and the loan/SIM is issued to the scammer. Refuse the OTP. Accept the parcel against signature only (or refuse the parcel). Then open mAadhaar and check Authentication History  -  if any new agency appears, follow the recovery steps above.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> OTP मत बताइए। भारत की कोई courier company delivery confirm करने के लिए OTP इस्तेमाल नहीं करती। असल में हो यह रहा है: आपके आधार नंबर वाला scammer आपके नाम पर Aadhaar-OTP आधारित eKYC शुरू कर चुका है  -  नए SIM, instant loan या wallet के लिए। जो OTP आया है वह आपके आधार-जुड़े mobile पर है। बोल दिया तो eKYC पूरी होगी और loan/SIM scammer को मिल जाएगा। OTP मना करें। parcel सिर्फ़ signature पर लें (या मना करें)। फिर mAadhaar खोलकर Authentication History देखें  -  कोई नई agency दिखे तो ऊपर दिए recovery क़दम उठाएँ।
        </div>
      </div>
    </div>
  );
}
