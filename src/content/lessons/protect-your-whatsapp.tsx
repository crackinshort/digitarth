import type { ReactNode } from "react";
import { Lede, H2, P } from "./_components";

/* ---------- small building blocks (bilingual-friendly) ---------- */

function Setting({
  n,
  en,
  hi,
  path,
  pathHi,
  why,
  whyHi,
}: {
  n: number;
  en: string;
  hi: string;
  path: string;
  pathHi: string;
  why: string;
  whyHi: string;
}) {
  return (
    <div
      className="mt-6 rounded-2xl border-2 p-5 md:p-6"
      style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
    >
      <div className="flex items-start gap-4">
        <div
          className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full text-white font-bold"
          style={{ background: "var(--teal)" }}
        >
          {n}
        </div>
        <div className="min-w-0">
          <div className="lang-en font-bold text-lg" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="lang-hi text-base" style={{ color: "rgba(26,34,56,0.7)" }}>{hi}</div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(13,148,136,0.08)" }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--teal-700)" }}>
            <span className="lang-en">Where to tap</span>
            <span className="lang-hi"> कहाँ जाएँ</span>
          </div>
          <div className="lang-en mt-1 font-mono text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{path}</div>
          <div className="lang-hi mt-1 font-mono text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{pathHi}</div>
        </div>
        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(249,112,98,0.06)" }}>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
            <span className="lang-en">Why it matters</span>
            <span className="lang-hi"> क्यों ज़रूरी</span>
          </div>
          <div className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{why}</div>
          <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{whyHi}</div>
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

