import { Lede, H2, P, Callout } from "./_components";

/**
 * Lesson-scoped component: a numbered passphrase example row used in the
 * "How to build a passphrase" section.
 */
function PassphraseRow({
  n,
  weak,
  strong,
  hi,
}: {
  n: number;
  weak: string;
  strong: string;
  hi: string;
}) {
  return (
    <div
      className="mt-3 rounded-xl border p-4 md:p-5"
      style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
    >
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
          style={{ background: "var(--teal)", color: "#fff" }}
        >
          {n}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold" style={{ color: "var(--coral)" }}>
                ✗ Weak
              </span>
              <code
                className="rounded px-2 py-0.5 font-mono text-sm"
                style={{ background: "rgba(249,112,98,0.1)", color: "var(--ink)" }}
              >
                {weak}
              </code>
            </div>
            <span aria-hidden style={{ color: "rgba(26,34,56,0.3)" }}>→</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold" style={{ color: "var(--teal-700)" }}>
                ✓ Strong
              </span>
              <code
                className="rounded px-2 py-0.5 font-mono text-sm"
                style={{ background: "rgba(13,148,136,0.1)", color: "var(--ink)" }}
              >
                {strong}
              </code>
            </div>
          </div>
          <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>
            <span className="lang-hi">{hi}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Lesson-scoped component: a priority account row for the "Protect these
 * five first" section. Each row carries a rank, an account label with a
 * one-line reason, and the direct 2FA setup URL for that service.
 */
function AccountRow({
  rank,
  en,
  hi,
  why,
  whyHi,
  href,
}: {
  rank: number;
  en: string;
  hi: string;
  why: string;
  whyHi: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 flex items-start gap-3 rounded-xl border p-4 md:p-5 bg-white transition hover:shadow-sm"
      style={{ borderColor: "rgba(26,34,56,0.1)" }}
    >
      <div
        className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl text-base font-bold"
        style={{ background: "rgba(13,148,136,0.1)", color: "var(--teal-700)" }}
      >
        #{rank}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-semibold" style={{ color: "var(--ink)" }}>
          <span className="lang-en">{en}</span>
          <span className="lang-hi">{hi}</span>
        </div>
        <p className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
          <span className="lang-en">{why}</span>
          <span className="lang-hi">{whyHi}</span>
        </p>
      </div>
      <div
        className="shrink-0 self-center text-sm font-semibold"
        style={{ color: "var(--teal-700)" }}
      >
        <span className="lang-en">Set up →</span>
        <span className="lang-hi">सेट करें →</span>
      </div>
    </a>
  );
}

/**
 * Lesson-scoped component: ranks the three 2FA methods from strongest to
 * weakest, with a one-line "when to use" note on each.
 */
function MethodCard({
  rank,
  name,
  hi,
  verdict,
  verdictHi,
  note,
  noteHi,
  tone,
}: {
  rank: number;
  name: string;
  hi: string;
  verdict: string;
  verdictHi: string;
  note: string;
  noteHi: string;
  tone: "good" | "ok" | "weak";
}) {
  const colors = {
    good: { chip: "rgba(13,148,136,0.1)", fg: "var(--teal-700)" },
    ok: { chip: "rgba(244,201,93,0.2)", fg: "#8a6a10" },
    weak: { chip: "rgba(249,112,98,0.1)", fg: "var(--coral)" },
  }[tone];
  return (
    <div
      className="mt-3 rounded-xl border p-4 md:p-5 bg-white"
      style={{ borderColor: "rgba(26,34,56,0.1)" }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-semibold" style={{ color: "var(--ink)" }}>
            <span className="lang-en">
              #{rank} · {name}
            </span>
            <span className="lang-hi">
              #{rank} · {hi}
            </span>
          </div>
        </div>
        <span
          className="shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold"
          style={{ background: colors.chip, color: colors.fg }}
        >
          <span className="lang-en">{verdict}</span>
          <span className="lang-hi">{verdictHi}</span>
        </span>
      </div>
      <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
        <span className="lang-en">{note}</span>
        <span className="lang-hi">{noteHi}</span>
      </p>
    </div>
  );
}

export default function PasswordsAnd2FA() {
  return (
    <>
      <Lede
        en="Think of one password you probably reuse. Now imagine the website that holds it leaked yesterday  -  and the attacker just typed that same password into your email, your bank, your WhatsApp. This is how 7 out of 10 account takeovers happen in India today. The fix takes 15 minutes, costs nothing, and starts with two ideas: one passphrase per account, and a second lock called 2FA."
        hi="एक ऐसा password सोचिए जो आप शायद दोहराते हैं। अब मान लीजिए कि वो website जो उसे रखती थी कल leak हो गई  -  और हमलावर ने वही password आपके email, bank, WhatsApp में डाल दिया। भारत में आज 10 में से 7 account hijack ऐसे ही होते हैं। इसका समाधान 15 मिनट में हो जाता है, मुफ़्त है, और दो विचारों से शुरू होता है: हर account के लिए एक passphrase, और एक दूसरा lock जिसे 2FA कहते हैं।"
      />

      <Callout
        tone="warn"
        title="The one-password trap"
        titleHi="एक-password जाल"
        body="If you use the same password on two sites, you don't have two accounts  -  you have one account spread across two sites. When either one is breached, both are gone. And breaches happen weekly: haveibeenpwned.com has 13 billion leaked credentials indexed today."
        bodyHi="अगर आप दो sites पर एक ही password इस्तेमाल करते हैं, तो आपके दो account नहीं हैं  -  एक account दो sites पर फैला है। जब कोई एक भी हो, दोनों चले जाते हैं। और leak हर हफ़्ते होते हैं: haveibeenpwned.com पर आज 13 अरब leaked credential सूचीबद्ध हैं।"
      />

      <H2 en="Why complex passwords stopped working" hi="क्यों complex password अब काम नहीं करते" />
      <P
        en="For 20 years we were told: mix uppercase, lowercase, numbers, symbols. P@ssw0rd123! That advice is now wrong. Modern attackers don't type passwords  -  they run software that tries billions per second. P@ssw0rd123! breaks in 3 hours. CorrectHorseBatteryStaple takes 550 years."
        hi="20 साल तक हमें सिखाया गया: capital, small, number, symbol मिलाओ। P@ssw0rd123! यह सलाह अब ग़लत है। आधुनिक हमलावर password टाइप नहीं करते  -  वो software चलाते हैं जो हर सेकंड अरबों आज़माता है। P@ssw0rd123! 3 घंटे में टूटता है। CorrectHorseBatteryStaple को 550 साल लगते हैं।"
      />
      <P
        en="Length beats complexity. Four random common words  -  a passphrase  -  are easier to remember AND harder to crack than a short jumble of symbols. Length is what matters: every extra character multiplies cracking time."
        hi="लम्बाई, जटिलता को हराती है। चार साधारण शब्द  -  एक passphrase  -  याद रखना आसान, तोड़ना मुश्किल, बजाय छोटे symbol के मिश्रण के। जो मायने रखता है वो लम्बाई है: हर अतिरिक्त अक्षर तोड़ने का समय कई गुना बढ़ाता है।"
      />

      <H2 en="How to build a passphrase" hi="Passphrase कैसे बनाएँ" />
      <P
        en="Pick four unrelated words  -  a thing, a place, a colour, an action. Stick them together. Add a number or a symbol only if the site demands. That's it."
        hi="चार असंबंधित शब्द चुनें  -  एक चीज़, एक जगह, एक रंग, एक क्रिया। जोड़ दीजिए। Number या symbol तब डालें जब site माँगे। बस इतना ही।"
      />

      <PassphraseRow
        n={1}
        weak="Rahul@2024"
        strong="MangoRiverOrangeDance"
        hi="एक नाम और साल  -  हमलावर पहले यही आज़माते हैं। चार असंबंधित शब्द जोड़ें।"
      />
      <PassphraseRow
        n={2}
        weak="Password123!"
        strong="ElephantDelhiSilverRun42"
        hi="20 अक्षर, याद रखना आसान, लेकिन तोड़ने में सदियाँ लगेंगी।"
      />
      <PassphraseRow
        n={3}
        weak="qwerty"
        strong="TeaMumbaiGreenJump!"
        hi="एक चीज़, एक शहर, एक रंग, एक क्रिया  -  आपकी अपनी कहानी।"
      />

      <Callout
        tone="info"
        title="Don't memorise more than three"
        titleHi="तीन से ज़्यादा याद मत रखिए"
        body="You should know by heart: your phone passphrase, your email passphrase, and your password-manager passphrase. The password manager remembers everything else. Trying to memorise 40 passwords is why people reuse them."
        bodyHi="आपको ज़बानी याद होने चाहिए: phone passphrase, email passphrase, और password-manager passphrase। बाक़ी सब password manager याद रखता है। 40 passwords याद रखने की कोशिश  -  इसी कारण लोग उन्हें दोहराते हैं।"
      />

      <H2 en="Pick a password manager tonight" hi="आज रात एक password manager चुनें" />
      <P
        en="A password manager is an app that stores all your passwords behind one master passphrase. It fills them in for you. It generates new, unique ones per site. It warns you when a saved password has leaked. Three free options that all work well in India:"
        hi="Password manager एक app है जो आपके सारे password एक master passphrase के पीछे रखता है। आपके लिए वे भरता है। हर site के लिए नया, अलग बनाता है। Saved password leak हो तो चेतावनी देता है। भारत में अच्छे से चलने वाले तीन मुफ़्त विकल्प:"
      />
      <ul className="mt-4 space-y-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
        <li>
          <span className="lang-en">
            <strong>Bitwarden</strong>  -  free forever, open-source, works on every device. Best overall.
          </span>
          <span className="lang-hi">
            <strong>Bitwarden</strong>  -  हमेशा मुफ़्त, open-source, हर device पर। कुल मिलाकर सर्वश्रेष्ठ।
          </span>
        </li>
        <li>
          <span className="lang-en">
            <strong>Google Password Manager</strong>  -  built into Chrome and every Android phone. Easiest if you already use Google.
          </span>
          <span className="lang-hi">
            <strong>Google Password Manager</strong>  -  Chrome और हर Android phone में पहले से। अगर Google पहले से इस्तेमाल करते हैं तो सबसे आसान।
          </span>
        </li>
        <li>
          <span className="lang-en">
            <strong>Apple iCloud Keychain</strong>  -  built into every iPhone. Set and forget.
          </span>
          <span className="lang-hi">
            <strong>Apple iCloud Keychain</strong>  -  हर iPhone में पहले से। एक बार सेट करो, भूल जाओ।
          </span>
        </li>
      </ul>

      <H2 en="What 2FA actually is" hi="2FA असल में क्या है" />
      <P
        en="2FA  -  two-factor authentication  -  adds a second lock. Even if someone steals your passphrase, they can't log in without a code generated on YOUR phone in the last 30 seconds. That one extra step blocks over 99% of account hijacks (Google's own 2024 data)."
        hi="2FA  -  two-factor authentication  -  एक दूसरा lock जोड़ता है। कोई आपका passphrase चुरा भी ले, तो वो log in नहीं कर सकता जब तक पिछले 30 सेकंड में आपके phone पर बना code न हो। यह एक अतिरिक्त क़दम 99% से अधिक account hijack रोकता है (Google का 2024 data)।"
      />

      <H2 en="Three kinds of 2FA  -  rank them" hi="तीन तरह के 2FA  -  वरीयता क्रम" />

      <MethodCard
        rank={1}
        name="Authenticator app"
        hi="Authenticator app"
        verdict="✓ Strongest"
        verdictHi="✓ सबसे मज़बूत"
        note="Google Authenticator, Microsoft Authenticator, or Authy. Generates a fresh 6-digit code every 30 seconds, offline. Can't be intercepted by SIM swap. Use this everywhere it's offered."
        noteHi="Google Authenticator, Microsoft Authenticator, या Authy। हर 30 सेकंड में नया 6-अंकीय code, offline। SIM swap से रोका नहीं जा सकता। जहाँ भी मिले इस्तेमाल करें।"
        tone="good"
      />

      <MethodCard
        rank={2}
        name="Hardware security key"
        hi="Hardware security key"
        verdict="✓ Strongest for journalists, activists, finance teams"
        verdictHi="✓ पत्रकारों, कार्यकर्ताओं, वित्त team के लिए सर्वोत्तम"
        note="A physical USB key (YubiKey ~₹3,500) you tap to log in. Phishing-proof  -  the key refuses to work on a fake site. Overkill for most users; essential for high-risk ones."
        noteHi="एक भौतिक USB key (YubiKey लगभग ₹3,500) जिसे log in के लिए छूते हैं। Phishing से सुरक्षित  -  fake site पर काम नहीं करती। आम user के लिए ज़रूरत से ज़्यादा; उच्च-जोखिम वालों के लिए आवश्यक।"
        tone="good"
      />

      <MethodCard
        rank={3}
        name="SMS OTP"
        hi="SMS OTP"
        verdict="⚠ Better than nothing, but weak"
        verdictHi="⚠ कुछ न होने से बेहतर, पर कमज़ोर"
        note="SIM swap scams are rising  -  a scammer calls your telco pretending to be you and ports your number. Suddenly they get your OTPs, not you. Use SMS 2FA only when no better option exists, like most Indian banks today."
        noteHi="SIM swap scam बढ़ रहे हैं  -  scammer आपके telco को call करके आप होने का नाटक करता है और आपका number अपने नाम करा लेता है। अचानक OTP उसे मिलते हैं, आपको नहीं। SMS 2FA सिर्फ़ तब इस्तेमाल करें जब बेहतर विकल्प न हो, जैसे आज के ज़्यादातर भारतीय bank में।"
        tone="weak"
      />

      <Callout
        tone="warn"
        title="Never share an OTP  -  ever, with anyone"
        titleHi="OTP कभी share मत कीजिए  -  किसी के साथ नहीं"
        body="No bank, no company, no 'customer care' agent, no 'policeman' will ever genuinely need your OTP. The OTP is the thing that proves it's you. Giving it away is handing over the key. If someone asks  -  it's a scam, 100% of the time."
        bodyHi="कोई bank, कोई कंपनी, कोई 'customer care' एजेंट, कोई 'पुलिस वाला' वास्तव में कभी आपके OTP की ज़रूरत नहीं डालेगा। OTP वह चीज़ है जो साबित करती है कि यह आप ही हैं। उसे देना  -  चाबी सौंपना है। कोई माँगे  -  scam है, 100%।"
      />

      <H2 en="Protect these five accounts tonight" hi="आज रात इन पाँच accounts को सुरक्षित करें" />
      <P
        en="You cannot do everything at once. Start with these five  -  in this order. They are the keys to the rest of your digital life."
        hi="एक बार में सब कुछ नहीं हो सकता। इन पाँच से शुरू करें  -  इसी क्रम में। ये आपकी बाक़ी digital ज़िन्दगी की चाभियाँ हैं।"
      />

      <AccountRow
        rank={1}
        en="Your primary email (Gmail / Outlook)"
        hi="आपका मुख्य email (Gmail / Outlook)"
        why="If someone gets your email, they click 'forgot password' on every other site and own everything. Lock this first."
        whyHi="अगर कोई आपके email पर क़ब्ज़ा कर ले, तो वो हर दूसरी site पर 'password भूल गए' दबाकर सब पर क़ब्ज़ा कर लेता है। सबसे पहले यह बंद करें।"
        href="https://myaccount.google.com/signinoptions/two-step-verification"
      />
      <AccountRow
        rank={2}
        en="Your bank / UPI app"
        hi="आपका bank / UPI app"
        why="Money is the point. Most Indian banks still use SMS OTP  -  turn on in-app 2FA if your bank offers it, and set a UPI PIN you don't share."
        whyHi="पैसा ही निशाना है। ज़्यादातर भारतीय bank अभी SMS OTP इस्तेमाल करते हैं  -  अगर आपकी bank देती है तो in-app 2FA चालू करें, और एक UPI PIN रखें जो किसी को न बताएँ।"
        href="https://rbi.org.in/"
      />
      <AccountRow
        rank={3}
        en="WhatsApp (two-step PIN)"
        hi="WhatsApp (two-step PIN)"
        why="Blocks the 'cousin lost phone' takeover scam. Six-digit PIN, 60 seconds to set up."
        whyHi="'भाई का phone खो गया' वाला takeover scam रोकता है। छह-अंकीय PIN, 60 सेकंड में सेट।"
        href="https://faq.whatsapp.com/1920866721452534"
      />
      <AccountRow
        rank={4}
        en="Aadhaar / UIDAI (mAadhaar app)"
        hi="आधार / UIDAI (mAadhaar app)"
        why="Lock biometrics so no one can authenticate in your name. Set a 6-digit mAadhaar PIN. Takes 3 minutes."
        whyHi="Biometrics lock करें ताकि कोई आपके नाम से authenticate न कर सके। 6-अंकीय mAadhaar PIN रखें। 3 मिनट लगते हैं।"
        href="https://uidai.gov.in/en/my-aadhaar/avail-aadhaar-services/biometric-lock-unlock.html"
      />
      <AccountRow
        rank={5}
        en="Social media (Instagram / Facebook / X)"
        hi="Social media (Instagram / Facebook / X)"
        why="Takeover means scammers message your friends in your voice asking for money. Protects your network, not just you."
        whyHi="Takeover का मतलब है scammer आपके दोस्तों को आपकी आवाज़ में पैसे माँगते हुए message करते हैं। यह आपका network बचाता है, सिर्फ़ आपको नहीं।"
        href="https://www.facebook.com/help/148233965247823"
      />

      <H2 en="What if you're already hacked" hi="अगर पहले से hack हो चुके हैं" />
      <P
        en="Signs: friends message you about strange DMs from your account, you can't log in to email, money leaves your bank without an OTP you remember, or your phone shows 'SIM registration failed' suddenly. If any of these happen, act in this order:"
        hi="संकेत: दोस्त कहते हैं कि आपके account से अजीब DM आए, email में log in नहीं हो रहा, bank से पैसे गए पर कोई याद OTP नहीं, या phone पर अचानक 'SIM registration failed' दिख रहा। इनमें से कुछ भी हो, इसी क्रम में कार्य करें:"
      />
      <ol className="mt-4 space-y-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
        <li>
          <span className="lang-en">
            <strong>1. Call your bank from the number on the back of your card.</strong> Freeze the account. They'll walk you through stopping transactions.
          </span>
          <span className="lang-hi">
            <strong>1. Card के पीछे वाले number पर bank को call करें।</strong> Account freeze कराएँ। वे transaction रोकने में मदद करेंगे।
          </span>
        </li>
        <li>
          <span className="lang-en">
            <strong>2. Report to 1930 or cybercrime.gov.in within 24 hours.</strong> The first 24 hours are when the money can still be reversed. After that, odds drop sharply.
          </span>
          <span className="lang-hi">
            <strong>2. 24 घंटे के अंदर 1930 पर या cybercrime.gov.in पर रिपोर्ट करें।</strong> पहले 24 घंटे में पैसा वापस आ सकता है। उसके बाद संभावना बहुत घट जाती है।
          </span>
        </li>
        <li>
          <span className="lang-en">
            <strong>3. Change your email passphrase from a trusted device,</strong> then enable 2FA on it. This cuts off the attacker's path to your other accounts.
          </span>
          <span className="lang-hi">
            <strong>3. किसी भरोसेमंद device से email passphrase बदलें,</strong> फिर उस पर 2FA लगाएँ। इससे हमलावर का आपके बाक़ी accounts तक रास्ता बंद होता है।
          </span>
        </li>
        <li>
          <span className="lang-en">
            <strong>4. Check haveibeenpwned.com</strong> for which breaches exposed your email, then change the passphrase on every one of those sites.
          </span>
          <span className="lang-hi">
            <strong>4. haveibeenpwned.com पर देखें</strong> किन leaks में आपका email था, फिर उन सब sites के passphrase बदलें।
          </span>
        </li>
        <li>
          <span className="lang-en">
            <strong>5. If your SIM stopped working  -  rush to your telco shop with ID.</strong> That's an active SIM swap in progress. Minutes matter.
          </span>
          <span className="lang-hi">
            <strong>5. अगर SIM काम करना बंद हो  -  ID लेकर telco की दुकान पर दौड़ें।</strong> यह चल रहा SIM swap है। मिनट मायने रखते हैं।
          </span>
        </li>
      </ol>

      <H2 en="Teach this to one person this week" hi="इस हफ़्ते एक को यह सिखाएँ" />
      <P
        en="Everyone has that one family member who uses 'ramesh123' on everything. Sit with them tonight for 20 minutes. Set up one strong email passphrase. Install Google Authenticator. Turn on 2FA for their email. That one evening prevents the single biggest cause of digital loss in Indian families."
        hi="हर परिवार में एक ऐसा सदस्य होता है जो हर जगह 'ramesh123' इस्तेमाल करता है। आज रात 20 मिनट उनके साथ बैठें। एक मज़बूत email passphrase सेट करें। Google Authenticator install करें। उनके email पर 2FA चालू करें। वह एक शाम भारतीय परिवारों में digital नुक़सान के सबसे बड़े कारण को रोकती है।"
      />

      <Callout
        tone="good"
        title="Quiz  -  your sister just WhatsApp'd this"
        titleHi="Quiz  -  बहन ने अभी यह WhatsApp किया"
        body={`"Please send OTP fast, I'm stuck on an Amazon order, it got sent to your number by mistake." She's a real person, that's really her number. What do you do?`}
        bodyHi={`"Jaldi OTP bhejo, main Amazon order mein atak gayi, galti se tumhare number pe OTP aa gaya hai." वो असली है, number भी असली। आप क्या करेंगे?`}
      />

      <P
        en="Answer: Do not send the OTP. Any OTP. The scam is this: scammers have her WhatsApp account already compromised. They are trying to port your phone number or log into one of your accounts, and they need YOUR OTP, not hers. The 'Amazon order' story is cover. Call her on a voice call  -  on her number  -  and ask directly. 90% of the time she has no idea a message was sent."
        hi="उत्तर: OTP मत भेजिए। कोई भी OTP। scam यह है: scammer उसके WhatsApp account पर पहले से क़ब्ज़ा कर चुके हैं। वे आपका phone number port कर रहे हैं या आपके किसी account में log in करने की कोशिश कर रहे हैं, और उन्हें आपका OTP चाहिए, उसका नहीं। 'Amazon order' बहाना है। उसे voice call करें  -  उसके number पर  -  और सीधे पूछें। 90% बार उसे पता भी नहीं कि message गया।"
      />
    </>
  );
}
