import type { ReactNode } from "react";
import { Lede, H2, P } from "./_components";

/* ---------- small building blocks ---------- */

function Term({
  en,
  hi,
  meaning,
  meaningHi,
}: {
  en: string;
  hi: string;
  meaning: string;
  meaningHi: string;
}) {
  return (
    <div className="mt-3 rounded-xl border p-4" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="font-bold" style={{ color: "var(--ink)" }}>
        <span className="lang-en">{en}</span>
        <span className="lang-hi"> · {hi}</span>
      </div>
      <div className="lang-en mt-1 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{meaning}</div>
      <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{meaningHi}</div>
    </div>
  );
}

function Right({
  n,
  en,
  hi,
  what,
  whatHi,
  how,
  howHi,
  example,
  exampleHi,
}: {
  n: number;
  en: string;
  hi: string;
  what: string;
  whatHi: string;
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
          <div className="lang-en font-bold text-lg" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="lang-hi text-base" style={{ color: "rgba(26,34,56,0.7)" }}>{hi}</div>
        </div>
      </div>

      <div className="mt-4 rounded-xl p-3 text-sm" style={{ background: "rgba(13,148,136,0.08)" }}>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--teal-700)" }}>
          <span className="lang-en">What it means</span>
          <span className="lang-hi"> मतलब</span>
        </div>
        <div className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>{what}</div>
        <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{whatHi}</div>
      </div>

      <div className="mt-3 rounded-xl p-3 text-sm" style={{ background: "rgba(249,112,98,0.08)" }}>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--coral)" }}>
          <span className="lang-en">How to use it</span>
          <span className="lang-hi"> कैसे इस्तेमाल करें</span>
        </div>
        <div className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>{how}</div>
        <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{howHi}</div>
      </div>

      <div className="mt-3 rounded-xl p-3 text-sm" style={{ background: "rgba(244,201,93,0.14)" }}>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#8a6a10" }}>
          <span className="lang-en">Real-life example</span>
          <span className="lang-hi"> असली उदाहरण</span>
        </div>
        <div className="lang-en mt-1" style={{ color: "rgba(26,34,56,0.9)" }}>{example}</div>
        <div className="lang-hi mt-1" style={{ color: "rgba(26,34,56,0.6)" }}>{exampleHi}</div>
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

