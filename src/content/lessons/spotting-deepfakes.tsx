import type { ReactNode } from "react";

/* ---------- small building blocks (bilingual-friendly) ---------- */

function Lede({ en, hi }: { en: string; hi: string }) {
  return (
    <div className="mt-8">
      <p className="text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>
        {en}
      </p>
      <p className="mt-2 text-lg leading-relaxed" style={{ color: "rgba(26,34,56,0.65)" }}>
        {hi}
      </p>
    </div>
  );
}

function H2({ en, hi }: { en: string; hi: string }) {
  return (
    <h2 className="mt-14 text-2xl md:text-3xl font-bold" style={{ color: "var(--ink)" }}>
      {en}
      <span className="block text-base font-normal mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>
        {hi}
      </span>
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

function Sign({
  n,
  en,
  hi,
  how,
  howHi,
  example,
  exampleHi,
}: {
  n: number;
  en: string;
  hi: string;
  how: string;
  howHi: string;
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
          <div className="font-bold text-lg" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="text-base" style={{ color: "rgba(26,34,56,0.7)" }}>{hi}</div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(13,148,136,0.08)" }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--teal-700)" }}>
            How to check · कैसे देखें
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{how}</div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{howHi}</div>
        </div>
        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(249,112,98,0.06)" }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
            Example · उदाहरण
          </div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{example}</div>
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{exampleHi}</div>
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
          <div className="font-bold" style={{ color: "var(--ink)" }}>{title}</div>
          <div className="text-sm font-normal" style={{ color: "rgba(26,34,56,0.65)" }}>{titleHi}</div>
          <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the lesson ---------- */

export default function SpottingDeepfakesLesson() {
  return (
    <div>
      <Lede
        en="A 'deepfake' is a fake video, photo or voice recording made by AI — convincing enough that a parent, a bank, or a court can be fooled. In 2024-2026 India has seen deepfakes of Rashmika Mandanna, Sachin Tendulkar, Mukesh Ambani, and even of Prime Minister Modi used to promote scam investments. The good news: most deepfakes still break in five predictable ways. This 6-minute lesson teaches you to spot each one in under 30 seconds."
        hi="'Deepfake' एक नकली video, photo या आवाज़ है जिसे AI बनाती है — इतनी असली कि माता-पिता, बैंक या अदालत भी धोखा खा सकते हैं। 2024-2026 में भारत में रश्मिका मंदाना, सचिन तेंदुलकर, मुकेश अंबानी और प्रधानमंत्री मोदी तक के deepfake scam investment के लिए use हुए हैं। अच्छी ख़बर: ज़्यादातर deepfake अब भी पाँच पहचानी जा सकने वाली ग़लतियाँ करते हैं। यह 6 मिनट का पाठ हर एक को 30 सेकंड में पकड़ना सिखाता है।"
      />

      <Callout tone="danger" title="If a video shocks you or asks for money — assume it's fake first" titleHi="जो video चौंकाए या पैसे माँगे — पहले उसे नकली मानें">
        Deepfake scams succeed because panic overrides thinking. A &quot;voice
        of your son&quot; crying for bail money, a &quot;video of Modiji&quot;
        endorsing crypto, a &quot;clip of your CEO&quot; asking for a wire
        transfer — all are now routine. Before you forward, pay or react,
        apply the 5 checks below.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          Deepfake घोटाले इसलिए सफल होते हैं क्योंकि घबराहट सोच को दबा देती
          है। &quot;आपके बेटे की आवाज़&quot; ज़मानत के पैसे माँगती, &quot;मोदीजी
          का video&quot; crypto का प्रचार करता, &quot;आपके CEO का clip&quot;
          wire transfer माँगता — सब अब आम बात है। Forward, payment या react
          करने से पहले नीचे के 5 check लगाएँ।
        </span>
      </Callout>

      <H2 en="The 5 signs of a deepfake" hi="Deepfake की पाँच पहचान" />

      <Sign
        n={1}
        en="Lips, teeth and tongue don't match the sound."
        hi="होंठ, दाँत और जीभ आवाज़ से मेल नहीं खाते।"
        how="Watch only the mouth for 10 seconds. Pause at words with hard sounds — 'p', 'b', 'm' close the lips. 'f', 'v' tuck lower lip under teeth. Deepfakes smear these moments. Teeth may flicker, blur, or appear to have no gaps."
        howHi="10 सेकंड सिर्फ़ मुँह देखें। कठोर आवाज़ों पर रुकें — 'प', 'ब', 'म' में होंठ बंद होते हैं। 'फ़', 'व' में निचला होंठ दाँतों के नीचे जाता है। Deepfake यहाँ गड़बड़ करते हैं। दाँत टिमटिमा सकते हैं, धुँधले हो सकते हैं, या बिना गैप के दिखें।"
        example="The viral 'Modiji garba' video (Nov 2023) — mouth motion was smooth but the P and B sounds didn't close the lips cleanly."
        exampleHi="viral 'मोदीजी गरबा' video (Nov 2023) — मुँह की हरकत smooth थी पर प और ब की आवाज़ पर होंठ साफ़ बंद नहीं हुए।"
      />

      <Sign
        n={2}
        en="Eyes don't blink naturally, or don't blink at all."
        hi="आँखें ठीक से नहीं झपकतीं, या बिल्कुल नहीं झपकतीं।"
        how="A normal adult blinks 15-20 times a minute. Count blinks in a 30-second clip — under 5 is suspicious. Also: both eyes should blink together. One lazy eyelid, or one eye half-shut, is a tell."
        howHi="सामान्य वयस्क मिनट में 15-20 बार पलक झपकाता है। 30 सेकंड के clip में गिनें — 5 से कम शक की बात। और: दोनों आँखें साथ झपकानी चाहिए। एक पलक सुस्त, या एक आँख आधी बंद — यह पहचान है।"
        example="Early Rashmika Mandanna deepfake (2023) — the actress's face barely blinked for 20 seconds."
        exampleHi="शुरुआती रश्मिका मंदाना deepfake (2023) — अभिनेत्री का चेहरा 20 सेकंड तक मुश्किल से झपका।"
      />

      <Sign
        n={3}
        en="Edges of face, hair and ear don't match the background."
        hi="चेहरे, बालों और कान के किनारे background से मेल नहीं खाते।"
        how="Look at the outline of the face, especially where hair meets forehead and where the ear meets the side of the head. Deepfakes often have a faint 'halo' or blur. In video, tilt your head and watch for the edges to shimmer on quick moves."
        howHi="चेहरे की outline देखें — ख़ासकर जहाँ बाल माथे से मिलते हैं और कान सिर के किनारे से। Deepfake में अक्सर हल्का 'halo' या धुँधलापन होता है। video में तेज़ movement पर किनारे टिमटिमाते हैं।"
        example="The 'Sachin endorsing a trading app' deepfake (2024) — the hair-forehead line glowed faintly in 1080p."
        exampleHi="'सचिन का trading app endorse' deepfake (2024) — बाल-माथे की लकीर 1080p में हल्की चमक रही थी।"
      />

      <Sign
        n={4}
        en="Shadows and skin tone are wrong for the scene."
        hi="परछाइयाँ और त्वचा का रंग दृश्य के हिसाब से ग़लत हैं।"
        how="If the room is bright but the face is dull, or the light is from the right but the nose shadow falls right too — it's pasted in. Check the neck colour vs the face colour; deepfakes often forget the neck."
        howHi="कमरा चमकीला पर चेहरा मंद, या रोशनी दायें से पर नाक की परछाई भी दायें — यह चिपकाया हुआ है। गर्दन और चेहरे का रंग मिलाएँ; deepfake अक्सर गर्दन भूल जाते हैं।"
        example="The 'Mukesh Ambani giving away money' Facebook ad (2024) — face was studio-lit while the reporter beside him was in daylight."
        exampleHi="'मुकेश अंबानी पैसे बाँटते' वाला Facebook ad (2024) — चेहरा studio light में था, बग़ल का reporter दिन की रोशनी में।"
      />

      <Sign
        n={5}
        en="The voice is too flat, or the breaths are in wrong places."
        hi="आवाज़ बहुत सपाट है, या साँस ग़लत जगह आती है।"
        how="AI voice often misses natural pauses — no breath before long sentences, no 'um' or 'uhh', same energy on every word. Celebrities especially have signature cadences. If it sounds like them reading a script, it probably is."
        howHi="AI आवाज़ अक्सर सहज pause चूक जाती है — लम्बे वाक्य से पहले साँस नहीं, 'उम्म' या 'अहह' नहीं, हर शब्द पर same energy। मशहूर लोगों की अपनी लय होती है। script पढ़ती लगे तो शायद वही है।"
        example="2024 WhatsApp 'kidnapping' scams — a cloned child's voice saying 'papa bachao' but with zero crying rhythm, no tears, no pauses."
        exampleHi="2024 के WhatsApp 'kidnapping' scams — बच्चे की cloned आवाज़ 'पापा बचाओ' कहती पर रोने की लय नहीं, आँसू नहीं, pause नहीं।"
      />

      <H2 en="30-second verification checklist" hi="30 सेकंड की जाँच सूची" />
      <P
        en="Before you forward, pay, or react — do this:"
        hi="Forward, payment या react करने से पहले — यह करें:"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Pause.</strong> Ask: &quot;am I feeling shock, fear, greed, or urgency?&quot; If yes, suspect fake.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            रुकें। पूछें: &quot;क्या मुझे shock, डर, लालच या जल्दी महसूस हो रही है?&quot; हाँ तो नकली मानें।
          </div>
        </li>
        <li>
          <strong>Call back on a known number.</strong> If &quot;your son&quot;
          calls from a new number asking for money, hang up and call his real
          number. If &quot;your bank&quot; sends a video, call the number on
          the back of your card.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            जाने हुए नंबर पर वापस call करें। नए नंबर से &quot;बेटा&quot; पैसे
            माँगे तो काटें और उसके असली नंबर पर call करें। &quot;बैंक&quot; का
            video आए तो card के पीछे वाले नंबर पर call करें।
          </div>
        </li>
        <li>
          <strong>Reverse-image-search a screenshot.</strong> On any Android:
          Google Lens → Search this screen. If the clip is real, you&apos;ll
          find the original source.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            Screenshot का reverse-image-search करें। Android पर: Google Lens → Search this screen। असली है तो मूल स्रोत मिल जाएगा।
          </div>
        </li>
        <li>
          <strong>Check the source channel.</strong> Real announcements from
          PM / Ministers / RBI / SEBI appear on their verified handles and on
          pib.gov.in — never only on a forwarded WhatsApp clip.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            स्रोत देखें। PM / मंत्री / RBI / SEBI की असली घोषणा उनके verified handle और pib.gov.in पर आती है — सिर्फ़ WhatsApp forward पर नहीं।
          </div>
        </li>
      </ol>

      <H2 en="If you have been targeted" hi="अगर आप पर हुआ है" />
      <P
        en="India has specific legal protection against deepfakes under the IT Act, IT Rules 2021, and (for intimate images) BNS Section 294 & 295. Here's what to do, in order:"
        hi="भारत में deepfake के ख़िलाफ़ IT Act, IT Rules 2021, और (अंतरंग तस्वीरों के लिए) BNS Section 294 और 295 के तहत क़ानूनी सुरक्षा है। क्रम से करें:"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Screenshot and save</strong> the deepfake, the URL, the
          account name, the date and time. Do not delete anything.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            Deepfake का screenshot, URL, account नाम, तारीख़-समय save करें। कुछ भी delete न करें।
          </div>
        </li>
        <li>
          <strong>Report on the platform first</strong> — use the &quot;Report
          deepfake&quot; or &quot;misinformation&quot; option. By IT Rules
          2021, platforms must remove it within 24-36 hours.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            पहले platform पर report करें — &quot;Report deepfake&quot; या
            &quot;misinformation&quot; चुनें। IT Rules 2021 के तहत platform को 24-36 घंटे में हटाना ज़रूरी है।
          </div>
        </li>
        <li>
          <strong>File at{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>
            cybercrime.gov.in
          </a>{" "}
          or call 1930.</strong> Mention &quot;deepfake&quot; in the complaint.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            cybercrime.gov.in पर शिकायत दर्ज करें या 1930 पर call करें। शिकायत में &quot;deepfake&quot; शब्द ज़रूर लिखें।
          </div>
        </li>
        <li>
          <strong>If intimate or sexual content:</strong>{" "}
          <a href="https://stopncii.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>
            stopncii.org
          </a>{" "}
          creates a hash to block it across Facebook, Instagram, TikTok, Reddit, Bumble worldwide.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            अंतरंग या यौन content हो तो stopncii.org एक hash बनाता है जो Facebook, Instagram, TikTok, Reddit, Bumble पर दुनिया भर में उसे block करता है।
          </div>
        </li>
        <li>
          <strong>File an FIR</strong> at your local cyber police station if
          money was lost or reputation damaged.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            पैसा गया हो या इज़्ज़त को नुक़सान हो तो local साइबर पुलिस में FIR दर्ज कराएँ।
          </div>
        </li>
      </ol>

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Show your parents and grandparents the 5 signs. They are the main
        targets of voice-cloning kidnap scams and &quot;Modiji scheme&quot;
        investment deepfakes. One honest 10-minute conversation can save
        lakhs.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          माता-पिता और दादा-दादी को 5 पहचान दिखाएँ। voice-cloning kidnap
          scams और &quot;मोदीजी योजना&quot; investment deepfake का सबसे बड़ा
          निशाना वही हैं। 10 मिनट की एक ईमानदार बात लाखों बचा सकती है।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="You get a 15-second video on WhatsApp — it's the CEO of your company saying 'urgent, please wire ₹5 lakh to this account today, I'll explain tomorrow'. The voice sounds exactly like him. What do you do?"
        hi="WhatsApp पर 15 सेकंड का video — आपकी company के CEO कह रहे हैं 'ज़रूरी, आज ₹5 लाख इस खाते में भेजो, कल समझाऊँगा'। आवाज़ बिल्कुल उन्हीं की लगती है। क्या करेंगे?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> Do not send the money. (1) Panic + urgency =
        suspect deepfake. (2) Call the CEO on his known office number to
        verify — not the number the video came from. (3) Inform your finance
        head and IT security. &quot;CEO fraud&quot; via deepfake voice cost
        Indian companies over ₹140 crore in 2024-25 alone (source: Deloitte
        India Cyber Fraud Report).
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> पैसा मत भेजिए। (1) घबराहट + जल्दी = deepfake
          का शक। (2) CEO के जाने हुए office नंबर पर call कर verify करें — video
          वाले नंबर पर नहीं। (3) finance head और IT security को बताएँ। 2024-25
          में अकेले &quot;CEO fraud&quot; deepfake से भारतीय कंपनियों को ₹140
          करोड़ से अधिक का नुक़सान हुआ।
        </div>
      </div>
    </div>
  );
}
