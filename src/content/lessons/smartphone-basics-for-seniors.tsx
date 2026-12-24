import type { ReactNode } from "react";
import { Lede, H2, P } from "./_components";

/* ---------- senior-friendly building blocks: bigger text, more padding ---------- */

function BigStep({
  n,
  en,
  hi,
  android,
  androidHi,
  iphone,
  iphoneHi,
  why,
  whyHi,
}: {
  n: number;
  en: string;
  hi: string;
  android: string;
  androidHi: string;
  iphone: string;
  iphoneHi: string;
  why: string;
  whyHi: string;
}) {
  return (
    <div
      className="mt-6 rounded-2xl border-2 p-6 md:p-7"
      style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
    >
      <div className="flex items-start gap-4">
        <div
          className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-full text-white font-bold text-xl"
          style={{ background: "var(--teal)" }}
        >
          {n}
        </div>
        <div className="min-w-0">
          <div className="lang-en font-bold text-xl md:text-2xl leading-tight" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="lang-hi text-lg md:text-xl mt-1" style={{ color: "rgba(26,34,56,0.75)" }}>{hi}</div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl p-4" style={{ background: "rgba(13,148,136,0.08)" }}>
          <div className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--teal-700)" }}>
            <span className="lang-en">On Android</span>
            <span className="lang-hi"> Android पर</span>
          </div>
          <div className="lang-en mt-2 text-base md:text-lg font-mono leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>{android}</div>
          <div className="lang-hi mt-1 text-sm md:text-base font-mono" style={{ color: "rgba(26,34,56,0.65)" }}>{androidHi}</div>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(249,112,98,0.08)" }}>
          <div className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
            <span className="lang-en">On iPhone</span>
            <span className="lang-hi"> iPhone पर</span>
          </div>
          <div className="lang-en mt-2 text-base md:text-lg font-mono leading-relaxed" style={{ color: "rgba(26,34,56,0.9)" }}>{iphone}</div>
          <div className="lang-hi mt-1 text-sm md:text-base font-mono" style={{ color: "rgba(26,34,56,0.65)" }}>{iphoneHi}</div>
        </div>
      </div>

      <div className="mt-4 rounded-xl p-4" style={{ background: "rgba(244,201,93,0.14)" }}>
        <div className="text-sm font-bold uppercase tracking-wider" style={{ color: "#8a6a10" }}>
          <span className="lang-en">Why</span>
          <span className="lang-hi"> क्यों</span>
        </div>
        <div className="lang-en mt-1 text-base md:text-lg" style={{ color: "rgba(26,34,56,0.9)" }}>{why}</div>
        <div className="lang-hi mt-1 text-base" style={{ color: "rgba(26,34,56,0.65)" }}>{whyHi}</div>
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
    danger: { bg: "rgba(249,112,98,0.12)", border: "var(--coral)", icon: "⚠️" },
    info: { bg: "rgba(13,148,136,0.1)", border: "var(--teal)", icon: "ℹ️" },
    ok: { bg: "rgba(244,201,93,0.18)", border: "var(--mustard)", icon: "✅" },
  }[tone];
  return (
    <div className="mt-8 rounded-2xl border-l-4 p-6" style={{ background: palette.bg, borderColor: palette.border }}>
      <div className="flex items-start gap-3">
        <div className="text-2xl">{palette.icon}</div>
        <div className="min-w-0">
          <div className="lang-en font-bold text-lg" style={{ color: "var(--ink)" }}>{title}</div>
          <div className="lang-hi text-base font-normal" style={{ color: "rgba(26,34,56,0.7)" }}>{titleHi}</div>
          <div className="mt-2 text-base md:text-lg" style={{ color: "rgba(26,34,56,0.9)" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the lesson ---------- */

export default function SmartphoneBasicsForSeniorsLesson() {
  return (
    <div>
      <Lede
        en="Most smartphones are set up for 25-year-olds. For a 65-year-old, that means tiny text, 200 notifications a day, and a thousand ways to tap the wrong thing. The good news: every smartphone sold in India has free settings that fix this  -  big text, louder calls, one-touch SOS, voice typing in Hindi, and a mode that blocks everything except calls and WhatsApp. Ten setup steps, done once, make the phone work FOR the senior. This lesson is written for the child, grandchild, or neighbour who will sit beside them and do it together."
        hi="ज़्यादातर smartphone 25 साल वालों के लिए बने होते हैं। 65 साल वालों के लिए इसका मतलब है  -  छोटा text, दिन में 200 notifications, और ग़लत जगह दबाने के हज़ार तरीक़े। अच्छी ख़बर: भारत में बिकने वाले हर smartphone में इसे ठीक करने की मुफ़्त setting है  -  बड़ा text, तेज़ call आवाज़, एक-touch SOS, हिन्दी voice typing, और एक mode जो call और WhatsApp को छोड़ बाक़ी सब रोकता है। दस setup क़दम, एक बार में, phone को बुज़ुर्ग के साथ काम करने वाला बनाते हैं। यह पाठ बच्चे, पोते-पोती, या पड़ोसी के लिए है जो उनके पास बैठकर यह साथ में करेगा।"
      />

      <Callout tone="info" title="How to use this lesson" titleHi="इस पाठ का इस्तेमाल कैसे करें">
        Do all 10 steps in one sitting, 30 to 45 minutes. Sit beside the senior; don&apos;t just take the phone and do it yourself. Let them tap. They will remember only what their own finger did.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          सब 10 क़दम एक बार में करें, 30 से 45 मिनट। बुज़ुर्ग के पास बैठें; phone लेकर ख़ुद मत कर लीजिए। उनको tap करने दें। याद उन्हीं क़दमों के रहेंगे जो उनकी अपनी उँगली ने किए।
        </span>
      </Callout>

      <H2 en="The 10 setup steps  -  do in order" hi="10 setup क़दम  -  क्रम से करें" />

      <BigStep
        n={1}
        en="Make text bigger."
        hi="Text बड़ा करें।"
        android="Settings → Display → Font size → move the slider to largest (or second-largest)"
        androidHi="Settings → Display → Font size → slider सबसे बड़े (या दूसरे बड़े) पर"
        iphone="Settings → Display &amp; Brightness → Text Size → drag to largest; also enable Bold Text"
        iphoneHi="Settings → Display &amp; Brightness → Text Size → सबसे बड़े पर; Bold Text भी ON करें"
        why="If they need glasses to read phone text, they will stop using the phone. Big text is the single biggest reason seniors use their phones more."
        whyHi="Text पढ़ने के लिए चश्मे की ज़रूरत हो तो वे phone इस्तेमाल बंद कर देंगे। बड़ा text बुज़ुर्गों के phone ज़्यादा इस्तेमाल करने की सबसे बड़ी वजह है।"
      />

      <BigStep
        n={2}
        en="Make the display easier to see."
        hi="Display देखने में आसान बनाएँ।"
        android="Settings → Display → Brightness (auto ON) + enable 'High contrast text' and 'Dark theme' if reading in low light"
        androidHi="Settings → Display → Brightness (auto ON) + 'High contrast text' चालू, कम रोशनी में पढ़ने के लिए 'Dark theme' चालू"
        iphone="Settings → Accessibility → Display &amp; Text Size → Increase Contrast ON, Reduce Motion ON"
        iphoneHi="Settings → Accessibility → Display &amp; Text Size → Increase Contrast ON, Reduce Motion ON"
        why="Thin grey text on white is unreadable at 65+. High contrast makes buttons and warnings jump out. Reduce Motion stops the spinning animations that cause dizziness."
        whyHi="सफ़ेद पर पतला भूरा text 65+ में पढ़ना मुश्किल है। High contrast से button और चेतावनियाँ उभरकर दिखती हैं। Reduce Motion से घूमने वाली animation रुकती है जो चक्कर लाती है।"
      />

      <BigStep
        n={3}
        en="Make calls louder, both speaker and ringer."
        hi="Call की आवाज़ और ringtone  -  दोनों तेज़ करें।"
        android="Settings → Sounds &amp; vibration → turn Ringtone to max, enable 'Vibration + sound'; during a call, press the volume up key"
        androidHi="Settings → Sounds &amp; vibration → Ringtone अधिकतम, 'Vibration + sound' चालू; call के समय volume up दबाएँ"
        iphone="Settings → Sounds &amp; Haptics → Ringtone slider to max; enable 'Change with Buttons'; in-call: press volume up"
        iphoneHi="Settings → Sounds &amp; Haptics → Ringtone slider अधिकतम; 'Change with Buttons' चालू; call में: volume up दबाएँ"
        why="Many missed calls at senior ages are from a quiet ringtone, not from them ignoring. Vibration adds a second signal they can feel in the pocket."
        whyHi="बुज़ुर्गों में छूटी हुई कई call धीमी ringtone की वजह से होती हैं, अनदेखा करने से नहीं। जेब में vibration एक और संकेत देती है जो महसूस हो।"
      />

      <BigStep
        n={4}
        en="Set up emergency SOS + an emergency contact on the lock screen."
        hi="Emergency SOS और lock screen पर आपात संपर्क सेट करें।"
        android="Settings → Safety &amp; emergency → Emergency SOS → ON (5 presses of power = emergency call + location to trusted contacts). Also fill 'Medical info' and 'Emergency contacts'."
        androidHi="Settings → Safety &amp; emergency → Emergency SOS → ON (power 5 बार = emergency call + location trusted contacts को)। 'Medical info' और 'Emergency contacts' भी भरें।"
        iphone="Settings → Emergency SOS → Call with Side Button ON (5 presses); also set Medical ID: Health app → Medical ID → Edit → add blood group, allergies, emergency contact"
        iphoneHi="Settings → Emergency SOS → Call with Side Button ON (5 बार); Medical ID: Health app → Medical ID → Edit → blood group, allergy, emergency contact"
        why="If a senior falls, has chest pain, or is being coerced by a scammer, 5 presses of the power button summons help and sends location to family. Medical ID is readable even on a locked phone  -  hospital staff see it first."
        whyHi="बुज़ुर्ग गिर जाएँ, छाती में दर्द हो, या scammer दबाव डाल रहा हो  -  power 5 बार दबाने से मदद आती है और परिवार को location जाती है। Medical ID lock phone पर भी दिखती है  -  अस्पताल को पहले दिखाई देती है।"
      />

      <BigStep
        n={5}
        en="Install only 7 apps on the home screen. Hide the rest."
        hi="Home screen पर सिर्फ़ 7 app रखें। बाक़ी छिपाएँ।"
        android="Long-press each extra app → 'Remove from home'. Keep: Phone, WhatsApp, Camera, Clock, Settings, mAadhaar, DigiLocker. Everything else lives in the app drawer."
        androidHi="हर अतिरिक्त app को लम्बा दबाएँ → 'Remove from home'। रखें: Phone, WhatsApp, Camera, Clock, Settings, mAadhaar, DigiLocker। बाक़ी सब app drawer में।"
        iphone="Long-press each extra app → 'Remove from Home Screen' (not Delete) → keeps it searchable but hides it. Keep the same 7."
        iphoneHi="हर अतिरिक्त app लम्बा दबाएँ → 'Remove from Home Screen' (Delete नहीं) → खोजने योग्य रहती है पर छिप जाती है। वही 7 रखें।"
        why="A cluttered home screen scares seniors. Seven is the magic number they can recognise without reading labels. Pre-installed games, shopping apps and 'offers' apps are where most mis-tap scam clicks happen."
        whyHi="भरी हुई home screen बुज़ुर्गों को डराती है। सात वह जादुई संख्या है जिन्हें बिना label पढ़े वे पहचान सकते हैं। पहले से install game, shopping और 'offer' app वहाँ हैं जहाँ ग़लत-tap scam click होते हैं।"
      />

      <BigStep
        n={6}
        en="Block app installs (nothing new without you)."
        hi="App install रोकें (आपके बिना कुछ नया नहीं)।"
        android="Play Store → tap profile → Settings → Family → Parental controls → turn ON, set a 4-digit PIN; also Settings → Apps → Special access → Install unknown apps → turn OFF for every browser and WhatsApp"
        androidHi="Play Store → profile → Settings → Family → Parental controls → ON, 4-अंकीय PIN; Settings → Apps → Special access → Install unknown apps → हर browser और WhatsApp के लिए OFF"
        iphone="Settings → Screen Time → turn on → Content &amp; Privacy Restrictions ON → iTunes &amp; App Store Purchases → 'Installing Apps' = Don't Allow"
        iphoneHi="Settings → Screen Time → ON → Content &amp; Privacy Restrictions ON → iTunes &amp; App Store Purchases → 'Installing Apps' = Don't Allow"
        why="A scammer on the phone tells them 'install this app to fix your bank'. This setting makes that impossible  -  they can still USE every app, but can't install a new one."
        whyHi="Phone पर scammer कहता है 'bank ठीक करने के लिए यह app install करो'। यह setting उसे असम्भव बनाती है  -  हर पुराना app चलेगा, पर कोई नया install नहीं होगा।"
      />

      <BigStep
        n={7}
        en="Set up fingerprint or face unlock + a long simple PIN."
        hi="Fingerprint या face unlock + लम्बा सरल PIN सेट करें।"
        android="Settings → Security → Screen lock → PIN (use 6 digits, NOT date of birth or 1234); then Fingerprint → add their index finger"
        androidHi="Settings → Security → Screen lock → PIN (6 अंक, जन्मतिथि या 1234 नहीं); फिर Fingerprint → index finger जोड़ें"
        iphone="Settings → Face ID &amp; Passcode → set 6-digit passcode → Set up Face ID (or Touch ID on older iPhones)"
        iphoneHi="Settings → Face ID &amp; Passcode → 6-अंकीय passcode → Face ID set करें (या पुराने iPhone पर Touch ID)"
        why="Fingerprint/face is faster than typing a PIN. PIN is the backup when fingers are wet or cold. The PIN must NOT be guessable  -  birthdays are the first thing a scammer or family member tries."
        whyHi="Fingerprint/face PIN से तेज़ है। उँगलियाँ गीली या ठंडी हों तो PIN backup है। PIN ऐसा न हो जो guess हो  -  जन्मदिन scammer या परिवार का कोई पहले आज़माता है।"
      />

      <BigStep
        n={8}
        en="Turn on voice typing in Hindi (or any Indian language)."
        hi="हिन्दी (या किसी भारतीय भाषा) में voice typing चालू करें।"
        android="In any text box, long-press the mic icon on the keyboard → Settings → Languages → add Hindi + Hinglish; then tap mic and speak"
        androidHi="किसी text box में keyboard पर mic icon लम्बा दबाएँ → Settings → Languages → Hindi + Hinglish जोड़ें; फिर mic दबाकर बोलें"
        iphone="Settings → General → Keyboard → Keyboards → Add Hindi (Devanagari) + Enable Dictation → tap mic on keyboard and speak"
        iphoneHi="Settings → General → Keyboard → Keyboards → Hindi (Devanagari) जोड़ें + Dictation चालू करें → keyboard पर mic दबाकर बोलें"
        why="Typing in Hindi on a small keyboard is slow and frustrating. Voice typing lets them WhatsApp family in their own language, write long messages, search in Hindi. This single feature changes who they are willing to message."
        whyHi="छोटे keyboard पर हिन्दी typing धीमी और परेशान करने वाली है। Voice typing से वे अपनी भाषा में परिवार को WhatsApp करें, लम्बे संदेश लिखें, हिन्दी में खोजें। यह एक सुविधा बदल देती है कि वे किसे message भेजने को तैयार हैं।"
      />

      <BigStep
        n={9}
        en="Turn on Do Not Disturb at night (10pm - 7am)."
        hi="रात में Do Not Disturb चालू करें (रात 10 - सुबह 7)।"
        android="Settings → Sounds → Do Not Disturb → Schedule → Weekdays+Weekends 10pm to 7am; Exception: calls from Starred contacts (mark family as starred)"
        androidHi="Settings → Sounds → Do Not Disturb → Schedule → 10pm से 7am; अपवाद: Starred contacts की call (परिवार को star करें)"
        iphone="Settings → Focus → Do Not Disturb → Schedule → 10pm-7am; Allowed People: family only (starred)"
        iphoneHi="Settings → Focus → Do Not Disturb → Schedule → 10pm-7am; Allowed People: सिर्फ़ परिवार (starred)"
        why="Scammers call at night when the senior is drowsy and more likely to agree to anything. 'Starred only' means genuine family emergencies still get through  -  spam calls don't."
        whyHi="Scammer रात में call करते हैं जब बुज़ुर्ग नींद में होते हैं और किसी बात पर हामी भरने की सम्भावना ज़्यादा होती है। 'Starred only' से असली पारिवारिक आपातकाल तब भी पहुँचते हैं  -  spam call नहीं।"
      />

      <BigStep
        n={10}
        en="Google Lens / iPhone Camera  -  read any small print."
        hi="Google Lens / iPhone Camera  -  किसी भी छोटे print को पढ़वाएँ।"
        android="Open the Google app → tap the camera icon in the search bar (Google Lens) → point at a medicine label, electricity bill, or newspaper → it reads aloud and can translate to Hindi"
        androidHi="Google app खोलें → search bar में camera icon (Google Lens) → दवा label, बिजली बिल, अख़बार पर point करें → पढ़कर सुनाएगा और हिन्दी में translate भी करेगा"
        iphone="Open Camera → point at text → yellow 'text' icon appears → tap → select all → 'Speak' (or 'Translate' for English → Hindi)"
        iphoneHi="Camera खोलें → text पर point करें → पीला 'text' icon → दबाएँ → select all → 'Speak' (या English → हिन्दी के लिए 'Translate')"
        why="Medicine instructions, policy fine print, government forms, warning labels  -  all become readable without glasses. Game-changing for daily independence."
        whyHi="दवा के निर्देश, policy के छोटे अक्षर, सरकारी form, चेतावनी label  -  सब बिना चश्मे के पढ़ने योग्य हो जाते हैं। रोज़मर्रा की आज़ादी के लिए यह बड़ा बदलाव है।"
      />

      <H2 en="Three safety habits  -  teach them, repeat them" hi="तीन सुरक्षा आदतें  -  सिखाएँ, दोहराएँ" />

      <Callout tone="danger" title="1. Any phone call that creates fear, greed or urgency  -  HANG UP, call me." titleHi="1. कोई फ़ोन डर, लालच या जल्दी लाए  -  call काटो, मुझे call करो।">
        Real banks, real police, and real children never pressure on the phone. Save YOUR number on their speed dial as &quot;First Call&quot; and &quot;CYBER HELP&quot; (1930) as the second. Agree the rule: any shocking call → hang up → call &quot;First Call&quot; before doing anything.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          असली बैंक, असली पुलिस, और असली बच्चे फ़ोन पर दबाव नहीं डालते। उनके speed dial पर आपका नंबर &quot;First Call&quot; नाम से save करें और 1930 को &quot;CYBER HELP&quot; नाम से दूसरे पर। नियम तय करें: कोई भी चौंकाने वाली call → काटो → कुछ भी करने से पहले &quot;First Call&quot; पर call करो।
        </span>
      </Callout>

      <Callout tone="danger" title="2. Never read out an OTP, ever  -  to anyone." titleHi="2. कभी किसी को OTP न बोलो।">
        Not to a &quot;bank officer&quot;, not to a &quot;courier agent&quot;, not even to a family member who &quot;just needs it for a minute&quot;. If anyone asks for an OTP on a phone call, it&apos;s a scam, 100% of the time.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          न &quot;बैंक अधिकारी&quot; को, न &quot;courier agent&quot; को, &quot;एक मिनट चाहिए&quot; कहने वाले परिवार के सदस्य को भी नहीं। फ़ोन पर कोई OTP माँगे तो वह 100% scam है।
        </span>
      </Callout>

      <Callout tone="danger" title="3. If anyone tells you to install an app to 'fix' something  -  stop." titleHi="3. कोई 'ठीक करने' के लिए app install करने को कहे  -  रुकें।">
        AnyDesk, TeamViewer, QuickSupport  -  these let the scammer see your screen and steal your OTPs. No real bank or company in India will ever ask you to install one. If they insist, hang up and call &quot;First Call&quot;.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          AnyDesk, TeamViewer, QuickSupport  -  ये scammer को आपकी screen दिखाते हैं और OTP चुराते हैं। भारत का कोई असली बैंक या कंपनी इन्हें install करने को नहीं कहती। ज़िद करें तो call काटें और &quot;First Call&quot; पर call करें।
        </span>
      </Callout>

      <H2 en="Weekly 10-minute check  -  your job, every Sunday" hi="हर हफ़्ते 10-मिनट की जाँच  -  आपकी ज़िम्मेदारी, हर रविवार" />
      <P
        en="Once a week, sit beside them for 10 minutes and run through this short checklist. They notice problems but often don't mention them. Prevention is a thousand times cheaper than recovery."
        hi="हर हफ़्ते 10 मिनट उनके पास बैठें और यह छोटी checklist करें। उन्हें समस्याएँ दिखती हैं पर अक्सर नहीं बताते। रोकथाम वसूली से हज़ार गुना सस्ती है।"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base md:text-lg" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Any new WhatsApp group</strong> you don&apos;t recognise? Leave it.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            कोई नया WhatsApp group जो आप न पहचानें? उसे छोड़ दें।
          </div>
        </li>
        <li>
          <strong>Any new app on the phone?</strong> If yes, who installed it and why? Uninstall anything unknown.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            कोई नया app phone पर? किसने install किया और क्यों? अनजान app uninstall करें।
          </div>
        </li>
        <li>
          <strong>Any suspicious SMS or missed call</strong> from unknown numbers? Show them how to Report → Block.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            अनजान नंबरों से शक वाले SMS या missed call? Report → Block करना सिखाएँ।
          </div>
        </li>
        <li>
          <strong>Any payment or transaction</strong> they don&apos;t remember making? Open their bank app together, scroll last 7 days.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            कोई payment या transaction जो याद न हो? साथ में bank app खोलकर पिछले 7 दिन देखें।
          </div>
        </li>
      </ol>

      <Callout tone="ok" title="The one thing to remember" titleHi="एक बात जो याद रखें">
        This is not a lesson you &quot;deliver&quot; once. It&apos;s a relationship you maintain. One Sunday every week for 10 minutes is worth more than any paid security app. The phone belongs to them; your job is to make sure it serves them.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          यह पाठ एक बार &quot;दिया जाने वाला&quot; नहीं है। यह रिश्ता है जो बनाए रखा जाता है। हर रविवार के 10 मिनट किसी भी paid security app से क़ीमती हैं। Phone उनका है; आपका काम यह सुनिश्चित करना है कि वह उनकी सेवा करे।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="Your 72-year-old uncle calls you and says: 'A bank officer just phoned and said my pension will stop unless I install an app he recommended and read him the OTP that arrived. He sounded very official.' He has not installed the app yet but has written down the 6-digit OTP on paper. What do you tell him in the next 60 seconds?"
        hi="आपके 72 साल के चाचा call करते हैं: 'अभी एक bank officer ने call किया और कहा कि मेरी pension रुक जाएगी अगर मैं उनका बताया app install न करूँ और आए हुए OTP उन्हें न पढ़ूँ। आवाज़ बहुत अधिकारी जैसी थी।' उन्होंने app install तो नहीं किया पर 6-अंकीय OTP काग़ज़ पर लिख लिया है। अगले 60 सेकंड में आप क्या कहेंगे?"
      />
      <div className="mt-3 rounded-xl p-4 text-base md:text-lg" style={{ background: "rgba(13,148,136,0.1)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> (1) &quot;Chachaji, stop. Do NOT install any app. Do NOT read the OTP to anyone.&quot; (2) &quot;Tear up the paper with the OTP right now.&quot; (3) &quot;No bank in India stops pension because you didn&apos;t install an app. This is 100% a scam.&quot; (4) &quot;Hang up on him immediately and block that number. If your pension really has an issue, SBI (or whichever bank) will send a letter, not a phone call.&quot; (5) &quot;Call me back in 5 minutes so we can block the number together, and we&apos;ll call 1930 to report him.&quot; Stay on the line until he confirms the call is ended and the paper is torn up.
        <div className="mt-2" style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> (1) &quot;चाचाजी, रुकिए। कोई app install मत कीजिए। OTP किसी को मत बताइए।&quot; (2) &quot;OTP वाला काग़ज़ अभी फाड़ दीजिए।&quot; (3) &quot;भारत में कोई बैंक app install न करने पर pension नहीं रोकता। यह 100% scam है।&quot; (4) &quot;उनकी call अभी काटिए और वह नंबर block कीजिए। pension में सच में कोई समस्या होगी तो SBI (या जो भी बैंक) पत्र भेजेगा, call नहीं।&quot; (5) &quot;5 मिनट में मुझे वापस call कीजिए  -  हम साथ में नंबर block करेंगे और 1930 पर उनकी शिकायत करेंगे।&quot; तब तक line पर रहें जब तक वे पक्का कर दें कि call कट गई है और काग़ज़ फट गया है।
        </div>
      </div>
    </div>
  );
}
