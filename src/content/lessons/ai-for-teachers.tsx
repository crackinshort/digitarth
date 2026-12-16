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

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-8 text-xl md:text-2xl font-bold" style={{ color: "var(--ink)" }}>{children}</h3>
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

function Block({
  tone,
  tag,
  tagHi,
  title,
  children,
}: {
  tone: "teal" | "coral" | "mustard";
  tag: string;
  tagHi: string;
  title: string;
  children: ReactNode;
}) {
  const palette = {
    teal: { bg: "rgba(13,148,136,0.08)", accent: "var(--teal-700)" },
    coral: { bg: "rgba(249,112,98,0.08)", accent: "var(--coral)" },
    mustard: { bg: "rgba(244,201,93,0.14)", accent: "#8a6a10" },
  }[tone];
  return (
    <div className="mt-6 rounded-2xl border p-5 md:p-6" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider" style={{ background: palette.bg, color: palette.accent }}>
        {tag} · {tagHi}
      </div>
      <div className="mt-2 font-bold text-lg" style={{ color: "var(--ink)" }}>{title}</div>
      <div className="mt-3 text-sm md:text-base" style={{ color: "rgba(26,34,56,0.85)" }}>{children}</div>
    </div>
  );
}

function PromptBox({ children }: { children: ReactNode }) {
  return (
    <div
      className="mt-3 rounded-xl p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap"
      style={{ background: "rgba(26,34,56,0.04)", border: "1px dashed rgba(26,34,56,0.2)", color: "var(--ink)" }}
    >
      {children}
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

export default function AiForTeachersLesson() {
  return (
    <div>
      <Lede
        en="AI can give a teacher back 5 to 7 hours a week — on lesson planning, differentiated worksheets, parent letters, and quick feedback. NEP 2020 and NCERT's AI curriculum both encourage classroom use. But school settings need their own rules. This starter kit gives you three practical teacher workflows, three activities you can run with students tomorrow, a ready 40-minute lesson plan, a parent handout, and the non-negotiable boundaries — all without needing prior AI experience."
        hi="AI शिक्षक को हफ़्ते में 5 से 7 घंटे वापस दे सकती है — पाठ योजना, differentiated worksheet, अभिभावक पत्र और त्वरित feedback में। NEP 2020 और NCERT का AI पाठ्यक्रम दोनों कक्षा में इसके उपयोग को प्रोत्साहित करते हैं। पर स्कूल के अपने नियम चाहिए। यह starter kit तीन व्यावहारिक teacher workflow, तीन कक्षा गतिविधियाँ, एक 40-मिनट की तैयार पाठ योजना, एक अभिभावक हैंडआउट और वो सीमाएँ देती है जिन्हें कभी नहीं तोड़ना — किसी पूर्व AI अनुभव की ज़रूरत नहीं।"
      />

      <Callout tone="info" title="The teacher's golden rule" titleHi="शिक्षक का सुनहरा नियम">
        <strong>
          AI is a teaching assistant — never the teacher. It drafts; you
          decide. It suggests; you verify. It generates; you choose what
          actually reaches the child.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          AI सहायक है — शिक्षक नहीं। वह draft करती है; आप तय करते हैं। वह सुझाव देती है; आप जाँचते हैं। वह बनाती है; आप तय करते हैं कि बच्चे तक क्या पहुँचे।
        </span>
      </Callout>

      <H2 en="Three workflows that save you hours" hi="तीन workflow जो घंटे बचाते हैं" />

      <Block tone="teal" tag="Workflow 1" tagHi="Workflow 1" title="Differentiated worksheet from one textbook chapter">
        <P
          en="Give AI one chapter of your textbook, and ask for three versions of the same worksheet — one easier, one on-grade, one advanced. Review, edit, print."
          hi="AI को textbook का एक chapter दें, और एक ही worksheet के तीन संस्करण माँगें — एक आसान, एक कक्षा के level पर, एक उन्नत। पढ़ें, संपादित करें, print करें।"
        />
        <PromptBox>
{`Act as a CBSE Class 7 Science teacher with 10 years' experience.

Task: Create THREE versions of a worksheet on the chapter below — same topic, three difficulty levels. Each worksheet has 8 questions: 3 MCQ, 3 short-answer, 2 one-mark diagrams.

Level 1 (support): simple English, picture-first, one-word blanks, for students 1-2 years below grade level.
Level 2 (grade): standard CBSE Class 7 level.
Level 3 (stretch): one HOTS (higher-order) question included, connects to a real-world Indian example.

Format: single printable page each, header with "Name / Section / Date", answer key on a separate page.

Chapter text:
[paste the chapter here]

Do not invent any fact that is not in the chapter. If a question needs outside context, add [verify] next to it.`}
        </PromptBox>
      </Block>

      <Block tone="teal" tag="Workflow 2" tagHi="Workflow 2" title="Parent–teacher letter in Hindi + English">
        <P
          en="One letter, two languages, polite and specific — for absence follow-ups, progress updates, PTM invitations, discipline notes."
          hi="एक पत्र, दो भाषाएँ, विनम्र और स्पष्ट — अनुपस्थिति follow-up, प्रगति अपडेट, PTM आमंत्रण, अनुशासन note के लिए।"
        />
        <PromptBox>
{`Act as a Class 5 class teacher at a Delhi CBSE school.

Task: Write a short, respectful parent letter in English with the same letter in Hindi below it.

Context:
- Student: [NAME]
- Topic: [3 days absent / needs help in maths / PTM on 20 Jan / wonderful improvement in reading]
- Specific facts (dates, scores, examples): [fill]
- What I want the parent to do: [send a reply note / sign and return / attend PTM / practice this at home]

Format:
- Standard Indian letter format with To / Subject / Date.
- Under 150 words per language.
- Warm, non-judgmental tone. Focus on the child, not the parent.
- End with my name and a line for a signature.

Do NOT invent dates, scores or examples I did not give you.`}
        </PromptBox>
      </Block>

      <Block tone="teal" tag="Workflow 3" tagHi="Workflow 3" title="Grading rubric + sample feedback">
        <P
          en="For any writing assignment, get a rubric, three bands of feedback (works-well, could-improve, try-next-time), and a short comment stem you can paste onto each paper."
          hi="किसी भी लिखित assignment के लिए: एक rubric, feedback की तीन श्रेणियाँ (अच्छा लगा, सुधार हो सकता है, अगली बार), और एक छोटा comment जो हर copy पर लगा सकें।"
        />
        <PromptBox>
{`Act as an English teacher trained in CBSE and ICSE marking schemes.

Task: Create a simple grading rubric for a Class 8 "my summer vacation" essay (150 to 200 words). Also give me:
1. The rubric in a 4x4 table (Idea, Structure, Language, Mechanics x Beginning/Developing/Secure/Exceeding).
2. A 3-line "works well" comment template.
3. A 3-line "could be stronger" comment template.
4. A 3-line "next time, try" comment template.

Format: plain markdown. Keep each template under 40 words. Hindi translation of each template below the English.

The templates should not name the child or the mark — I will fill those in.`}
        </PromptBox>
      </Block>

      <H2 en="Three classroom activities (ready to run)" hi="तीन कक्षा गतिविधियाँ (चलाने के लिए तैयार)" />

      <Block tone="coral" tag="Activity 1" tagHi="गतिविधि 1" title="&quot;AI vs me&quot; — spot the AI essay (Class 7+, 25 min)">
        <P
          en="Give students two short paragraphs on the same topic — one you wrote, one AI-generated. Ask them to identify which is which and list 3 clues. Then reveal, and discuss."
          hi="छात्रों को एक ही विषय पर दो short paragraph दें — एक आपका, एक AI का। पहचानने को कहें और 3 सुराग लिखवाएँ। फिर उत्तर बताएँ, चर्चा करें।"
        />
        <div className="mt-3 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          <strong>Why it works:</strong> Students learn AI's tells (over-formal, repetitive, generic examples, no local flavour) without being told. Outcome: critical reading, not blind trust.
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.55)" }}>
            <strong>क्यों काम करता है:</strong> बताए बिना छात्र AI की पहचान सीखते हैं (बहुत औपचारिक, दोहराव, generic उदाहरण, local रंग नहीं)। नतीजा: आलोचनात्मक पढ़ाई, आँख-मूँद भरोसा नहीं।
          </div>
        </div>
      </Block>

      <Block tone="coral" tag="Activity 2" tagHi="गतिविधि 2" title="&quot;Myth vs Fact&quot; cards (Class 6+, 40 min)">
        <P
          en="Students work in pairs. Each pair is given one common AI myth (printed on a card). Their task: in 20 minutes, verify it using two sources — one AI chatbot, one official source (pib.gov.in, meity.gov.in, ncert.nic.in). Then a 2-minute presentation to class."
          hi="जोड़ी में काम करें। हर जोड़ी को एक आम AI myth (card पर छपा) मिले। 20 मिनट में दो स्रोतों से verify करें — एक AI chatbot, एक आधिकारिक स्रोत (pib.gov.in, meity.gov.in, ncert.nic.in)। फिर कक्षा के सामने 2 मिनट की प्रस्तुति।"
        />
        <div className="mt-3 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          <strong>Myth examples to put on cards:</strong> &quot;AI reads your mind&quot;, &quot;AI is always right&quot;, &quot;AI will take all jobs by 2030&quot;, &quot;AI can predict exam questions&quot;, &quot;AI knows every answer because it reads the internet live&quot;, &quot;AI understands Hindi exactly like a Hindi teacher&quot;.
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.55)" }}>
            <strong>Card पर रखने वाले myth उदाहरण:</strong> &quot;AI मन पढ़ लेती है&quot;, &quot;AI हमेशा सही है&quot;, &quot;AI 2030 तक सारी नौकरियाँ ले लेगी&quot;, &quot;AI exam के सवाल बता देती है&quot;, &quot;AI हर जवाब जानती है क्योंकि internet live पढ़ती है&quot;, &quot;AI हिन्दी शिक्षक की तरह हिन्दी समझती है&quot;।
          </div>
        </div>
      </Block>

      <Block tone="coral" tag="Activity 3" tagHi="गतिविधि 3" title="&quot;Prompt the tutor&quot; (Class 8+, 30 min)">
        <P
          en="Give each student (or pair with one phone) a single hard concept from this week's chapter. Their task: write THREE different prompts to get AI to explain it to a Class 3 child. Compare answers. Discuss: what made the best prompt best?"
          hi="हर छात्र (या एक phone वाली जोड़ी) को इस हफ़्ते के chapter से एक कठिन concept दें। काम: AI से इसे Class 3 बच्चे को समझाने के लिए तीन अलग prompt लिखें। जवाबों की तुलना करें। चर्चा: सबसे अच्छा prompt क्यों अच्छा था?"
        />
        <div className="mt-3 text-sm" style={{ color: "rgba(26,34,56,0.75)" }}>
          <strong>Why it works:</strong> Students experience that AI is not a magic box — the quality of the output depends on them. This is the single most important AI-literacy habit.
          <div className="mt-1" style={{ color: "rgba(26,34,56,0.55)" }}>
            <strong>क्यों काम करता है:</strong> छात्र अनुभव करते हैं कि AI जादू की पेटी नहीं है — जवाब की quality उन पर निर्भर है। यही सबसे ज़रूरी AI-literacy आदत है।
          </div>
        </div>
      </Block>

      <H2 en="A 40-minute lesson plan — ready to use" hi="40 मिनट की पाठ योजना — तैयार है" />
      <Block tone="mustard" tag="Lesson plan" tagHi="पाठ योजना" title="&quot;What is AI and how do we use it responsibly?&quot; — Class 8 to 10">
        <H3>Objectives (students will be able to):</H3>
        <ul className="mt-2 space-y-1 list-disc ml-6 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          <li>Define AI in one sentence without jargon.</li>
          <li>Name three kinds of AI they already use.</li>
          <li>List two myths and the corresponding facts.</li>
          <li>Apply the R-T-C-F prompt formula on a sample task.</li>
          <li>State three personal data items they will never put into a chatbot.</li>
        </ul>

        <H3>Materials:</H3>
        <ul className="mt-2 space-y-1 list-disc ml-6 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          <li>One smartphone or one classroom computer with internet.</li>
          <li>Printed &quot;R-T-C-F&quot; cards (one per pair).</li>
          <li>Blackboard or chart paper.</li>
        </ul>

        <H3>Flow (40 minutes):</H3>
        <ol className="mt-2 space-y-2 list-decimal ml-6 text-sm" style={{ color: "rgba(26,34,56,0.9)" }}>
          <li><strong>Hook — 5 min.</strong> Ask: &quot;Raise your hand if you used Google Maps today. YouTube? UPI? WhatsApp translate?&quot; Then: &quot;Congratulations — you all used AI today.&quot;</li>
          <li><strong>One-sentence definition — 5 min.</strong> Write on board: <em>AI is a program that finds patterns in huge amounts of examples and uses those patterns to guess the answer to a new question.</em> Read aloud, ask students to repeat in their own words.</li>
          <li><strong>Three kinds of AI — 10 min.</strong> Draw a 3-column table: Recommendation (YouTube Up Next), Recognition (Google Lens), Generation (ChatGPT). Students fill in one more example per column.</li>
          <li><strong>Myth vs fact — 10 min.</strong> Pick 3 myths. For each, do a quick thumbs-up / thumbs-down vote. Reveal fact. Short discussion.</li>
          <li><strong>R-T-C-F practice — 8 min.</strong> One class task: &quot;ask AI to draft a thank-you note to the school peon&quot;. In pairs, students write the 4 parts. Share two or three on the board.</li>
          <li><strong>Close — 2 min.</strong> Three things we will never type into a chatbot: Aadhaar number, OTP, password. Stand, say it together.</li>
        </ol>

        <H3>Homework:</H3>
        <p className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>
          With a parent or elder sibling, try the thank-you-note prompt at home. Bring the AI&apos;s answer tomorrow. We&apos;ll grade it as a class using the rubric we make.
        </p>
      </Block>

      <H2 en="Academic integrity — what to tell students" hi="शैक्षणिक सत्यनिष्ठा — छात्रों को क्या बताएँ" />
      <P
        en="Decide and share a clear classroom policy early. A workable default:"
        hi="एक स्पष्ट कक्षा नीति पहले से तय करें और साझा करें। एक काम करने लायक़ default:"
      />
      <ul className="mt-3 space-y-2 list-disc ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Brainstorming, explaining, summarising:</strong> AI allowed, like a textbook or an elder.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            विचार खोजना, समझाना, संक्षेप: AI की अनुमति — पाठ्यपुस्तक या बड़े की तरह।
          </div>
        </li>
        <li>
          <strong>Homework drafts:</strong> AI may suggest; the final words must be yours. You must be able to explain every sentence in class.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            Homework का draft: AI सुझाव दे सकती है; अंतिम शब्द आपके होने चाहिए। कक्षा में हर वाक्य समझाने में सक्षम हों।
          </div>
        </li>
        <li>
          <strong>Exams, graded essays, projects:</strong> No AI, unless the teacher specifically allows and lists it as a source.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            परीक्षा, मूल्यांकित निबंध, projects: AI नहीं — जब तक शिक्षक अनुमति देकर स्रोत में न लिखवाएँ।
          </div>
        </li>
        <li>
          <strong>Always declare:</strong> Write &quot;AI-assisted (ChatGPT, Jan 2026)&quot; wherever used. Honest use is fine; hidden use is cheating.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            हमेशा घोषित करें: &quot;AI-assisted (ChatGPT, Jan 2026)&quot; लिखें जहाँ use किया। ईमानदार उपयोग ठीक है; छिपा उपयोग नक़ल है।
          </div>
        </li>
      </ul>

      <H2 en="Non-negotiable boundaries" hi="कोई समझौता नहीं — सीमाएँ" />
      <Callout tone="danger" title="AI must NEVER do these in school" titleHi="स्कूल में AI यह कभी न करे">
        Grade high-stakes exam work. Make decisions about discipline,
        promotion, or scholarships. Act as a counsellor or mental-health
        helper. Replace a teacher&apos;s one-on-one feedback for struggling
        students. Handle any child&apos;s Aadhaar, home address, phone number
        or medical information. Be used for face-recognition attendance
        without written parental consent.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          उच्च-दांव परीक्षा का मूल्यांकन। अनुशासन, प्रमोशन या छात्रवृत्ति पर फ़ैसले। Counsellor या मानसिक-स्वास्थ्य सहायक की भूमिका। कमज़ोर छात्रों के लिए शिक्षक के व्यक्तिगत feedback की जगह। किसी बच्चे का Aadhaar, घर का पता, फ़ोन नंबर या चिकित्सा जानकारी। लिखित parent की सहमति के बिना चेहरा-पहचान हाज़िरी।
        </span>
      </Callout>

      <H2 en="Parent handout — one page" hi="अभिभावक हैंडआउट — एक पन्ना" />
      <Block tone="mustard" tag="Send home" tagHi="घर भेजें" title="Dear parent, your child is learning about AI">
        <P
          en="This month we are teaching your child three things: what AI actually is, how to use it safely, and when NOT to use it. Please help us at home by:"
          hi="इस महीने हम आपके बच्चे को तीन बातें सिखा रहे हैं: AI असल में क्या है, इसे सुरक्षित कैसे use करें, और कब नहीं। कृपया घर पर इनमें मदद करें:"
        />
        <ul className="mt-3 space-y-1 list-disc ml-6 text-sm" style={{ color: "rgba(26,34,56,0.9)" }}>
          <li>Letting them use a free AI chatbot on your phone for 10 minutes, with you sitting beside them.</li>
          <li>Reminding them NEVER to type Aadhaar, OTP, bank or medical details into any chatbot.</li>
          <li>Asking them &quot;who told you?&quot; when they repeat a fact — &quot;AI said&quot; should always be followed by &quot;and I checked at ___&quot;.</li>
          <li>Reading school updates about our AI policy and signing where asked.</li>
        </ul>
        <P
          en="If you have any concern or question, please write to [school email] or come at the next PTM. Thank you — we are building digital literacy together."
          hi="कोई शंका हो तो [स्कूल email] पर लिखें या अगली PTM में आएँ। धन्यवाद — हम साथ मिलकर डिजिटल साक्षरता बना रहे हैं।"
        />
      </Block>

      <H2 en="Try it yourself this week" hi="इस हफ़्ते ख़ुद try करें" />
      <P
        en="Pick ONE of your weekly tasks — tomorrow&apos;s worksheet, Friday&apos;s parent letter, or next week&apos;s PTM invitation. Use the matching prompt above. Compare the time taken to your usual method, and the quality. Share your experience with one teacher-colleague."
        hi="अपने हफ़्ते के एक काम को चुनें — कल की worksheet, शुक्रवार का parent letter, या अगले हफ़्ते का PTM invitation। ऊपर का मिलता prompt use करें। सामान्य तरीक़े से लगने वाले समय और quality की तुलना करें। एक teacher-सहकर्मी से अनुभव साझा करें।"
      />

      <Callout tone="ok" title="Teach one teacher this week" titleHi="इस हफ़्ते एक शिक्षक को सिखाएँ">
        AI literacy spreads teacher to teacher faster than any training. Walk one colleague through the differentiated-worksheet workflow during a free period. 15 minutes. One worksheet. One convert.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          AI साक्षरता किसी भी training से तेज़ शिक्षक-दर-शिक्षक फैलती है। एक free period में एक सहकर्मी को differentiated-worksheet workflow दिखाएँ। 15 मिनट। एक worksheet। एक नए शिक्षक।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="A student submits an essay clearly written by AI. Under the classroom policy above, what should you do?"
        hi="एक छात्र स्पष्ट रूप से AI से लिखा निबंध जमा करता है। ऊपर की कक्षा नीति के तहत आप क्या करेंगे?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> First, do not accuse. Call the student
        privately. Ask them to explain any two sentences in their own words.
        Remind them of the &quot;always declare&quot; rule. Offer one chance
        to re-submit with declaration and personal rewording. Record the
        incident. Only escalate if it repeats. The goal of a school AI policy
        is to teach honest use, not to catch and punish.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> पहले आरोप न लगाएँ। छात्र को अकेले बुलाएँ।
          किन्हीं दो वाक्यों को अपने शब्दों में समझाने को कहें। &quot;हमेशा
          घोषित करें&quot; का नियम याद दिलाएँ। घोषणा और अपने शब्दों में फिर से
          जमा करने का एक मौक़ा दें। घटना दर्ज करें। दोहराने पर ही बढ़ाएँ।
          स्कूल AI नीति का उद्देश्य ईमानदार उपयोग सिखाना है, पकड़कर दंड देना
          नहीं।
        </div>
      </div>
    </div>
  );
}