export default function ProtectYourWhatsappLesson() {
  return (
    <div>
      <Lede
        en="WhatsApp carries your bank OTPs, your family photos, your work group, and your UPI. It's also where most scams reach you  -  account takeovers, kidnapping voice-calls, 'Modiji scheme' forwards, investment Telegram bait. Nine settings  -  all free, all under five minutes each  -  close the holes that scammers use. Do them with your parents, your spouse and your senior neighbour. This is the single highest-leverage lesson on this site."
        hi="WhatsApp में आपके bank OTP, पारिवारिक photos, काम का group और UPI  -  सब है। ज़्यादातर scam भी यहीं पहुँचते हैं  -  account hijack, kidnapping वाले voice-call, 'मोदीजी योजना' forward, investment Telegram जाल। नौ setting  -  सब मुफ़्त, हर एक पाँच मिनट से कम  -  scammer के इस्तेमाल के छेद बंद करती हैं। माता-पिता, जीवनसाथी और बुज़ुर्ग पड़ोसी के साथ कीजिए। इस site का सबसे असरदार पाठ यही है।"
      />

      <Callout tone="danger" title="The number-one rule" titleHi="सबसे पहला नियम">
        <strong>
          If anyone on WhatsApp  -  a &quot;friend&quot;, a &quot;WhatsApp
          helpline&quot;, a &quot;bank officer&quot;  -  asks you to share a
          6-digit code that just arrived on SMS, STOP. That is the login code
          to your WhatsApp. Share it and your account is gone, and the thief
          will message every one of your contacts asking for money.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          <strong>
            WhatsApp पर कोई भी  -  &quot;दोस्त&quot;, &quot;WhatsApp
            helpline&quot;, &quot;bank अधिकारी&quot;  -  SMS पर अभी-अभी आए 6-अंकीय
            code को माँगे, तो रुकें। यह आपके WhatsApp का login code है। share
            करते ही account चला जाएगा, और चोर आपके हर contact से पैसे माँगेगा।
          </strong>
        </span>
      </Callout>

      <H2 en="The 9 settings  -  do in order" hi="नौ setting  -  क्रम से करें" />

      <Setting
        n={1}
        en="Turn on Two-Step Verification (set a 6-digit PIN)."
        hi="Two-Step Verification चालू करें (6-अंकीय PIN सेट करें)।"
        path="Settings → Account → Two-step verification → Turn on → set 6 digits + an email for recovery"
        pathHi="Settings → Account → Two-step verification → Turn on → 6 अंक + recovery के लिए email"
        why="Even if a scammer steals your SMS login code, they still cannot enter your account without this PIN. This one setting blocks over 90% of WhatsApp takeovers. Choose a PIN that is NOT your bank PIN or date of birth."
        whyHi="SMS का login code चोरी हो भी जाए, इस PIN के बिना scammer आपके account में नहीं घुस सकता। यह एक setting 90% से अधिक WhatsApp hijack रोकती है। PIN ऐसा रखें जो आपका bank PIN या जन्मतिथि न हो।"
      />

      <Setting
        n={2}
        en="Hide your profile photo from strangers."
        hi="अपनी profile photo अजनबियों से छिपाएँ।"
        path="Settings → Privacy → Profile photo → My contacts"
        pathHi="Settings → Privacy → Profile photo → My contacts"
        why="Scammers copy your photo + name to pose as you on WhatsApp and message your family asking for emergency money. 'My contacts' means only people in your phone book can see it. For stricter: pick 'My contacts except…' and exclude work-only groups."
        whyHi="Scammer आपकी photo + नाम चुराकर WhatsApp पर आपका रूप धरते हैं और परिवार से आपात पैसे माँगते हैं। 'My contacts' यानी सिर्फ़ आपकी phone book वाले देख सकते हैं। और सख़्त चाहिए: 'My contacts except…' चुनें और काम-only group बाहर रखें।"
      />

      <Setting
        n={3}
        en="Hide 'Last seen' and 'Online' status."
        hi="'Last seen' और 'Online' status छिपाएँ।"
        path="Settings → Privacy → Last seen and online → Nobody / My contacts"
        pathHi="Settings → Privacy → Last seen and online → Nobody / My contacts"
        why="Telling the world when you are online helps stalkers, nosy employers, and scammers who time their calls when they see you active. 'Nobody' is the most private. Trade-off: you also can't see others'."
        whyHi="आप कब online हैं यह सब को बताना stalker, ताक-झाँक करने वाले नियोक्ता, और उस समय call करने वाले scammer की मदद करता है जब वे देखते हैं आप active हैं। 'Nobody' सबसे निजी है। बदले में: आप भी दूसरों का last seen नहीं देख पाएँगे।"
      />

      <Setting
        n={4}
        en="Block being added to groups by strangers."
        hi="अजनबी आपको group में न जोड़ सकें।"
        path="Settings → Privacy → Groups → My contacts (or My contacts except…)"
        pathHi="Settings → Privacy → Groups → My contacts (या My contacts except…)"
        why="Investment scam groups and 'Telegram task' spam add thousands of strangers to a fake group with a persuasive admin and planted members. This setting means a stranger can only send you an invite link  -  which you can ignore."
        whyHi="Investment scam group और 'Telegram task' spam हज़ारों अजनबियों को नकली group में जोड़ देते हैं जहाँ मीठी बातों वाला admin और लगाए हुए सदस्य होते हैं। इस setting से अजनबी सिर्फ़ invite link भेज सकता है  -  जिसे आप ignore कर सकते हैं।"
      />

      <Setting
        n={5}
        en="Turn on Silence Unknown Callers."
        hi="अनजान call silent करें।"
        path="Settings → Privacy → Calls → Silence unknown callers (toggle ON)"
        pathHi="Settings → Privacy → Calls → Silence unknown callers (ON करें)"
        why="Blocks the ringing of international spam calls (+84, +62, +94, +254) and 'CBI officer' Digital Arrest video calls  -  the call still arrives in the Calls tab, but your phone never rings. Zero disruption to real callers already saved in your contacts."
        whyHi="अंतरराष्ट्रीय spam call (+84, +62, +94, +254) और 'CBI अधिकारी' वाले Digital Arrest video call की घंटी बंद हो जाती है  -  call Calls tab में दिखेगी पर phone नहीं बजेगा। आपके contacts में save असली call पर कोई असर नहीं।"
      />

      <Setting
        n={6}
        en="Audit your linked devices  -  remove old ones."
        hi="Linked devices जाँचें  -  पुराने हटाएँ।"
        path="Settings → Linked devices → tap each unknown device → Log out"
        pathHi="Settings → Linked devices → अनजान device पर tap → Log out"
        why="WhatsApp Web stays logged in for 14 days on any computer you've ever used  -  including hotel lobbies, cyber-cafes and shared office laptops. Someone can read your chats from there. Do this audit once a month. Any device you don't recognise, log out immediately and change your 2-step PIN."
        whyHi="WhatsApp Web हर उस computer पर 14 दिन logged in रहता है जो आपने कभी इस्तेमाल किया  -  hotel lobby, cyber-cafe, साझा office laptop सहित। वहाँ से कोई आपकी chat पढ़ सकता है। महीने में एक बार जाँचें। जो device आप न पहचानें  -  तुरंत log out करें और 2-step PIN बदलें।"
      />

      <Setting
        n={7}
        en="Turn on Disappearing Messages for sensitive chats."
        hi="संवेदनशील chat में Disappearing Messages चालू करें।"
        path="Open the chat → tap contact name → Disappearing messages → 7 days (or 24 hours)"
        pathHi="Chat खोलें → contact नाम पर tap → Disappearing messages → 7 days (या 24 hours)"
        why="If you must share an Aadhaar photo, a bank statement or a one-time password screenshot with family or a CA, set the chat to auto-delete in 24 hours or 7 days. Phone theft or a leaked backup then exposes far less. Does NOT delete from the other person's backup, so still ask them to delete the file."
        whyHi="परिवार या CA के साथ Aadhaar photo, bank statement या OTP screenshot share करना ज़रूरी हो तो chat 24 घंटे या 7 दिन में auto-delete पर रखें। फ़ोन चोरी या backup leak में बहुत कम जानकारी बाहर जाएगी। सामने वाले के backup से नहीं हटता, इसलिए file delete करने को कहें।"
      />

      <Setting
        n={8}
        en="Lock WhatsApp with fingerprint / face / PIN."
        hi="WhatsApp को fingerprint / face / PIN से lock करें।"
        path="Settings → Privacy → App lock → Fingerprint / Face unlock → ON"
        pathHi="Settings → Privacy → App lock → Fingerprint / Face unlock → ON"
        why="Anyone who picks up your phone (spouse, child, repair-shop attendant, a thief) cannot open WhatsApp without your biometric. Especially important for women facing intimate-image scams and anyone with work/legal chats on their personal phone."
        whyHi="आपका phone उठाने वाला कोई भी (जीवनसाथी, बच्चा, मरम्मत वाला, चोर) आपके biometric के बिना WhatsApp नहीं खोल सकता। अंतरंग-image scam का सामना करने वाली महिलाओं और अपने निजी phone पर काम/क़ानूनी chat रखने वालों के लिए ख़ासकर ज़रूरी।"
      />

      <Setting
        n={9}
        en="Turn OFF 'Save to Photos / Camera Roll' auto-download."
        hi="Photos/Camera Roll में auto-download बंद करें।"
        path="Settings → Chats → Media visibility → OFF (and set 'Media auto-download' to Wi-Fi only)"
        pathHi="Settings → Chats → Media visibility → OFF (और 'Media auto-download' को Wi-Fi only पर)"
        why="Stops forwarded 'Good morning' images, scam flyers, and 'prize-money' JPGs from silently filling your gallery and getting backed up to Google Photos  -  where a future AI image-search can surface them. Also saves massive mobile data for families on low plans."
        whyHi="Forward की गई 'Good morning' images, scam flyer और 'इनाम' JPG आपकी gallery को चुपचाप भरने और Google Photos पर backup होने से रुक जाती हैं  -  जहाँ आने वाली AI image-search उन्हें ढूँढ सकती है। कम data plan वाले परिवारों का बहुत mobile data भी बचता है।"
      />

      <H2 en="If your account was just hijacked" hi="अगर आपका account अभी-अभी hijack हुआ है" />
      <P
        en="You know it happened when: your WhatsApp logs you out suddenly, or your family messages asking 'did you send me this money request?'. Act in this order:"
        hi="आपको पता चलता है जब: आपका WhatsApp अचानक log out हो जाए, या परिवार पूछे 'क्या आपने मुझे यह पैसे का request भेजा था?'। इस क्रम में करें:"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Re-install WhatsApp and log back in with your number.</strong> The scammer is immediately kicked out when you verify your SMS code.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            WhatsApp फिर install करें और अपने number से log in करें। SMS code verify करते ही scammer बाहर हो जाता है।
          </div>
        </li>
        <li>
          <strong>If asked for a 2-step PIN you forgot:</strong> use the recovery email you set in Setting 1. If you didn&apos;t set one, wait 7 days  -  WhatsApp will then let you back in without PIN.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            भूली हुई 2-step PIN माँगी जाए तो: Setting 1 में रखा recovery email इस्तेमाल करें। न रखा हो तो 7 दिन रुकें  -  उसके बाद WhatsApp PIN के बिना वापस अंदर आने देगा।
          </div>
        </li>
        <li>
          <strong>Email WhatsApp support:</strong> send a mail to <span style={{ fontFamily: "monospace" }}>support@whatsapp.com</span> with subject &quot;Lost/Stolen: Please deactivate my account&quot; and your phone number in full international format. They deactivate within hours.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            <span style={{ fontFamily: "monospace" }}>support@whatsapp.com</span> पर mail करें  -  subject &quot;Lost/Stolen: Please deactivate my account&quot; और अपना phone नंबर पूरे अंतरराष्ट्रीय format में लिखें। वे कुछ घंटों में deactivate करते हैं।
          </div>
        </li>
        <li>
          <strong>Post on your other accounts</strong> (Instagram story, Facebook, family group on another platform): &quot;My WhatsApp was hacked, do not send any money until I post again from this account.&quot;
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            अपने दूसरे account पर post करें (Instagram story, Facebook, किसी और platform का family group): &quot;मेरा WhatsApp hack हुआ है, जब तक मैं इसी account से दोबारा post न करूँ, कोई पैसा न भेजे।&quot;
          </div>
        </li>
        <li>
          <strong>Call 1930 and file at{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>
            cybercrime.gov.in
          </a>.</strong> If anyone sent money to the hijacker&apos;s UPI ID, they have 24 hours to reverse the transfer.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            1930 पर call करें और cybercrime.gov.in पर शिकायत करें। किसी ने hijacker की UPI ID पर पैसे भेज दिए हों तो 24 घंटे में transfer पलटा जा सकता है।
          </div>
        </li>
        <li>
          <strong>Once back in  -  turn on Two-Step Verification (Setting 1).</strong> This is the setting that prevents the next attack.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            वापस अंदर आने पर  -  Two-Step Verification (Setting 1) चालू करें। यही setting अगले हमले को रोकती है।
          </div>
        </li>
      </ol>

      <H2 en="For parents and seniors  -  the WhatsApp danger set" hi="माता-पिता और वरिष्ठ नागरिकों के लिए  -  WhatsApp का ख़तरा-सेट" />
      <P
        en="Four forwards reach older users almost every week. Teach them to NEVER act on any of these without calling you first:"
        hi="चार तरह के forward बुज़ुर्गों के पास लगभग हर हफ़्ते पहुँचते हैं। उन्हें सिखाएँ: इनमें से किसी पर भी काम करने से पहले आपको ज़रूर call करें:"
      />
      <ul className="mt-3 space-y-2 list-disc ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>&quot;Modiji / government scheme  -  click to claim ₹50,000&quot;</strong>  -  every single one is a scam. Real schemes announce on pib.gov.in and the actual department&apos;s site, never on a WhatsApp forward.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            &quot;मोदीजी / सरकारी योजना  -  ₹50,000 क्लिक करके लें&quot;  -  हर एक scam है। असली योजना pib.gov.in और सम्बंधित विभाग की site पर आती है, WhatsApp forward पर कभी नहीं।
          </div>
        </li>
        <li>
          <strong>Investment tips in a Telegram / WhatsApp group</strong> with a &quot;foreign expert&quot; and a female profile photo  -  the &quot;expert&quot; is a script run from a call-center in Cambodia or Myanmar. SEBI does not permit tip-groups like this.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            &quot;विदेशी expert&quot; और महिला profile photo वाले Telegram/WhatsApp investment group  -  &quot;expert&quot; Cambodia या Myanmar के call-center से चलने वाला script है। SEBI ऐसे tip-group की अनुमति नहीं देती।
          </div>
        </li>
        <li>
          <strong>&quot;Your child is in trouble, send money now&quot;</strong> voice call (sometimes cloned with AI)  -  hang up, call the child&apos;s real number, verify.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            &quot;आपका बच्चा मुसीबत में है, पैसा भेजो&quot; वाली voice call (कभी AI से cloned)  -  call काटें, बच्चे के असली नंबर पर call कर verify करें।
          </div>
        </li>
        <li>
          <strong>&quot;KYC expiring, bank account will be blocked&quot;</strong>  -  real banks do KYC at a branch, in a video-KYC with their own app, or inside the netbanking portal. Never on a WhatsApp link.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            &quot;KYC expire हो रही, bank खाता block होगा&quot;  -  असली बैंक KYC शाखा में, अपने app से video-KYC में, या netbanking portal में करते हैं। WhatsApp link पर कभी नहीं।
          </div>
        </li>
      </ul>

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Sit down with a parent, grandparent or less-tech-savvy neighbour this weekend. Do all 9 settings on their phone with them, in 20 minutes. Set the 2-step PIN with a recovery email THEY can access (not yours  -  so they can recover it on their own later). One Saturday, one person safer for life.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          इस weekend माता-पिता, दादा-दादी या कम tech-savvy पड़ोसी के साथ बैठें। 20 मिनट में उनके phone पर सब 9 setting साथ करें। 2-step PIN के साथ recovery email वही रखें जो उनकी अपनी हो (आपकी नहीं  -  ताकि वे ख़ुद भविष्य में वापस पा सकें)। एक शनिवार, एक व्यक्ति ज़िन्दगी भर के लिए सुरक्षित।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="Your cousin WhatsApps you from an unknown number: 'Bhai, I lost my phone, this is my new number. Please send that SMS code that just arrived on your phone  -  WhatsApp is verifying my new number through yours.' The 6-digit code did just arrive. What do you do?"
        hi="आपके cousin अनजान number से WhatsApp करते हैं: 'भाई, मेरा phone खो गया, यह नया number है। अभी-अभी आपके phone पर आया SMS code भेज दो  -  WhatsApp मेरे नए number को आपके ज़रिए verify कर रहा है।' 6-अंकीय code सच में अभी आया है। आप क्या करेंगे?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> Do NOT share the code. That 6-digit code is for YOUR WhatsApp login  -  it never verifies someone else&apos;s number. Call your cousin on his known old number (or his family) and confirm whether he actually lost his phone. If the unknown number keeps pushing, block it and report it inside WhatsApp (chat menu → Report). This is the #1 WhatsApp takeover scam in India  -  once the scammer has your code, your account is theirs within seconds, and they&apos;ll message every contact with the exact same &quot;lost my phone&quot; story.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> code मत भेजें। वह 6-अंकीय code आपके WhatsApp login के लिए है  -  किसी और के number को verify करने के लिए कभी नहीं होता। अपने cousin को उनके पुराने जाने हुए number (या उनके परिवार) पर call कर पुष्टि करें कि phone सच में खोया है या नहीं। अनजान number दबाव डालता रहे तो block करें और WhatsApp के भीतर report करें (chat menu → Report)। भारत में #1 WhatsApp hijack scam यही है  -  scammer को code मिलते ही कुछ सेकंड में account उसका हो जाता है, और वह आपके हर contact को वही &quot;phone खो गया&quot; कहानी भेजता है।
        </div>
      </div>
    </div>
  );
}
