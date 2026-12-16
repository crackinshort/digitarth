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

function Prompt({
  title,
  titleHi,
  roleEn,
  roleHi,
  prompt,
  tip,
  tipHi,
}: {
  title: string;
  titleHi: string;
  roleEn: string;
  roleHi: string;
  prompt: string;
  tip: string;
  tipHi: string;
}) {
  return (
    <div className="mt-6 rounded-2xl border-2 p-5 md:p-6" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="font-bold text-lg" style={{ color: "var(--ink)" }}>{title}</div>
      <div className="text-base" style={{ color: "rgba(26,34,56,0.7)" }}>{titleHi}</div>
      <div className="mt-3 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{roleEn}</div>
      <div className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{roleHi}</div>
      <div
        className="mt-4 rounded-xl p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap"
        style={{
          background: "rgba(26,34,56,0.04)",
          border: "1px dashed rgba(26,34,56,0.2)",
          color: "var(--ink)",
        }}
      >
        {prompt}
      </div>
      <div className="mt-3 rounded-xl p-3 text-sm" style={{ background: "rgba(244,201,93,0.14)" }}>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#8a6a10" }}>
          Why it works · यह क्यों काम करता है
        </div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.85)" }}>{tip}</div>
        <div className="mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{tipHi}</div>
      </div>
    </div>
  );
}

