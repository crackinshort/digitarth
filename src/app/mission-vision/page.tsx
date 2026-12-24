import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "Our mission, vision and guiding principles  -  aligned with the Constitution of India, Digital India, NEP 2020 and the IndiaAI Mission.",
};

export default function MissionVisionPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="text-sm font-medium text-sky-700">
        <span className="lang-en">Mission &amp; Vision</span>
        <span className="lang-hi">लक्ष्य एवं दृष्टि</span>
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">
        <span className="lang-en">An equitable, AI-ready India.</span>
        <span className="lang-hi">एक समतापूर्ण, AI-तैयार भारत।</span>
      </h1>

      <section className="mt-10 rounded-2xl border border-slate-200 p-8 bg-gradient-to-br from-sky-50 to-white">
        <h2 className="text-2xl font-semibold">
          <span className="lang-en">Vision</span>
          <span className="lang-hi">दृष्टि</span>
        </h2>
        <p className="lang-en mt-3 text-lg text-slate-800">
          A Bharat where every citizen  -  regardless of age, gender, income or
          geography  -  can confidently use digital tools and artificial
          intelligence to improve their life, livelihood and community.
        </p>
        <p className="lang-hi mt-3 text-lg text-slate-800">
          एक ऐसा भारत जहाँ हर नागरिक  -  चाहे उम्र, लिंग, आय या भूगोल कुछ भी हो  - 
          आत्मविश्वास से digital tools और artificial intelligence का उपयोग करके
          अपने जीवन, आजीविका और समुदाय को बेहतर बना सके।
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 p-8 bg-gradient-to-br from-emerald-50 to-white">
        <h2 className="text-2xl font-semibold">
          <span className="lang-en">Mission</span>
          <span className="lang-hi">लक्ष्य</span>
        </h2>
        <p className="lang-en mt-3 text-lg text-slate-800">
          To deliver free, high-quality digital- and AI-literacy programs to
          underserved learners across India, in partnership with government,
          schools, panchayats and self-help groups  -  and to certify a cadre of
          local trainers who sustain the work in their own communities.
        </p>
        <p className="lang-hi mt-3 text-lg text-slate-800">
          भारत भर के वंचित learners को मुफ़्त, उच्च-गुणवत्ता वाले digital और
          AI-साक्षरता कार्यक्रम देना  -  सरकार, स्कूलों, पंचायतों और self-help
          groups की साझेदारी में  -  और स्थानीय trainers का एक समूह तैयार करना जो
          यह काम अपने समुदायों में स्वयं आगे बढ़ाए।
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          <span className="lang-en">Objects of the Company (as per MoA)</span>
          <span className="lang-hi">कंपनी के उद्देश्य (MoA के अनुसार)</span>
        </h2>
        <p className="lang-en mt-3 text-slate-700">
          In accordance with Section 8(1) of the Companies Act, 2013, Digitarth Foundation
          is formed for the following charitable objects (illustrative  -  final
          text per the Memorandum of Association):
        </p>
        <p className="lang-hi mt-3 text-slate-700">
          Companies Act, 2013 की Section 8(1) के अनुसार, Digitarth Foundation
          निम्नलिखित charitable उद्देश्यों के लिए गठित है (illustrative  -  अंतिम
          पाठ Memorandum of Association के अनुसार):
        </p>
        <ol className="mt-3 list-decimal list-inside space-y-2 text-slate-700">
          <li>
            <span className="lang-en">To promote education in digital technologies and artificial intelligence among underserved populations in India.</span>
            <span className="lang-hi">भारत की वंचित आबादी के बीच digital technologies और artificial intelligence की शिक्षा को बढ़ावा देना।</span>
          </li>
          <li>
            <span className="lang-en">To design, develop and disseminate learning materials in Indian languages aligned with NEP 2020 and the IndiaAI Mission.</span>
            <span className="lang-hi">NEP 2020 और IndiaAI Mission के अनुरूप, भारतीय भाषाओं में learning सामग्री डिज़ाइन करना, विकसित करना और बाँटना।</span>
          </li>
          <li>
            <span className="lang-en">To train teachers, anganwadi &amp; ASHA workers, SHG leaders and youth as community digital guides.</span>
            <span className="lang-hi">शिक्षकों, आँगनवाड़ी एवं ASHA workers, SHG leaders और युवाओं को community digital guides के रूप में प्रशिक्षित करना।</span>
          </li>
          <li>
            <span className="lang-en">To collaborate with the Government of India, State Governments, local bodies and other charitable institutions to further the Digital India vision.</span>
            <span className="lang-hi">Digital India दृष्टि को आगे बढ़ाने हेतु भारत सरकार, राज्य सरकारों, स्थानीय निकायों और अन्य charitable संस्थाओं से सहयोग।</span>
          </li>
          <li>
            <span className="lang-en">To undertake research, publication and advocacy on responsible, ethical and safe use of AI.</span>
            <span className="lang-hi">AI के ज़िम्मेदार, नैतिक और सुरक्षित उपयोग पर research, prakashan और advocacy करना।</span>
          </li>
          <li>
            <span className="lang-en">To apply all income and assets solely towards the above objects, with no portion paid as dividend to members.</span>
            <span className="lang-hi">समस्त आय एवं संपत्ति केवल उपरोक्त उद्देश्यों पर लगाना; सदस्यों को dividend के रूप में कोई भी राशि नहीं दी जाएगी।</span>
          </li>
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          <span className="lang-en">Alignment with national frameworks</span>
          <span className="lang-hi">राष्ट्रीय ढाँचों के साथ संरेखण</span>
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            {
              tEn: "Constitution of India",
              tHi: "भारत का संविधान",
              dEn: "Article 21A (Right to Education) and Directive Principles (Articles 39, 41, 45, 46).",
              dHi: "अनुच्छेद 21A (शिक्षा का अधिकार) और Directive Principles (अनुच्छेद 39, 41, 45, 46)।",
            },
            {
              tEn: "Digital India Programme",
              tHi: "Digital India कार्यक्रम",
              dEn: "Universal digital literacy, inclusive access and empowered citizens.",
              dHi: "सार्वभौमिक digital साक्षरता, समावेशी access और सशक्त नागरिक।",
            },
            {
              tEn: "National Education Policy, 2020",
              tHi: "राष्ट्रीय शिक्षा नीति, 2020",
              dEn: "Foundational literacy & numeracy, 21st-century and futures skills.",
              dHi: "मूलभूत साक्षरता एवं संख्यात्मकता, 21वीं सदी और future skills।",
            },
            {
              tEn: "IndiaAI Mission",
              tHi: "IndiaAI Mission",
              dEn: "Responsible AI skilling, safety and inclusion.",
              dHi: "ज़िम्मेदार AI skilling, सुरक्षा और समावेश।",
            },
            {
              tEn: "SDG 4, 5, 10",
              tHi: "SDG 4, 5, 10",
              dEn: "Quality education, gender equality and reduced inequalities.",
              dHi: "गुणवत्तापूर्ण शिक्षा, लैंगिक समानता और घटती असमानताएँ।",
            },
            {
              tEn: "Viksit Bharat @2047",
              tHi: "विकसित भारत @2047",
              dEn: "Skilled, inclusive, technology-enabled India.",
              dHi: "कुशल, समावेशी, technology-सक्षम भारत।",
            },
          ].map((f) => (
            <div key={f.tEn} className="rounded-lg border border-slate-200 p-5">
              <div className="font-semibold">
                <span className="lang-en">{f.tEn}</span>
                <span className="lang-hi">{f.tHi}</span>
              </div>
              <div className="mt-1 text-slate-600 text-sm">
                <span className="lang-en">{f.dEn}</span>
                <span className="lang-hi">{f.dHi}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          <span className="lang-en">Non-political &amp; non-discriminatory</span>
          <span className="lang-hi">गैर-राजनीतिक एवं भेदभाव-रहित</span>
        </h2>
        <p className="lang-en mt-3 text-slate-700">
          Digitarth Foundation does not engage in political activity, does not
          discriminate on grounds of religion, caste, gender, language or
          region, and complies with all applicable Indian laws including the
          Income Tax Act, 1961, the Foreign Contribution (Regulation) Act,
          2010, the POSH Act, 2013 and the Digital Personal Data Protection
          Act, 2023.
        </p>
        <p className="lang-hi mt-3 text-slate-700">
          Digitarth Foundation किसी भी राजनीतिक गतिविधि में शामिल नहीं होता,
          धर्म, जाति, लिंग, भाषा या क्षेत्र के आधार पर भेदभाव नहीं करता, और
          सभी लागू भारतीय कानूनों  -  Income Tax Act, 1961; Foreign Contribution
          (Regulation) Act, 2010; POSH Act, 2013; और Digital Personal Data
          Protection Act, 2023  -  का पालन करता है।
        </p>
      </section>
    </div>
  );
}
