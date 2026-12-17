import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Digitarth Foundation",
  description:
    "How Digitarth Foundation collects, uses and protects personal data under the Digital Personal Data Protection Act, 2023.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>
        <span className="lang-en">Privacy Policy</span>
        <span className="lang-hi">Privacy नीति</span>
      </h1>
      <p>
        <em>
          <span className="lang-en">Last updated: 15 December 2026</span>
          <span className="lang-hi">अंतिम अद्यतन: 15 दिसंबर 2026</span>
        </em>
      </p>
      <p className="lang-en">
        Digitarth Foundation (&quot;we&quot;, &quot;us&quot;) is a Section 8 non-profit
        company registered in India. This policy explains how we process
        personal data in accordance with the{" "}
        <strong>Digital Personal Data Protection Act, 2023</strong> (&quot;DPDP
        Act&quot;) and the Information Technology Act, 2000 and rules framed
        thereunder.
      </p>
      <p className="lang-hi">
        Digitarth Foundation (&quot;हम&quot;) भारत में पंजीकृत Section 8
        non-profit कंपनी है। यह नीति बताती है कि हम व्यक्तिगत data का प्रसंस्करण
        कैसे करते हैं —{" "}
        <strong>Digital Personal Data Protection Act, 2023</strong> (&quot;DPDP
        Act&quot;) और Information Technology Act, 2000 एवं उसके अंतर्गत बने
        नियमों के अनुसार।
      </p>

      <h2>
        <span className="lang-en">1. Data we collect</span>
        <span className="lang-hi">1. हम कौन-सा data एकत्र करते हैं</span>
      </h2>
      <ul>
        <li>
          <span className="lang-en">Identity &amp; contact data: name, email, phone, city.</span>
          <span className="lang-hi">पहचान एवं संपर्क data: नाम, email, phone, शहर।</span>
        </li>
        <li>
          <span className="lang-en">Enrolment data for learners (age band, language, assessment results).</span>
          <span className="lang-hi">Learners का enrolment data (आयु-वर्ग, भाषा, assessment परिणाम)।</span>
        </li>
        <li>
          <span className="lang-en">Donor data: name, PAN (for 80G receipts), address, payment reference.</span>
          <span className="lang-hi">Donor data: नाम, PAN (80G receipts के लिए), पता, payment reference।</span>
        </li>
        <li>
          <span className="lang-en">Volunteer data: skills, availability, background-check consent (for roles with minors).</span>
          <span className="lang-hi">Volunteer data: कौशल, उपलब्धता, background-check सहमति (नाबालिगों से जुड़ी भूमिकाओं के लिए)।</span>
        </li>
        <li>
          <span className="lang-en">Website analytics in aggregate form only.</span>
          <span className="lang-hi">Website analytics केवल कुल रूप (aggregate) में।</span>
        </li>
      </ul>

      <h2>
        <span className="lang-en">2. Purpose &amp; lawful basis</span>
        <span className="lang-hi">2. उद्देश्य एवं वैधानिक आधार</span>
      </h2>
      <p className="lang-en">
        We process personal data only for specified, lawful purposes, with your
        consent or on another lawful ground under Section 7 of the DPDP Act:
        delivering programs, issuing receipts and certificates, communicating
        updates, and statutory reporting.
      </p>
      <p className="lang-hi">
        हम व्यक्तिगत data केवल निर्दिष्ट, वैधानिक उद्देश्यों के लिए process
        करते हैं — आपकी सहमति से या DPDP Act की Section 7 के अंतर्गत अन्य
        वैधानिक आधार पर: कार्यक्रम संचालन, receipts एवं certificates जारी
        करना, updates भेजना और statutory reporting।
      </p>

      <h2>
        <span className="lang-en">3. Children&apos;s data</span>
        <span className="lang-hi">3. बच्चों का data</span>
      </h2>
      <p className="lang-en">
        For data principals under 18, we obtain verifiable parental or guardian
        consent. We do not undertake tracking, behavioural monitoring or
        targeted advertising directed at children.
      </p>
      <p className="lang-hi">
        18 वर्ष से कम आयु के data principals के लिए हम verifiable माता-पिता या
        अभिभावक की सहमति लेते हैं। हम बच्चों को लक्षित कोई tracking, व्यवहार
        monitoring या targeted advertising नहीं करते।
      </p>

      <h2>
        <span className="lang-en">4. Security &amp; retention</span>
        <span className="lang-hi">4. सुरक्षा एवं धारण</span>
      </h2>
      <p className="lang-en">
        We implement reasonable security safeguards (encryption in transit,
        access controls, logging) and retain personal data only as long as
        required for the purpose or by law.
      </p>
      <p className="lang-hi">
        हम उचित सुरक्षा उपाय अपनाते हैं (transit में encryption, access
        controls, logging) और व्यक्तिगत data केवल उतने ही समय तक रखते हैं
        जितना उद्देश्य या क़ानून के लिए आवश्यक हो।
      </p>

      <h2>
        <span className="lang-en">5. Your rights</span>
        <span className="lang-hi">5. आपके अधिकार</span>
      </h2>
      <p className="lang-en">
        Under the DPDP Act you may access, correct, update or erase your data,
        withdraw consent and nominate a person to exercise these rights after
        you. Write to our Data Protection Officer at{" "}
        <a href="mailto:dpo@digitarth.in">dpo@digitarth.in</a>.
      </p>
      <p className="lang-hi">
        DPDP Act के अंतर्गत आप अपने data को access, correct, update या erase
        कर सकते हैं, सहमति वापस ले सकते हैं, और अपने बाद इन अधिकारों का
        प्रयोग करने हेतु किसी व्यक्ति को nominate कर सकते हैं। हमारे Data
        Protection Officer को लिखें —{" "}
        <a href="mailto:dpo@digitarth.in">dpo@digitarth.in</a>।
      </p>

      <h2>
        <span className="lang-en">6. Grievance redressal</span>
        <span className="lang-hi">6. शिकायत निवारण</span>
      </h2>
      <p className="lang-en">
        Complaints may be sent to our Grievance Officer at{" "}
        <a href="mailto:grievance@digitarth.in">grievance@digitarth.in</a>. If
        unresolved, you may approach the Data Protection Board of India.
      </p>
      <p className="lang-hi">
        शिकायतें हमारे Grievance Officer को{" "}
        <a href="mailto:grievance@digitarth.in">grievance@digitarth.in</a> पर
        भेजी जा सकती हैं। समाधान न होने पर आप Data Protection Board of India
        से संपर्क कर सकते हैं।
      </p>

      <h2>
        <span className="lang-en">7. Foreign contributions</span>
        <span className="lang-hi">7. विदेशी अंशदान</span>
      </h2>
      <p className="lang-en">
        Donations from foreign sources are accepted only in accordance with the
        Foreign Contribution (Regulation) Act, 2010 and only after FCRA
        registration or prior permission is obtained.
      </p>
      <p className="lang-hi">
        विदेशी स्रोतों से दान केवल Foreign Contribution (Regulation) Act, 2010
        के अनुसार और FCRA पंजीकरण या पूर्व अनुमति प्राप्त होने के बाद ही
        स्वीकार किए जाते हैं।
      </p>

      <h2>
        <span className="lang-en">8. Updates</span>
        <span className="lang-hi">8. अद्यतन</span>
      </h2>
      <p className="lang-en">
        We may update this policy from time to time. The latest version will
        always be posted on this page.
      </p>
      <p className="lang-hi">
        हम समय-समय पर यह नीति update कर सकते हैं। नवीनतम संस्करण हमेशा इसी
        पृष्ठ पर प्रकाशित होगा।
      </p>
    </div>
  );
}