export default function DpdpYourDataRightsLesson() {
  return (
    <div>
      <Lede
        en="Until August 2023, India had no real law protecting your personal data. Companies collected it, sold it, lost it in breaches, and you had no legal footing to push back. The Digital Personal Data Protection Act 2023 (DPDP) changed that  -  India now has one of the most citizen-friendly data laws in the world. Four rights, one complaint body, penalties up to ₹250 crore per violation. This 12-minute lesson teaches you those four rights in plain Hindi and English, gives you ready-to-send email templates, and shows exactly how to file a complaint to the Data Protection Board if a company ignores you."
        hi="अगस्त 2023 तक भारत में आपके निजी data की रक्षा करने वाला कोई असली क़ानून नहीं था। कंपनियाँ इसे इकट्ठा करतीं, बेचतीं, breach में गँवातीं  -  और आपके पास पीछे हटाने का कोई क़ानूनी आधार नहीं था। Digital Personal Data Protection Act 2023 (DPDP) ने यह बदला  -  अब भारत के पास दुनिया के सबसे नागरिक-हितैषी data क़ानूनों में से एक है। चार अधिकार, एक शिकायत निकाय, और हर उल्लंघन पर ₹250 करोड़ तक का जुर्माना। यह 12 मिनट का पाठ उन चार अधिकारों को सरल हिन्दी और English में सिखाता है, तैयार email template देता है, और बताता है कि company अनदेखा करे तो Data Protection Board को शिकायत कैसे की जाए।"
      />

      <Callout tone="info" title="The one-sentence summary" titleHi="एक वाक्य का सार">
        <strong>
          Any Indian company, and any foreign company offering goods or
          services in India, that holds your personal data owes you four
          specific things on request: a copy of your data, correction of
          wrong data, deletion of data no longer needed, and a working
          grievance channel. If they fail, you can complain to the Data
          Protection Board of India.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          कोई भी भारतीय कंपनी, और भारत में सामान/सेवा देने वाली कोई भी विदेशी
          कंपनी, जिसके पास आपका निजी data है  -  अनुरोध पर आपको चार चीज़ें देने
          के लिए बाध्य है: data की copy, ग़लत data का सुधार, जिस data की अब
          ज़रूरत नहीं उसकी deletion, और काम करने वाला grievance channel।
          विफल रहें तो आप Data Protection Board of India को शिकायत कर सकते हैं।
        </span>
      </Callout>

      <H2 en="Five words you need to know" hi="पाँच शब्द जो जानने ज़रूरी हैं" />

      <Term
        en="Personal data"
        hi="निजी data"
        meaning="Any information about a living person that can identify them  -  name, phone, email, Aadhaar, PAN, photos, location, browsing history, health records, bank details, everything."
        meaningHi="जीवित व्यक्ति के बारे में कोई भी जानकारी जो उन्हें पहचान सके  -  नाम, फ़ोन, email, आधार, PAN, photos, location, browsing इतिहास, स्वास्थ्य record, बैंक details, सब कुछ।"
      />
      <Term
        en="Data Principal"
        hi="Data Principal"
        meaning="YOU. The person whose data is being collected. The law protects the Data Principal."
        meaningHi="आप। जिस व्यक्ति का data इकट्ठा हो रहा है। क़ानून Data Principal की रक्षा करता है।"
      />
      <Term
        en="Data Fiduciary"
        hi="Data Fiduciary"
        meaning="The company or organisation that holds your data  -  Flipkart, your bank, your hospital, your ride-hail app, the government department, your school. They are legally responsible for your data."
        meaningHi="कंपनी या संगठन जिसके पास आपका data है  -  Flipkart, आपका बैंक, अस्पताल, cab app, सरकारी विभाग, स्कूल। आपके data के लिए क़ानूनन ज़िम्मेदार वही हैं।"
      />
      <Term
        en="Consent"
        hi="सहमति"
        meaning="Under DPDP, consent must be FREE, SPECIFIC, INFORMED, UNCONDITIONAL and UNAMBIGUOUS. 'By using this app you agree to everything' is NOT valid consent."
        meaningHi="DPDP के तहत सहमति स्वतंत्र, विशिष्ट, जानकारी के साथ, बिना शर्त और स्पष्ट होनी चाहिए। 'App इस्तेमाल करने से आप सब मान रहे हैं'  -  यह मान्य सहमति नहीं है।"
      />
      <Term
        en="Data Protection Board (DPB)"
        hi="Data Protection Board (DPB)"
        meaning="The government body that hears your complaints against Data Fiduciaries. It can impose penalties up to ₹250 crore per violation."
        meaningHi="वह सरकारी निकाय जो Data Fiduciary के ख़िलाफ़ आपकी शिकायत सुनता है। हर उल्लंघन पर ₹250 करोड़ तक का जुर्माना लगा सकता है।"
      />

      <H2 en="Your 4 rights under DPDP" hi="DPDP के तहत आपके 4 अधिकार" />

      <Right
        n={1}
        en="Right to information / access (Section 11)"
        hi="जानकारी / access का अधिकार (Section 11)"
        what="You can ask any company: 'What personal data of mine do you hold? What have you done with it? Who have you shared it with?' They must answer in a clear summary. There is no fee."
        whatHi="आप किसी भी company से पूछ सकते हैं: 'आपके पास मेरा कौन-सा निजी data है? आपने उसका क्या किया? किसके साथ share किया?' उन्हें स्पष्ट सारांश में जवाब देना होगा। कोई शुल्क नहीं।"
        how="Email the company's grievance officer (every website must list one in the footer or privacy policy). Subject: 'Section 11 request for data access under DPDP Act 2023'. Give them your account ID + phone. Law expects a response within a reasonable time; most companies respond in 30 days."
        howHi="Company के grievance officer को email करें (हर website के footer या privacy policy में एक listed होना चाहिए)। Subject: 'Section 11 request for data access under DPDP Act 2023'। account ID + फ़ोन दें। क़ानून reasonable time में जवाब की उम्मीद करता है; ज़्यादातर company 30 दिन में जवाब देती हैं।"
        example="You stopped using a credit card app 3 years ago. Email them: 'Please share a summary of my personal data you still hold, including any data shared with credit bureaus or marketing partners.' Their reply tells you whether to proceed with Right 3 (erasure)."
        exampleHi="आपने 3 साल पहले credit card app छोड़ दी। उन्हें email: 'कृपया मेरा अब भी रखा हुआ निजी data का सारांश दें, credit bureau या marketing partners के साथ share किया हुआ भी।' उनका जवाब बताता है कि Right 3 (deletion) लगानी है या नहीं।"
      />

      <Right
        n={2}
        en="Right to correction, completion and updation (Section 12)"
        hi="सुधार, पूर्णता, अद्यतन का अधिकार (Section 12)"
        what="Any wrong, incomplete or outdated personal data about you  -  ask to fix it. Company must correct it free of charge."
        whatHi="आपके बारे में कोई भी ग़लत, अधूरा या पुराना निजी data  -  ठीक करवाने को कह सकते हैं। Company मुफ़्त में सही करने के लिए बाध्य है।"
        how="Email the grievance officer: 'Section 12 request for correction. The following data is incorrect / outdated: [list exact fields and the right values]. Please correct within 30 days and confirm in writing.'"
        howHi="Grievance officer को email: 'Section 12 request for correction। निम्नलिखित data ग़लत/पुराना है: [सटीक fields और सही मान बताएँ]। 30 दिन में सुधार कर लिखित में पुष्टि करें।'"
        example="A bank keeps calling your old number. A hospital has your spouse listed as 'deceased' by mistake. An e-commerce site has a wrong address that caused a lost delivery. Email, cite Section 12, and keep the acknowledgement."
        exampleHi="बैंक पुराने नंबर पर call करता रहता है। अस्पताल ने जीवनसाथी को ग़लती से 'मृत' दर्ज कर रखा है। E-commerce site पर ग़लत पता जिससे delivery गई। Email कर Section 12 का हवाला दें और acknowledgement रखें।"
      />

      <Right
        n={3}
        en="Right to erasure (Section 12 + Section 8(7))"
        hi="मिटाने का अधिकार (Section 12 + Section 8(7))"
        what="You can tell any company: 'Delete my data.' They MUST delete it once (a) the purpose you shared it for is over, OR (b) you withdraw your consent, UNLESS a specific law requires them to keep it (e.g., KYC retention under PMLA is 5 years)."
        whatHi="आप किसी भी company से कह सकते हैं: 'मेरा data मिटाइए।' उन्हें मिटाना ज़रूरी है जब (क) जिस उद्देश्य के लिए दिया था वह समाप्त हो, या (ख) आप सहमति वापस लें  -  जब तक कोई ख़ास क़ानून उन्हें रखने को बाध्य न करे (जैसे PMLA के तहत KYC 5 साल रखना)।"
        how="Email: 'Section 12 request for erasure. I am withdrawing my consent to process my data for [reason]. Please delete all my personal data except what you are statutorily required to retain, and confirm in writing. I expect compliance within 30 days.'"
        howHi="Email: 'Section 12 request for erasure। मैं अपने data को [कारण] के लिए process करने की सहमति वापस ले रहा/रही हूँ। जो statutorily रखना ज़रूरी है उसे छोड़ बाक़ी सब मेरा निजी data मिटाइए और लिखित में पुष्टि करें। 30 दिन में अपेक्षित।'"
        example="You deleted a fitness app 2 years ago but still get marketing SMS from them. You closed an old Facebook/Instagram account but your photos still appear in Google search. You left a job but the old HR portal still has your salary slips. All three qualify for erasure. HR usually has to retain tax records 7 years, but everything else goes."
        exampleHi="आपने 2 साल पहले fitness app delete की पर अब भी उनसे marketing SMS आते हैं। पुराना Facebook/Instagram बंद किया पर photos अब भी Google search में। नौकरी छोड़ी पर पुरानी HR portal में आपकी salary slip अब भी हैं। तीनों erasure के पात्र हैं। HR को कर record 7 साल रखने होते हैं, बाक़ी सब जाता है।"
      />

      <Right
        n={4}
        en="Right to grievance redressal + right to nominate (Sections 13 &amp; 14)"
        hi="शिकायत निवारण + नामांकन का अधिकार (Sections 13 और 14)"
        what="Every Data Fiduciary MUST have a working grievance officer with a response channel. If they don't respond, you escalate to the Data Protection Board. You can also nominate another person (spouse, parent, child) to exercise these rights on your behalf  -  important for seniors, differently-abled, and after death/incapacity."
        whatHi="हर Data Fiduciary के पास काम करने वाला grievance officer और response channel होना अनिवार्य है। जवाब न दें तो Data Protection Board को escalate करें। किसी और व्यक्ति को (जीवनसाथी, माता-पिता, बच्चा) अपने अधिकार इस्तेमाल करने के लिए नामांकित भी कर सकते हैं  -  बुज़ुर्गों, दिव्यांगों और मृत्यु/अक्षमता के बाद ज़रूरी।"
        how="Step 1: file with the company's grievance officer (email with 'Grievance under Section 13 DPDP Act' in the subject). Step 2 if no reply in 30 days: file at the Data Protection Board on its online portal (link at meity.gov.in). Keep copies of every email and acknowledgement."
        howHi="चरण 1: company के grievance officer के पास दायर करें (subject में 'Grievance under Section 13 DPDP Act')। चरण 2 अगर 30 दिन में जवाब न आए: Data Protection Board के online portal पर दायर करें (link meity.gov.in पर)। हर email और acknowledgement की copy रखें।"
        example="A loan app shared your phonebook contacts with a collection agency. First complain to the app's grievance officer with your consent screenshots; if ignored, file at DPB  -  this exact violation has already drawn penalties under consumer-protection rules."
        exampleHi="एक loan app ने आपके phonebook contacts collection agency को share कर दिए। पहले app के grievance officer को शिकायत करें, अपनी सहमति का screenshot लगाएँ; अनदेखा करें तो DPB में दायर करें  -  यही उल्लंघन उपभोक्ता-संरक्षण नियमों के तहत पहले से ही जुर्मानों तक पहुँचा है।"
      />

      <H2 en="Ready-to-send email templates" hi="तैयार email template" />

      <Callout tone="info" title="Template 1  -  Ask for a copy of your data (Right 1)" titleHi="Template 1  -  अपने data की copy माँगें (Right 1)">
        <div style={{ fontFamily: "monospace", fontSize: "0.85rem", background: "rgba(26,34,56,0.04)", padding: "0.75rem", borderRadius: "0.5rem", marginTop: "0.5rem" }}>
          To: grievance@[company].com
          <br />
          Subject: Section 11 request for data access  -  DPDP Act 2023
          <br />
          <br />
          Dear Grievance Officer,
          <br />
          <br />
          Under Section 11 of the Digital Personal Data Protection Act 2023, I am making a request to access the personal data that your organisation holds about me.
          <br />
          <br />
          My identifying details: [full name, registered mobile, registered email, account/customer ID if any].
          <br />
          <br />
          Please provide, within 30 days:
          <br />
          1. A summary of all my personal data that you currently hold;
          <br />
          2. The purposes for which it is being processed;
          <br />
          3. A list of all third parties (including processors, marketing partners, credit bureaus, analytics vendors) with whom it has been shared;
          <br />
          4. The duration for which you intend to retain it.
          <br />
          <br />
          Please acknowledge this request on receipt and send your full response to the email address from which this is sent.
          <br />
          <br />
          Regards,
          <br />
          [Your name]
        </div>
      </Callout>

      <Callout tone="info" title="Template 2  -  Delete my data (Right 3)" titleHi="Template 2  -  मेरा data मिटाइए (Right 3)">
        <div style={{ fontFamily: "monospace", fontSize: "0.85rem", background: "rgba(26,34,56,0.04)", padding: "0.75rem", borderRadius: "0.5rem", marginTop: "0.5rem" }}>
          To: grievance@[company].com
          <br />
          Subject: Section 12 request for erasure  -  DPDP Act 2023
          <br />
          <br />
          Dear Grievance Officer,
          <br />
          <br />
          Under Section 12 of the Digital Personal Data Protection Act 2023, I hereby withdraw my consent to the processing of my personal data by your organisation, as the purpose for which I had provided it is now complete / I no longer wish to continue the service.
          <br />
          <br />
          My identifying details: [name, registered mobile, account ID].
          <br />
          <br />
          I request you to:
          <br />
          1. Erase all my personal data from your systems and from those of your processors and affiliates;
          <br />
          2. Confirm the erasure in writing, within 30 days;
          <br />
          3. Retain only the minimum data, if any, that you are legally required to retain under a specific statute, and tell me which statute and for how long.
          <br />
          <br />
          Please stop all marketing communication to my mobile and email with immediate effect.
          <br />
          <br />
          Regards,
          <br />
          [Your name]
        </div>
      </Callout>

      <H2 en="Children's data  -  stricter rules" hi="बच्चों का data  -  सख़्त नियम" />
      <Callout tone="danger" title="What companies CANNOT do with anyone under 18 in India" titleHi="भारत में 18 साल से कम उम्र के साथ कंपनियाँ क्या नहीं कर सकतीं">
        Under DPDP Section 9: no behavioural monitoring, no targeted advertising, no processing likely to cause harm. Verifiable parental consent is required BEFORE collecting a child&apos;s personal data. Schools, EdTech apps, games and social media platforms are all covered.
        <br />
        <br />
        If an EdTech app, social platform or game is tracking your child, advertising to them, or collecting data without your consent  -  you have standing to complain directly to DPB. Keep screenshots of the signup flow (did it verify parental consent?) and the ads shown.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          DPDP Section 9 के तहत: कोई behavioural monitoring नहीं, targeted advertising नहीं, नुक़सान पहुँचा सकने वाली processing नहीं। बच्चे का निजी data इकट्ठा करने से पहले verifiable माता-पिता की सहमति ज़रूरी। स्कूल, EdTech app, games और social media  -  सब शामिल।
          <br />
          <br />
          कोई EdTech app, social platform या game आपके बच्चे को track कर रहा हो, advertise कर रहा हो, या बिना सहमति data इकट्ठा कर रहा हो  -  आप सीधे DPB को शिकायत कर सकते हैं। signup flow (क्या माता-पिता की सहमति verify हुई?) और दिखाए गए ads के screenshot रखें।
        </span>
      </Callout>

      <H2 en="Common misconceptions" hi="आम ग़लतफ़हमियाँ" />
      <ul className="mt-3 space-y-3 list-disc ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>&quot;Clicking 'I accept' means I lose all my rights.&quot;  -  False.</strong> DPDP overrides any term in a privacy policy that waives your statutory rights. You can always withdraw consent later, no matter what the policy says.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            &quot;'I accept' दबाने से मेरे सब अधिकार चले जाते हैं।&quot;  -  ग़लत। DPDP privacy policy की किसी भी शर्त पर हावी है जो आपके वैधानिक अधिकार छीनती है। जो भी policy कहे, सहमति आप बाद में भी वापस ले सकते हैं।
          </div>
        </li>
        <li>
          <strong>&quot;Foreign apps (Facebook, Instagram, OpenAI) are not bound.&quot;  -  False.</strong> DPDP applies to any Data Fiduciary offering goods/services to people IN India, regardless of where they are based.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            &quot;विदेशी app (Facebook, Instagram, OpenAI) पर क़ानून लागू नहीं।&quot;  -  ग़लत। DPDP हर उस Data Fiduciary पर लागू है जो भारत में लोगों को सामान/सेवा देता है, वह कहीं भी हो।
          </div>
        </li>
        <li>
          <strong>&quot;Only large companies have to comply.&quot;  -  False.</strong> DPDP applies to every Data Fiduciary, from a 10-person startup to a hospital to a government department. Significant Data Fiduciaries (large or risky ones) have EXTRA duties, but basic rights apply against everyone.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            &quot;सिर्फ़ बड़ी कंपनियों को मानना है।&quot;  -  ग़लत। DPDP हर Data Fiduciary पर लागू  -  10 लोगों के startup से अस्पताल तक सरकारी विभाग तक। Significant Data Fiduciary (बड़े या जोख़िम वाले) पर अतिरिक्त कर्तव्य हैं, पर मूल अधिकार सब पर लागू।
          </div>
        </li>
        <li>
          <strong>&quot;The company can charge me for an access request.&quot;  -  False.</strong> Access requests are free. Only if you make repeated/manifestly excessive requests can they charge a reasonable fee.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            &quot;Company access request के लिए पैसा माँग सकती है।&quot;  -  ग़लत। Access request मुफ़्त हैं। बार-बार या अत्यधिक request करने पर ही reasonable शुल्क ले सकते हैं।
          </div>
        </li>
        <li>
          <strong>&quot;If my data was already leaked, I can't do anything.&quot;  -  False.</strong> You can complain to DPB about the breach itself. The fiduciary faces penalties up to ₹250 crore for failing to protect your data.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            &quot;Data leak हो चुका तो अब कुछ नहीं कर सकते।&quot;  -  ग़लत। Breach के बारे में DPB को शिकायत कर सकते हैं। data की रक्षा में विफल रहने पर fiduciary पर ₹250 करोड़ तक का जुर्माना लग सकता है।
          </div>
        </li>
      </ul>

      <H2 en="How to escalate  -  the full path" hi="Escalation का पूरा रास्ता" />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>First, the company&apos;s grievance officer.</strong> Email with the right Section (11/12/13) in the subject. Keep the acknowledgement.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            पहले, company के grievance officer को। Subject में सही Section (11/12/13) लिखें। Acknowledgement संभाल कर रखें।
          </div>
        </li>
        <li>
          <strong>If no response in 30 days, OR an unsatisfactory response:</strong> file with the Data Protection Board at the online portal (link published at{" "}
          <a href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>meity.gov.in/data-protection-framework</a>). Attach your original email, the company&apos;s response (if any), and your identification.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            30 दिन में जवाब न आए या असंतोषजनक जवाब आए: Data Protection Board के online portal पर दायर करें (link meity.gov.in/data-protection-framework पर)। मूल email, company का जवाब (अगर कोई), और अपनी पहचान लगाएँ।
          </div>
        </li>
        <li>
          <strong>DPB can impose penalties, order deletion, and direct the fiduciary to act</strong> within a specified time. Its orders are binding.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            DPB जुर्माना लगा सकता है, deletion का आदेश दे सकता है, और fiduciary को निर्धारित समय में कार्य करने का निर्देश दे सकता है। उसके आदेश बाध्यकारी हैं।
          </div>
        </li>
        <li>
          <strong>If a cyber crime happened alongside</strong> (data leak used for fraud, impersonation, extortion), also file at <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>cybercrime.gov.in</a> and call 1930. DPDP complaint and cybercrime complaint can run in parallel.
          <div style={{ color: "rgba(26,34,56,0.65)" }}>
            साथ में कोई cyber crime भी हुआ हो (data leak से fraud, impersonation, extortion) तो cybercrime.gov.in पर भी दायर करें और 1930 पर call करें। DPDP शिकायत और cyber crime शिकायत साथ-साथ चल सकती हैं।
          </div>
        </li>
      </ol>

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Pick one old service you no longer use  -  a defunct wallet, an old job portal, a forgotten shopping site. Send them Template 2 (erasure) using the email in their privacy policy footer. In 30 days you&apos;ll know whether they comply. Share the experience with one friend. The more people exercise these rights, the faster Indian companies learn.
        <br />
        <span style={{ color: "rgba(26,34,56,0.7)" }}>
          एक पुरानी service चुनें जो अब इस्तेमाल नहीं करते  -  बंद wallet, पुराना job portal, भूली shopping site। उनकी privacy policy footer में दिए email पर Template 2 (erasure) भेजें। 30 दिन में पता चलेगा कि वे मानते हैं या नहीं। अनुभव एक दोस्त से साझा करें। जितने ज़्यादा लोग इन अधिकारों का इस्तेमाल करेंगे, भारतीय कंपनियाँ उतनी तेज़ी से सीखेंगी।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="You closed a loan account at an NBFC 18 months ago. Since then, you keep getting 2-3 SMS and WhatsApp messages every week from them  -  new loan offers, promotional campaigns. You never gave permission for marketing after closure. The NBFC's app privacy policy says 'by using our service you consent to receive marketing communications.' What are your options under DPDP, and what's the exact first step?"
        hi="आपने 18 महीने पहले NBFC में एक loan account बंद किया। तब से हर हफ़्ते उनसे 2-3 SMS और WhatsApp message आते हैं  -  नए loan offer, promotional campaign। बंद होने के बाद marketing की अनुमति आपने कभी नहीं दी। NBFC के app की privacy policy कहती है 'our service इस्तेमाल करने से आप marketing communication पाने की सहमति देते हैं।' DPDP के तहत आपके विकल्प क्या हैं, और पहला क़दम ठीक क्या है?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> You have at least three options, all strong:
        <br />
        <br />
        <strong>Option 1 (recommended first step):</strong> Email the NBFC&apos;s grievance officer using Template 2 above, citing Section 12 of DPDP. Explicitly withdraw consent for marketing and request immediate stop plus data erasure except what&apos;s legally retained under RBI/PMLA rules. Give them 30 days.
        <br />
        <br />
        <strong>Option 2:</strong> The 'blanket consent in privacy policy' line is NOT valid under DPDP  -  consent must be free, specific, informed, unconditional and unambiguous (Section 6). Marketing after account closure fails all five tests. Cite this in your email.
        <br />
        <br />
        <strong>Option 3:</strong> If they don&apos;t stop within 30 days, file with the Data Protection Board at meity.gov.in/data-protection-framework. Attach: the acknowledgement of your email, any reply (or proof of no reply), screenshots of 3-4 recent marketing SMS/WhatsApps, your original account closure confirmation.
        <br />
        <br />
        Bonus: you can also report the WhatsApp spam inside WhatsApp (chat menu → Report) and the SMS to TRAI&apos;s DND service (send &quot;START 0&quot; to 1909 to activate full Do Not Disturb on your number).
        <div className="mt-3" style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> आपके पास कम से कम तीन मज़बूत विकल्प हैं:
          <br />
          <br />
          <strong>विकल्प 1 (अनुशंसित पहला क़दम):</strong> ऊपर का Template 2 use कर NBFC के grievance officer को email करें, DPDP की Section 12 का हवाला दें। marketing की सहमति स्पष्ट रूप से वापस लें और तुरंत रोक + RBI/PMLA नियमों के तहत जो रखना ज़रूरी है उसे छोड़ बाक़ी data erasure की माँग करें। 30 दिन दें।
          <br />
          <br />
          <strong>विकल्प 2:</strong> 'Privacy policy में blanket सहमति' वाली line DPDP के तहत मान्य नहीं है  -  सहमति free, specific, informed, unconditional, unambiguous होनी चाहिए (Section 6)। account बंद होने के बाद marketing पाँचों test में विफल है। email में यह बात रखें।
          <br />
          <br />
          <strong>विकल्प 3:</strong> 30 दिन में न रुकें तो Data Protection Board को meity.gov.in/data-protection-framework पर दायर करें। लगाएँ: आपके email का acknowledgement, कोई जवाब (या जवाब न आने का सबूत), हाल के 3-4 marketing SMS/WhatsApp के screenshot, account closure की पुष्टि।
          <br />
          <br />
          अतिरिक्त: WhatsApp spam को WhatsApp के भीतर report करें (chat menu → Report) और SMS को TRAI की DND service पर (1909 पर &quot;START 0&quot; भेजकर पूरे Do Not Disturb को चालू करें)।
        </div>
      </div>
    </div>
  );
}
