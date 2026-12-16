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

function Card({
  icon,
  title,
  titleHi,
  body,
  bodyHi,
  example,
  exampleHi,
}: {
  icon: string;
  title: string;
  titleHi: string;
  body: string;
  bodyHi: string;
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
          className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full text-2xl"
          style={{ background: "rgba(13,148,136,0.1)" }}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <div className="font-bold text-lg" style={{ color: "var(--ink)" }}>
            {title}
          </div>
          <div className="text-base" style={{ color: "rgba(26,34,56,0.7)" }}>
            {titleHi}
          </div>
        </div>
      </div>
      <div className="mt-3 text-sm md:text-base" style={{ color: "rgba(26,34,56,0.85)" }}>
        {body}
      </div>
      <div className="mt-1 text-sm md:text-base" style={{ color: "rgba(26,34,56,0.6)" }}>
        {bodyHi}
      </div>
      <div
        className="mt-4 rounded-xl p-3 text-sm"
        style={{ background: "rgba(244,201,93,0.14)" }}
      >
        <div
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "#8a6a10" }}
        >
          Where you&apos;ve seen it · कहाँ देखा है
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>
          {example}
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>
          {exampleHi}
        </div>
      </div>
    </div>
  );
}

function MythFact({
  myth,
  mythHi,
  fact,
  factHi,
}: {
  myth: string;
  mythHi: string;
  fact: string;
  factHi: string;
}) {
  return (
    <div
      className="mt-4 grid gap-3 md:grid-cols-2 rounded-2xl border-2 p-4 md:p-5"
      style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
    >
      <div
        className="rounded-xl p-3 text-sm"
        style={{ background: "rgba(249,112,98,0.08)" }}
      >
        <div
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--coral)" }}
        >
          Myth · मिथक
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>
          {myth}
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>
          {mythHi}
        </div>
      </div>
      <div
        className="rounded-xl p-3 text-sm"
        style={{ background: "rgba(13,148,136,0.08)" }}
      >
        <div
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--teal-700)" }}
        >
          Fact · सच्चाई
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>
          {fact}
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>
          {factHi}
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

