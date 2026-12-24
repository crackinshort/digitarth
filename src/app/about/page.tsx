import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are, what we stand for, and how we are governed.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        <span className="lang-en">About Digitarth Foundation</span>
        <span className="lang-hi">Digitarth Foundation के बारे में</span>
      </h1>
      <p className="lang-en mt-4 text-lg text-slate-700">
        Digitarth Foundation is a non-profit company incorporated under Section 8 of the
        Companies Act, 2013, with the exclusive object of promoting education,
        skill development and social welfare. We focus on bridging India&apos;s
        digital and AI divide through community-rooted programs.
      </p>
      <p className="lang-hi mt-4 text-lg text-slate-700">
        Digitarth Foundation एक गैर-लाभकारी कंपनी है, जो Companies Act, 2013 की
        धारा 8 के अंतर्गत पंजीकृत है। हमारा एकमात्र उद्देश्य है  -  शिक्षा, कौशल
        विकास और सामाजिक कल्याण को बढ़ावा देना। हम भारत के digital और AI अंतर को
        समुदाय-आधारित कार्यक्रमों से पाटने पर ध्यान केंद्रित करते हैं।
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Our story</span>
        <span className="lang-hi">हमारी कहानी</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        Digitarth Foundation was incorporated on 8 December 2026 as a Section 8
        non-profit company. We came together around a shared worry: as AI
        reshapes work, money, learning and even the scams at our doorstep, the
        gap between people who understand these tools and people who don&apos;t
        is becoming one of India&apos;s defining divides. We&apos;re starting
        with what is immediately useful  -  safe UPI habits, spotting AI-driven
        scams, understanding what AI actually is  -  in plain Hindi and English,
        free for anyone, with a bias for the villages, seniors and schools that
        are usually last in line for new technology.
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        Digitarth Foundation को 8 दिसंबर 2026 को Section 8 non-profit कंपनी के
        रूप में पंजीकृत किया गया। हम एक साझा चिंता पर एक साथ आए  -  जैसे AI काम,
        पैसा, पढ़ाई और यहाँ तक कि हमारे दरवाज़े तक पहुँचते scams को बदल रहा है,
        इन tools को समझने वालों और न समझने वालों के बीच की खाई भारत की सबसे बड़ी
        खाइयों में से एक बनती जा रही है। हम वहीं से शुरू कर रहे हैं जो तुरंत काम
        आए  -  सुरक्षित UPI आदतें, AI-आधारित scams पहचानना, और AI वास्तव में क्या
        है  -  सरल हिंदी और अंग्रेज़ी में, सभी के लिए मुफ़्त, और विशेष ध्यान उन
        गाँवों, बुज़ुर्गों और स्कूलों पर जो नई technology में हमेशा आख़िर में
        आते हैं।
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Values</span>
        <span className="lang-hi">मूल्य</span>
      </h2>
      <ul className="mt-3 grid gap-4 md:grid-cols-2">
        {[
          {
            tEn: "Inclusion",
            tHi: "समावेश",
            dEn: "Age, gender, income and language are never barriers to digital opportunity.",
            dHi: "उम्र, लिंग, आय और भाषा कभी digital अवसरों में बाधा नहीं बनेंगे।",
          },
          {
            tEn: "Responsibility",
            tHi: "ज़िम्मेदारी",
            dEn: "AI is taught with ethics, safety and Indian context at its core.",
            dHi: "AI को नैतिकता, सुरक्षा और भारतीय संदर्भ के साथ पढ़ाया जाता है।",
          },
          {
            tEn: "Transparency",
            tHi: "पारदर्शिता",
            dEn: "Public programs, audited books, open outcomes.",
            dHi: "सार्वजनिक कार्यक्रम, audited खाते, खुले परिणाम।",
          },
          {
            tEn: "Partnership",
            tHi: "साझेदारी",
            dEn: "We build with  -  not for  -  governments, schools and SHGs.",
            dHi: "हम सरकारों, स्कूलों और SHGs के साथ मिलकर बनाते हैं  -  उनके लिए नहीं।",
          },
        ].map((v) => (
          <li key={v.tEn} className="rounded-lg border border-slate-200 p-5">
            <div className="font-semibold">
              <span className="lang-en">{v.tEn}</span>
              <span className="lang-hi">{v.tHi}</span>
            </div>
            <div className="mt-1 text-slate-600 text-sm">
              <span className="lang-en">{v.dEn}</span>
              <span className="lang-hi">{v.dHi}</span>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Governance &amp; compliance</span>
        <span className="lang-hi">शासन एवं अनुपालन</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        As a Section 8 company we are governed by the Board of Directors and
        audited annually. We maintain or are applying for the following
        statutory registrations:
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        Section 8 कंपनी के रूप में हम Board of Directors द्वारा शासित हैं और
        प्रति वर्ष audit होते हैं। हम नीचे दी गई statutory registrations रखते
        हैं या प्राप्त करने की प्रक्रिया में हैं:
      </p>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li>
          <span className="lang-en">
            Incorporated under Section 8, Companies Act, 2013  - {" "}
            <strong>CIN U85499DC2026NPL477202</strong> (8 December 2026, ROC Delhi)
          </span>
          <span className="lang-hi">
            Section 8, Companies Act, 2013 के अंतर्गत पंजीकृत  - {" "}
            <strong>CIN U85499DC2026NPL477202</strong> (8 दिसंबर 2026, ROC दिल्ली)
          </span>
        </li>
        <li>
          PAN: <strong>AANCD3206H</strong> · TAN: <strong>DELD35725E</strong>
        </li>
        <li>
          <span className="lang-en">
            Registration u/s 12A &amp; 80G (Income Tax Act)  -  applying
          </span>
          <span className="lang-hi">
            12A एवं 80G (Income Tax Act) पंजीकरण  -  आवेदन प्रक्रियाधीन
          </span>
        </li>
        <li>
          <span className="lang-en">
            CSR-1 registration with MCA for receiving CSR funds  -  to apply after 12A/80G
          </span>
          <span className="lang-hi">
            MCA के साथ CSR-1 पंजीकरण (CSR निधि प्राप्त करने हेतु)  -  12A/80G के बाद आवेदन
          </span>
        </li>
        <li>
          <span className="lang-en">
            NITI Aayog Darpan ID (grant eligibility)  -  <strong>DL/2026/1300101</strong>
          </span>
          <span className="lang-hi">
            NITI Aayog Darpan ID (grant पात्रता हेतु)  -  <strong>DL/2026/1300101</strong>
          </span>
        </li>
        <li>
          <span className="lang-en">
            FCRA registration (to be obtained after 3 years, if foreign contributions are sought)
          </span>
          <span className="lang-hi">
            FCRA पंजीकरण (3 वर्ष बाद, यदि विदेशी अनुदान लेना हो)
          </span>
        </li>
        <li>
          <span className="lang-en">GST registration (where applicable)</span>
          <span className="lang-hi">GST पंजीकरण (जहाँ लागू हो)</span>
        </li>
        <li>
          <span className="lang-en">
            POSH Act, 2013  -  Internal Complaints Committee to be constituted on team induction
          </span>
          <span className="lang-hi">
            POSH Act, 2013  -  team नियुक्ति के समय Internal Complaints Committee का गठन
          </span>
        </li>
        <li>
          <span className="lang-en">
            DPDP Act, 2023  -  Data Protection Officer designated (dpo@digitarth.in)
          </span>
          <span className="lang-hi">
            DPDP Act, 2023  -  Data Protection Officer नामांकित (dpo@digitarth.in)
          </span>
        </li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Leadership</span>
        <span className="lang-hi">नेतृत्व</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        Digitarth Foundation is governed by its founding Board of Directors:
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        Digitarth Foundation संस्थापक Board of Directors द्वारा संचालित है:
      </p>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li>
          <strong>Mr. Mohit Thakur</strong>
          <span className="lang-en">  -  Founding Director</span>
          <span className="lang-hi">  -  संस्थापक Director</span>
        </li>
        <li>
          <strong>Ms. Pushpa Devi</strong>
          <span className="lang-en">  -  Founding Director</span>
          <span className="lang-hi">  -  संस्थापक Director</span>
        </li>
      </ul>
      <p className="lang-en mt-4 text-sm text-slate-600">
        <strong>Company Secretary &amp; Grievance Officer:</strong> CS Charu Goel  - {" "}
        <a
          href="mailto:grievance@digitarth.in"
          className="underline"
          style={{ color: "var(--teal-700)" }}
        >
          grievance@digitarth.in
        </a>
      </p>
      <p className="lang-hi mt-4 text-sm text-slate-600">
        <strong>Company Secretary एवं Grievance Officer:</strong> CS Charu Goel  - {" "}
        <a
          href="mailto:grievance@digitarth.in"
          className="underline"
          style={{ color: "var(--teal-700)" }}
        >
          grievance@digitarth.in
        </a>
      </p>
      <p className="lang-en mt-3 text-sm text-slate-500">
        We welcome subject-matter advisors in education, AI safety, cyber-crime
        and community mobilisation. Write to{" "}
        <a href="mailto:info@digitarth.in" className="underline" style={{ color: "var(--teal-700)" }}>info@digitarth.in</a>.
      </p>
      <p className="lang-hi mt-3 text-sm text-slate-500">
        हम शिक्षा, AI safety, cyber-crime और सामुदायिक mobilisation में
        विषय-विशेषज्ञ advisors का स्वागत करते हैं। लिखें:{" "}
        <a href="mailto:info@digitarth.in" className="underline" style={{ color: "var(--teal-700)" }}>info@digitarth.in</a>.
      </p>
    </div>
  );
}