function Part({
  letter,
  name,
  nameHi,
  what,
  whatHi,
  example,
}: {
  letter: string;
  name: string;
  nameHi: string;
  what: string;
  whatHi: string;
  example: string;
}) {
  return (
    <div className="mt-4 rounded-xl border p-4" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="flex items-center gap-3">
        <div
          className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold text-sm"
          style={{ background: "var(--teal)" }}
        >
          {letter}
        </div>
        <div className="font-semibold" style={{ color: "var(--ink)" }}>
          {name} <span className="font-normal text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>· {nameHi}</span>
        </div>
      </div>
      <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{what}</div>
      <div className="text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{whatHi}</div>
      <div className="mt-2 text-xs italic" style={{ color: "rgba(26,34,56,0.55)" }}>
        e.g. {example}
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

export default function FirstChatGptPromptLesson() {
  return (
    <div>
      <Lede
        en="A 'prompt' is just the message you type to a chatbot. The quality of your prompt almost completely decides the quality of the answer. In 10 minutes, this lesson gives you the simple 4-part formula every expert uses, three ready-to-copy prompts for real Indian daily tasks, and the one trick that gets dramatically better answers from any free AI — ChatGPT, Claude, Gemini, Meta AI in WhatsApp, or Copilot."
        hi="'Prompt' वो सन्देश है जो आप chatbot को type करते हैं। आपके prompt की quality लगभग पूरी तरह जवाब की quality तय करती है। 10 मिनट में यह पाठ आपको देगा: हर expert का सरल 4-भाग formula, तीन असली रोज़मर्रा के भारतीय कामों के लिए copy-ready prompt, और एक trick जो किसी भी मुफ़्त AI — ChatGPT, Claude, Gemini, WhatsApp में Meta AI या Copilot — से बहुत बेहतर जवाब देती है।"
      />

      <Callout tone="info" title="The core idea" titleHi="मूल बात">
        <strong>
          Treat the chatbot like a very fast but very literal assistant who
          just joined today. The more you spell out — who it is, what it
          should do, what context, what format — the better it works.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          Chatbot को ऐसा सहायक मानिए जो आज ही आया — बहुत तेज़ पर बहुत literal। जितना साफ़ बताएँगे — कौन है, क्या करना है, किस context में, किस format में — उतना बेहतर काम करेगा।
        </span>
      </Callout>

      <H2 en="The 4-part prompt formula" hi="4-भाग का prompt formula" />
      <P
        en="Every great prompt — even if you write it in 3 lines — has these four parts. Remember as R-T-C-F: Role, Task, Context, Format."
        hi="हर अच्छे prompt में — चाहे 3 lines में हो — ये चार हिस्से होते हैं। R-T-C-F याद रखें: Role (भूमिका), Task (काम), Context (परिप्रेक्ष्य), Format (रूप)।"
      />

      <Part
        letter="R"
        name="Role"
        nameHi="भूमिका"
        what="Who should the AI pretend to be?"
        whatHi="AI किसकी भूमिका निभाए?"
        example="&quot;Act as a chartered accountant who explains taxes to non-experts.&quot;"
      />
      <Part
        letter="T"
        name="Task"
        nameHi="काम"
        what="What exactly do you want it to do?"
        whatHi="वाक़ई क्या करना है?"
        example="&quot;Explain this notice from the IT Department.&quot;"
      />
      <Part
        letter="C"
        name="Context"
        nameHi="परिप्रेक्ष्य"
        what="What background does it need? Who is the reader? What is the situation?"
        whatHi="पृष्ठभूमि क्या है? पाठक कौन? हालात क्या?"
        example="&quot;I am a salaried employee, salary ₹8 LPA, no other income, Section 139(9) notice received.&quot;"
      />
      <Part
        letter="F"
        name="Format"
        nameHi="रूप"
        what="How should the answer look?"
        whatHi="जवाब कैसा दिखे?"
        example="&quot;Reply in 5 bullet points, English and Hindi side-by-side, with next steps.&quot;"
      />

      <H2 en="3 prompts you can copy today" hi="आज copy करने लायक़ 3 prompt" />

      <Prompt
        title="1. Translate any confusing document into plain language"
        titleHi="कोई भी उलझा हुआ document सरल भाषा में समझाएँ"
        roleEn="Use for: bank letters, insurance policies, government notices, rent agreements, EMI schedules, school circulars."
        roleHi="कहाँ use करें: बैंक letter, insurance policy, सरकारी notice, किराया अनुबंध, EMI schedule, स्कूल circular।"
        prompt={`Act as a friendly explainer who writes for people with no financial or legal background.

Task: Explain the document below in simple Hindi and English, side by side.

Context: I am a [father / salaried employee / small business owner / student] in India. I need to understand what the document asks of me, what the deadlines are, what will happen if I ignore it, and whether there is any cost to me.

Format:
1. One-line summary (what this document is).
2. 3 to 5 bullet points covering: what I must do, by when, and penalties.
3. Any red flags or fine print I should ask about.
4. A short, polite reply I can send if a reply is needed.

Here is the document:
[paste the full text of the document here]`}
        tip="The 'Act as' line sets the tone; the 'Context' line stops the AI from using corporate jargon back at you; asking for Hindi+English side by side makes the answer forwardable to family."
        tipHi="'Act as' line tone तय करती है; 'Context' line AI को वापस corporate जार्गन देने से रोकती है; हिन्दी+English साथ-साथ माँगने से जवाब परिवार को forward करने लायक़ बनता है।"
      />

      <Prompt
        title="2. Draft a formal letter, RTI, complaint or application"
        titleHi="औपचारिक पत्र, RTI, शिकायत या आवेदन का draft"
        roleEn="Use for: RTI applications, consumer complaints, leave applications, school admissions, HR letters, bank complaints."
        roleHi="कहाँ use करें: RTI आवेदन, consumer शिकायत, leave application, स्कूल admission, HR letter, बैंक शिकायत।"
        prompt={`Act as a plain-English writing coach who has drafted hundreds of Indian formal letters.

Task: Write a polite but firm [RTI application / consumer complaint / leave application / letter to bank manager] for me.

Context:
- Who I am: [your name, city, role or occupation]
- What happened: [2 to 4 lines, plain facts, dates, amounts]
- What I want: [specific outcome — refund, reply within 30 days, action taken, etc.]
- Tone: polite, respectful, non-emotional. Use formal English.

Format:
- Standard Indian letter format with To, Subject, Date.
- Under 200 words.
- Include every date, reference number and amount I gave you.
- End with my name and a line for signature.

Do NOT invent any fact, date, amount or reference number. If anything is missing, ask me first.`}
        tip="'Do NOT invent' is the critical line — it stops the AI from putting a fake complaint number or made-up date into your letter. This single sentence turns a chatbot into a careful draftsman."
        tipHi="'Do NOT invent' सबसे ज़रूरी line है — यह AI को आपके letter में नकली complaint नंबर या बनाई हुई तारीख़ डालने से रोकती है। यह एक वाक्य chatbot को ध्यानी draftsman बना देता है।"
      />

      <Prompt
        title="3. Plan a trip, budget, or study schedule"
        titleHi="यात्रा, बजट या पढ़ाई का schedule बनाएँ"
        roleEn="Use for: any planning task with a fixed goal and constraints."
        roleHi="कहाँ use करें: कोई भी planning जिसमें लक्ष्य और सीमाएँ हों।"
        prompt={`Act as an experienced planner who has done this many times before.

Task: Make a realistic plan for [a 4-day Goa trip for a family of 4 / a monthly household budget for ₹60,000 income / 90-day JEE Mains revision].

Context:
- My constraints: [budget, dates, people, dietary needs, health, exam date, etc.]
- What I've already decided: [flights booked, hostel fixed, PCM only, etc.]
- What I'm bad at: [overspending on food / sticking to study hours / packing / etc.]

Format:
- A day-by-day (or week-by-week) table with 3 columns: When, What, Approx cost/hours.
- Assumptions you made in brackets, so I can correct them.
- 3 realistic risks and a one-line backup for each.
- 1 line at the end: &quot;what I should double-check with a human expert&quot;.

Give me the plan first. Ask follow-up questions only after the plan is written.`}
        tip="Asking for 'assumptions in brackets' catches the AI's guesses before they become your plan. Asking for 'what to double-check with a human' trains the AI to show its limits — this is how experts actually use AI."
        tipHi="'Assumptions in brackets' माँगना AI के अंदाज़ों को आपकी plan बनने से पहले पकड़ लेता है। 'What to double-check with a human' माँगना AI को अपनी सीमा दिखाना सिखाता है — इसी तरह experts AI का असली use करते हैं।"
      />

      <H2 en="Hindi, Hinglish, Devanagari — all work" hi="हिन्दी, Hinglish, देवनागरी — सब चलते हैं" />
      <P
        en="You do not need English to use AI well. Every major chatbot now understands Hindi in both Devanagari (हिन्दी में टाइप) and Hinglish (Hindi written in Roman letters). Three practical tips:"
        hi="AI का सही इस्तेमाल करने के लिए English ज़रूरी नहीं। हर बड़ा chatbot अब हिन्दी समझता है — देवनागरी (हिन्दी में टाइप) और Hinglish (Roman letters में हिन्दी) दोनों में। तीन व्यावहारिक सुझाव:"
      />
      <ul className="mt-3 space-y-2 list-disc ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Ask in your language. Ask for the answer in your language.</strong> Add
          &quot;jawab sirf Hindi mein dena&quot; or &quot;जवाब हिन्दी और English दोनों में
          दें&quot; at the end.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            अपनी भाषा में पूछें, अपनी भाषा में जवाब माँगें। अंत में &quot;जवाब सिर्फ़ हिन्दी में दें&quot; या &quot;जवाब हिन्दी और English दोनों में दें&quot; लगाएँ।
          </div>
        </li>
        <li>
          <strong>Numbers, dates, amounts — write them as digits</strong>, not words.
          AI handles &quot;₹5,000&quot; and &quot;12 Jan 2026&quot; better than
          &quot;पाँच हज़ार&quot; and &quot;बारह जनवरी&quot;.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            संख्या, तारीख़, रक़म — शब्दों की जगह अंकों में लिखें। &quot;₹5,000&quot; और &quot;12 Jan 2026&quot; को AI &quot;पाँच हज़ार&quot; और &quot;बारह जनवरी&quot; से बेहतर समझती है।
          </div>
        </li>
        <li>
          <strong>If the answer sounds too foreign</strong> (American examples, dollars, US law), add: &quot;explain in the Indian context only — rupees, Indian laws, Indian banks.&quot;
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            जवाब बहुत पराया लगे (अमेरिकी उदाहरण, dollar, US क़ानून) तो जोड़ें: &quot;explain in the Indian context only — rupees, Indian laws, Indian banks।&quot;
          </div>
        </li>
      </ul>

      <H2 en="The one trick that beats 90% of users" hi="एक trick जो 90% users को हरा देती है" />
      <Callout tone="ok" title="Ask the AI to improve your prompt" titleHi="AI से अपना prompt सुधरवाएँ">
        Before sending your real question, type:
        <br />
        <div className="mt-2 rounded-lg p-3 font-mono text-sm" style={{ background: "rgba(26,34,56,0.04)", border: "1px dashed rgba(26,34,56,0.2)", color: "var(--ink)" }}>
          Here is a prompt I want to send you. Before answering, rewrite it so
          it would get a better answer from you. Show me the rewritten prompt
          only. Here is my prompt: &quot;[paste your prompt]&quot;
        </div>
        <br />
        Review the rewritten version, edit it, and send it. This simple step
        makes a bigger quality difference than any paid plan.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          असली सवाल भेजने से पहले यह type करें। rewrite देखें, edit करें, फिर भेजें। कोई भी paid plan इस एक trick जितना फ़र्क नहीं लाता।
        </span>
      </Callout>

      <H2 en="Safety: never type these" hi="सुरक्षा: ये कभी type न करें" />
      <Callout tone="danger" title="Zero-exceptions list" titleHi="शून्य-अपवाद सूची">
        Aadhaar number, PAN, bank account number, credit/debit card number
        and CVV, UPI PIN, OTP, passwords, full address, your minor
        children&apos;s full names, medical reports with your name on them, salary
        slips, and anything marked confidential by your employer. If you need
        the AI to work with such a document, first replace sensitive values
        with XXX or NAME.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          Aadhaar, PAN, बैंक खाता नंबर, credit/debit card और CVV, UPI PIN, OTP, password, पूरा पता, नाबालिग बच्चों के पूरे नाम, अपने नाम वाली medical report, salary slip, और employer के गोपनीय documents। ज़रूरी हो तो पहले संवेदनशील values को XXX या NAME से बदलें।
        </span>
      </Callout>

      <H2 en="Try it yourself — right now" hi="ख़ुद try करें — अभी" />
      <P
        en="Open any free AI chatbot and copy-paste this exactly:"
        hi="कोई मुफ़्त AI chatbot खोलें और यह बिल्कुल ऐसा paste करें:"
      />
      <div
        className="mt-3 rounded-xl p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap"
        style={{ background: "rgba(26,34,56,0.04)", border: "1px dashed rgba(26,34,56,0.2)", color: "var(--ink)" }}
      >
{`Act as a 10-year classroom teacher. Task: draft a 1-page leave application in English (and the same application in Hindi below it) for my child's class teacher.

Context: My child is in Class 5 at a Delhi CBSE school. Child name: NAME. Reason: viral fever. Dates: 14-16 January 2026 (3 days). Doctor's prescription will be attached. I am the father, name RELATION.

Format: standard Indian letter format with To / Subject / Date, polite tone, under 150 words in each language.

Do not invent any fact I didn't give you.`}
      </div>
      <P
        en="Within 30 seconds you'll have two polished letters. Read them, edit NAME and RELATION, attach the prescription — done. That's the full AI-literacy workflow in one task."
        hi="30 सेकंड में दो तैयार letter मिलेंगे। पढ़िए, NAME और RELATION edit कीजिए, prescription attach कीजिए — हो गया। यही एक काम में पूरा AI-literacy workflow है।"
      />

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Pick a parent, spouse, or senior colleague who has never used an AI chatbot. Show them the R-T-C-F formula and sit with them for one real task — a bank letter, a complaint, a trip plan. 20 minutes once. They&apos;ll remember it for years.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          माता-पिता, जीवनसाथी या वरिष्ठ सहकर्मी चुनें जिन्होंने कभी AI chatbot इस्तेमाल न किया हो। R-T-C-F formula दिखाएँ और एक असली काम में उनके साथ बैठें — बैंक letter, शिकायत, trip plan। एक बार के 20 मिनट। वो सालों याद रखेंगे।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="A friend sends you this prompt: 'write me a leave letter'. The AI gives a generic American-style letter with no name, dates or reason. Which of the four R-T-C-F parts were missing?"
        hi="एक दोस्त यह prompt भेजता है: 'write me a leave letter'। AI एक generic American style letter देती है — बिना नाम, तारीख़ या कारण। R-T-C-F के कौन-से हिस्से छूट गए?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> All three of Context (who, from where, for
        what, which dates), Format (Indian letter style, length, language),
        and a partial Role (teacher or manager?). Only &quot;Task&quot; was
        given. Rebuild with all four parts and the next answer will be
        usable.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> तीनों — Context (कौन, कहाँ से, किसलिए, कौन-सी
          तारीख़ें), Format (भारतीय letter style, लम्बाई, भाषा), और Role का एक
          हिस्सा (teacher को या manager को?)। सिर्फ़ &quot;Task&quot; दिया गया
          था। चारों हिस्से जोड़ें, अगला जवाब काम का होगा।
        </div>
      </div>
    </div>
  );
}