export default function WhatIsAiLesson() {
  return (
    <div>
      <Lede
        en="You already use AI every day — in Google Maps, on YouTube, inside Paytm's fraud alerts, in WhatsApp's auto-translate. You don't need a computer science degree to understand it. This 5-minute lesson explains what AI really is, what it can and can't do, and the three biggest myths that get people into trouble."
        hi="आप रोज़ AI का इस्तेमाल पहले से करते हैं — Google Maps में, YouTube पर, Paytm के fraud alerts में, WhatsApp के auto-translate में। इसे समझने के लिए कोई डिग्री नहीं चाहिए। यह 5 मिनट का पाठ बताता है AI असल में क्या है, क्या कर सकता है, क्या नहीं, और तीन सबसे बड़े मिथक जो लोगों को मुश्किल में डालते हैं।"
      />

      <Callout
        tone="info"
        title="The one-sentence definition"
        titleHi="एक वाक्य में परिभाषा"
      >
        <strong>
          AI is a computer program that finds patterns in huge amounts of
          examples, and then uses those patterns to guess the answer to a new
          question.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          <strong>
            AI एक computer program है जो बहुत सारे उदाहरणों में pattern ढूँढता
            है, और उसी pattern से नए सवाल का जवाब अंदाज़ा लगाता है।
          </strong>
        </span>
        <br />
        <br />
        That&apos;s it. Not magic. Not a thinking robot. Just pattern-matching
        at very large scale.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          बस इतना। जादू नहीं। सोचने वाला robot नहीं। बस बहुत बड़े पैमाने पर
          pattern मिलाना।
        </span>
      </Callout>

      <H2
        en="The 3 kinds of AI already in your phone"
        hi="आपके फ़ोन में पहले से मौजूद 3 तरह की AI"
      />

      <Card
        icon="🎯"
        title="1. Recommendation AI"
        titleHi="सुझाव देने वाली AI"
        body="Watches what you tap, like, or watch — then shows you more of the same. It doesn't 'know' you; it just notices what people like you clicked next."
        bodyHi="देखती है आप क्या tap करते हैं, like करते हैं, क्या देखते हैं — फिर वैसा ही और दिखाती है। यह आपको 'जानती' नहीं; बस देखती है कि आप जैसे लोगों ने अगला क्या click किया।"
        example="YouTube's 'Up next', Instagram Reels, Amazon's 'customers also bought', Hotstar's cricket highlights."
        exampleHi="YouTube का 'Up next', Instagram Reels, Amazon का 'customers also bought', Hotstar की cricket highlights।"
      />

      <Card
        icon="👁️"
        title="2. Recognition AI"
        titleHi="पहचानने वाली AI"
        body="Looks at a picture, video, voice, or text and identifies what's in it. Trained on millions of labelled examples like 'this is a dog', 'this is a traffic jam', 'this is Hindi'."
        bodyHi="एक तस्वीर, video, आवाज़ या text देखकर बताती है उसमें क्या है। लाखों labelled उदाहरणों पर trained — जैसे 'यह कुत्ता है', 'यह traffic jam है', 'यह हिन्दी है'।"
        example="Google Maps red-line traffic, Google Photos face grouping, UPI app fraud alerts, Aadhaar face match, WhatsApp language detection."
        exampleHi="Google Maps की लाल traffic line, Google Photos में चेहरा पहचानना, UPI app के fraud alerts, Aadhaar का face match, WhatsApp का भाषा पहचानना।"
      />

      <Card
        icon="✍️"
        title="3. Generative AI"
        titleHi="बनाने वाली AI"
        body="Doesn't just recognise — it creates. New text, new images, new voices, new code. Trained on huge amounts of text and pictures from the internet, it predicts the next word (or pixel) that makes sense."
        bodyHi="सिर्फ़ पहचानती नहीं — बनाती है। नया text, नई तस्वीरें, नई आवाज़ें, नया code। internet के बहुत सारे text और तस्वीरों पर trained, यह अगला सही word (या pixel) अंदाज़ा लगाती है।"
        example="ChatGPT, Claude, Gemini, Meta AI in WhatsApp, Microsoft Copilot in Office. If it writes, draws or talks back — it's generative AI."
        exampleHi="ChatGPT, Claude, Gemini, WhatsApp में Meta AI, Office में Microsoft Copilot। जो लिखे, बनाए या जवाब बोले — वो generative AI है।"
      />

      <H2
        en="Myths that get people into trouble"
        hi="मिथक जो लोगों को मुश्किल में डालते हैं"
      />

      <MythFact
        myth="AI knows me personally and understands what I mean."
        mythHi="AI मुझे personally जानती है और मेरा मतलब समझती है।"
        fact="AI predicts what word usually comes next in sentences like yours. It has no memory of you between chats unless you turn 'memory' on. It doesn't understand — it pattern-matches."
        factHi="AI अंदाज़ा लगाती है कि आपके जैसे वाक्यों में अगला word आमतौर पर क्या आता है। नई chat में आपकी कोई याद नहीं होती, जब तक 'memory' on न हो। यह समझती नहीं — pattern मिलाती है।"
      />

      <MythFact
        myth="If AI said it, it must be true."
        mythHi="अगर AI ने कहा है, तो सच ही होगा।"
        fact="AI confidently invents facts, dates, laws, judgements, and quotes. This is called 'hallucination'. For anything that matters — medical, legal, financial, news — verify from an official source."
        factHi="AI पूरे आत्मविश्वास से झूठे तथ्य, तारीख़ें, क़ानून, फैसले और quotes बना देती है। इसे 'hallucination' कहते हैं। कोई भी ज़रूरी बात — medical, legal, financial, news — आधिकारिक स्रोत से verify करें।"
      />

      <MythFact
        myth="AI will take all our jobs tomorrow."
        mythHi="AI कल ही सारी नौकरियाँ ले लेगी।"
        fact="AI is a tool, not a replacement — the same way Excel didn't end accountants, and calculators didn't end teachers. The person who learns to use AI well will out-perform the person who refuses to touch it."
        factHi="AI एक tool है, replacement नहीं — जैसे Excel ने accountants को नहीं हटाया, calculator ने teachers को नहीं। जो AI अच्छे से इस्तेमाल करना सीखेगा, वह इसे न छूने वाले से आगे निकलेगा।"
      />

      <MythFact
        myth="AI is free — there's no cost or risk."
        mythHi="AI मुफ़्त है — कोई लागत या ख़तरा नहीं।"
        fact="Free AI tools pay for themselves with your data. Whatever you type can be used to train the next model. Never paste Aadhaar, bank details, OTPs, passwords, medical reports or private company data into a chatbot."
        factHi="मुफ़्त AI tools आपके data से कमाते हैं। जो आप type करते हैं, वो अगले model को train करने में use हो सकता है। Aadhaar, बैंक details, OTP, password, medical report या company का private data कभी chatbot में paste न करें।"
      />

      <MythFact
        myth="AI is one super-intelligent thing."
        mythHi="AI एक ही बहुत होशियार चीज़ है।"
        fact="There is no single 'AI'. Each tool is trained for a specific job — a chatbot, a photo editor, a fraud detector, a translator. Mixing them up is like calling every medicine 'dawai' — technically true, dangerous in practice."
        factHi="कोई एक 'AI' नहीं होती। हर tool किसी ख़ास काम के लिए trained है — chatbot, photo editor, fraud detector, translator। इन्हें एक समझना हर दवा को 'दवाई' कहने जैसा है — तकनीकी तौर पर सही, practice में ख़तरनाक।"
      />

      <H2 en="What AI cannot do" hi="AI क्या नहीं कर सकती" />
      <P
        en="Useful AI is honest about its limits. Here are the ones you must remember:"
        hi="काम की AI अपनी सीमाओं के बारे में ईमानदार होती है। ये याद रखें:"
      />
      <ul
        className="mt-3 space-y-2 list-disc ml-6 text-base"
        style={{ color: "rgba(26,34,56,0.9)" }}
      >
        <li>
          <strong>It cannot predict the future.</strong> Not lottery numbers,
          not stock prices, not match results.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            भविष्य नहीं बता सकती — न lottery नंबर, न share price, न match का नतीजा।
          </div>
        </li>
        <li>
          <strong>It cannot verify your identity.</strong> Any chatbot asking
          for OTP, PAN, Aadhaar or password is being misused. Stop.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            आपकी पहचान verify नहीं कर सकती। कोई भी chatbot OTP, PAN, Aadhaar या password माँगे — वो ग़लत use हो रहा है। रुक जाइए।
          </div>
        </li>
        <li>
          <strong>It does not know current events</strong> beyond the date it
          was trained. Ask it &quot;when was your data cut off?&quot; — a good
          AI tells you.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            इसकी training की तारीख़ के बाद की घटनाएँ इसे नहीं पता। &quot;when was
            your data cut off?&quot; पूछें — अच्छी AI बता देती है।
          </div>
        </li>
        <li>
          <strong>It cannot replace a doctor, lawyer, CA or teacher.</strong>{" "}
          It can summarise, draft, explain — but the final judgement must come
          from a qualified human.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            यह डॉक्टर, वकील, CA या शिक्षक की जगह नहीं ले सकती। यह summarise,
            draft, समझा सकती है — पर अंतिम फ़ैसला योग्य इंसान का।
          </div>
        </li>
        <li>
          <strong>It cannot see or hear you</strong> unless you deliberately
          upload a photo, video or voice. If your phone or laptop camera is
          covered, no AI is watching.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            यह आपको तब तक नहीं देख या सुन सकती जब तक आप photo, video या आवाज़
            upload न करें। Camera ढका है तो कोई AI आपको देख नहीं रही।
          </div>
        </li>
      </ul>

      <H2 en="Five safety rules for every AI chatbot" hi="हर AI chatbot के लिए पाँच सुरक्षा नियम" />

      <Callout tone="danger" title="Never share these in a chatbot" titleHi="ये chatbot में कभी share न करें">
        Aadhaar number, PAN, bank account number, UPI PIN, OTP, passwords,
        full names of children, medical reports with your name, salary slips,
        your employer&apos;s confidential documents.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          Aadhaar नंबर, PAN, बैंक खाता नंबर, UPI PIN, OTP, password, बच्चों के
          पूरे नाम, अपने नाम वाली medical report, salary slip, employer के गोपनीय documents।
        </span>
      </Callout>

      <ol
        className="mt-3 space-y-2 list-decimal ml-6 text-base"
        style={{ color: "rgba(26,34,56,0.9)" }}
      >
        <li>
          <strong>Treat every AI answer as a first draft</strong>, not the
          final word. Always re-read before sending or sharing.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            हर AI जवाब को पहला draft मानें, आख़िरी बात नहीं। भेजने से पहले
            हमेशा दोबारा पढ़ें।
          </div>
        </li>
        <li>
          <strong>Ask for the source.</strong> Add &quot;cite official
          sources&quot; or &quot;where did you get this?&quot; to any factual
          question.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            स्रोत पूछें। हर factual सवाल में &quot;cite official sources&quot;
            या &quot;यह कहाँ से आया?&quot; जोड़ें।
          </div>
        </li>
        <li>
          <strong>Don&apos;t paste personal or company-confidential data.</strong>{" "}
          If you must, remove names, numbers, and addresses first.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            निजी या company के गोपनीय data paste न करें। ज़रूरी हो तो पहले नाम, नंबर, पते हटाएँ।
          </div>
        </li>
        <li>
          <strong>Check the URL</strong> before you type anything. Only use
          the official site/app — fake &quot;ChatGPT&quot; apps on Play Store
          steal data.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            कुछ भी type करने से पहले URL देखें। सिर्फ़ आधिकारिक site/app इस्तेमाल करें — Play Store पर नकली &quot;ChatGPT&quot; apps data चुराते हैं।
          </div>
        </li>
        <li>
          <strong>If an AI&apos;s answer scares you</strong> (medical,
          financial, legal), pause and call a real professional. AI panic is
          often wrong, but real risks need real experts.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            AI का जवाब डराए (medical, financial, legal) तो रुकें और असली
            पेशेवर को call करें। AI की घबराहट अक्सर ग़लत होती है, पर असली
            जोख़िम के लिए असली विशेषज्ञ चाहिए।
          </div>
        </li>
      </ol>

      <H2 en="Try it yourself — 2 minutes" hi="ख़ुद try करें — 2 मिनट" />
      <P
        en="Open any free AI chatbot — Meta AI in WhatsApp, Google's Gemini, ChatGPT, or Claude. Type this exact message:"
        hi="कोई मुफ़्त AI chatbot खोलें — WhatsApp में Meta AI, Google का Gemini, ChatGPT, या Claude। यह सन्देश type करें:"
      />
      <div
        className="mt-3 rounded-xl p-4 font-mono text-sm"
        style={{
          background: "rgba(26,34,56,0.04)",
          border: "1px dashed rgba(26,34,56,0.2)",
          color: "var(--ink)",
        }}
      >
        Explain Section 80G of the Indian Income Tax Act in 4 simple lines, in
        both English and Hindi. Also tell me when your training data was last
        updated.
      </div>
      <P
        en="Compare the four lines to the official text at incometax.gov.in. Notice two things: (1) how well the AI explained it, and (2) whether it was honest about its training-date limit."
        hi="इन चार lines की तुलना incometax.gov.in के आधिकारिक text से करें। दो बातें देखें: (1) AI ने कितना अच्छा समझाया, और (2) training-date की सीमा के बारे में ईमानदार थी या नहीं।"
      />

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Pick one person — a parent, child, student, colleague — and show them
        the one-sentence definition above. Understanding what AI actually is
        is the first defence against being fooled by it.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          एक इंसान चुनें — माता-पिता, बच्चा, छात्र, सहकर्मी — और उन्हें ऊपर
          वाली एक-वाक्य परिभाषा दिखाएँ। AI असल में क्या है समझ लेना, इससे ठगे
          जाने के ख़िलाफ़ पहला बचाव है।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="A WhatsApp forward says: 'A new government AI will give ₹5,000 to every Indian with Aadhaar — click here.' You click, and a chat opens asking for your Aadhaar number and OTP 'to verify'. Which two rules from this lesson protect you?"
        hi="एक WhatsApp forward: 'एक नई सरकारी AI हर आधार-धारक भारतीय को ₹5,000 देगी — click करें।' Click करने पर chat खुलती है और 'verify' के लिए आधार नंबर और OTP माँगती है। इस पाठ के कौन-से दो नियम आपकी रक्षा करते हैं?"
      />
      <div
        className="mt-3 rounded-xl p-4 text-sm"
        style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}
      >
        <strong>Answer:</strong> (1) <em>AI cannot verify your identity</em> —
        any chatbot asking for OTP or Aadhaar is being misused. (2){" "}
        <em>If AI said it, verify at an official source</em> — no real
        government AI scheme is announced through WhatsApp forwards. Close the
        chat and report the link.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> (1) <em>AI आपकी पहचान verify नहीं कर सकती</em>{" "}
          — OTP या आधार माँगने वाला chatbot ग़लत use हो रहा है। (2){" "}
          <em>AI जो कहे, आधिकारिक स्रोत से verify करें</em> — कोई असली सरकारी
          AI योजना WhatsApp forward से घोषित नहीं होती। Chat बंद करें, link
          report करें।
        </div>
      </div>
    </div>
  );
}
