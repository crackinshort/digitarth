import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Governance — Digitarth Foundation",
  description:
    "Governance, statutory registrations and transparency commitments of Digitarth Foundation.",
};

export default function GovernancePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
        <span className="lang-en">Governance</span>
        <span className="lang-hi">शासन</span>
      </h1>
      <p className="lang-en mt-2 text-lg" style={{ color: "rgba(26,34,56,0.65)" }}>
        Governance &amp; transparency
      </p>
      <p className="lang-hi mt-2 text-lg" style={{ color: "rgba(26,34,56,0.65)" }}>
        शासन एवं पारदर्शिता
      </p>

      <p className="lang-en mt-6 text-slate-700">
        Digitarth Foundation is a Section 8 non-profit company incorporated under
        the Companies Act, 2013 and is governed by its Board of Directors.
        Transparency is one of our founding values — this page will grow as
        statutory reports and audited financials become available.
      </p>
      <p className="lang-hi mt-6 text-slate-700">
        Digitarth Foundation एक Section 8 non-profit कंपनी है, जो Companies
        Act, 2013 के अंतर्गत पंजीकृत है और Board of Directors द्वारा संचालित है।
        पारदर्शिता हमारे संस्थापक मूल्यों में से एक है — यह पृष्ठ आगे
        statutory reports और audited financials के साथ विस्तार पाएगा।
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Statutory registrations</span>
        <span className="lang-hi">Statutory पंजीकरण</span>
      </h2>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li><strong>CIN:</strong> U85499DC2026NPL477202</li>
        <li><strong>PAN:</strong> AANCD3206H</li>
        <li><strong>TAN:</strong> DELD35725E</li>
        <li>
          <strong>
            <span className="lang-en">Date of incorporation:</span>
            <span className="lang-hi">पंजीकरण तिथि:</span>
          </strong>{" "}
          <span className="lang-en">8 December 2026</span>
          <span className="lang-hi">8 दिसंबर 2026</span>
        </li>
        <li>
          <strong>
            <span className="lang-en">Jurisdiction:</span>
            <span className="lang-hi">क्षेत्राधिकार:</span>
          </strong>{" "}
          <span className="lang-en">Registrar of Companies, Delhi (CRC Manesar)</span>
          <span className="lang-hi">Registrar of Companies, दिल्ली (CRC Manesar)</span>
        </li>
        <li>
          <strong>12A &amp; 80G (Income Tax Act):</strong>{" "}
          <span className="lang-en">application in progress</span>
          <span className="lang-hi">आवेदन प्रक्रियाधीन</span>
        </li>
        <li>
          <strong>CSR-1 (MCA):</strong>{" "}
          <span className="lang-en">to be filed after 12A/80G</span>
          <span className="lang-hi">12A/80G के बाद दाखिल किया जाएगा</span>
        </li>
        <li>
          <strong>NITI Aayog Darpan ID:</strong>{" "}
          <span className="lang-en">to be obtained</span>
          <span className="lang-hi">प्राप्त किया जाएगा</span>
        </li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Board of directors</span>
        <span className="lang-hi">Board of Directors</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        See our <Link href="/about" className="underline" style={{ color: "var(--teal-700)" }}>About page</Link>{" "}
        for the current list of founding directors.
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        संस्थापक directors की वर्तमान सूची के लिए हमारा{" "}
        <Link href="/about" className="underline" style={{ color: "var(--teal-700)" }}>About page</Link>{" "}
        देखें।
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Annual reports &amp; audited financials</span>
        <span className="lang-hi">वार्षिक रिपोर्ट एवं audited financials</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        As we were incorporated in December 2026, our first annual report and
        audited financial statements will be published after the close of our
        first financial year (FY 2027–28). These will be shared openly on this
        page, along with the Form ADT-1 auditor appointment details.
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        चूँकि हमारा पंजीकरण दिसंबर 2026 में हुआ, हमारी पहली वार्षिक रिपोर्ट और
        audited financial statements हमारे पहले वित्तीय वर्ष (FY 2027–28) की
        समाप्ति के बाद प्रकाशित किए जाएँगे। ये Form ADT-1 auditor नियुक्ति
        विवरण के साथ यहीं खुले रूप से साझा किए जाएँगे।
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Policies</span>
        <span className="lang-hi">नीतियाँ</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        The following policies will be adopted by the Board as the team grows
        beyond the founding directors, and published here once formally approved:
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        जैसे-जैसे team संस्थापक directors से आगे बढ़ेगी, निम्नलिखित नीतियाँ Board
        द्वारा अपनाई जाएँगी, और औपचारिक अनुमोदन के बाद यहाँ प्रकाशित की जाएँगी:
      </p>
      <ul className="mt-3 list-disc list-inside text-slate-700 space-y-1">
        <li>
          <span className="lang-en">POSH Policy (Sexual Harassment of Women at Workplace Act, 2013)</span>
          <span className="lang-hi">POSH Policy (Sexual Harassment of Women at Workplace Act, 2013)</span>
        </li>
        <li>
          <span className="lang-en">Child Protection &amp; Safeguarding Policy</span>
          <span className="lang-hi">Child Protection एवं Safeguarding Policy</span>
        </li>
        <li>
          <span className="lang-en">Conflict of Interest Policy</span>
          <span className="lang-hi">Conflict of Interest Policy</span>
        </li>
        <li>
          <span className="lang-en">Whistle-blower Policy</span>
          <span className="lang-hi">Whistle-blower Policy</span>
        </li>
        <li>
          <span className="lang-en">
            Data Protection Policy (DPDP Act, 2023) — see also our{" "}
            <Link href="/legal/privacy" className="underline" style={{ color: "var(--teal-700)" }}>Privacy page</Link>
          </span>
          <span className="lang-hi">
            Data Protection Policy (DPDP Act, 2023) — हमारा{" "}
            <Link href="/legal/privacy" className="underline" style={{ color: "var(--teal-700)" }}>Privacy पृष्ठ</Link>{" "}
            भी देखें
          </span>
        </li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold">
        <span className="lang-en">Contact</span>
        <span className="lang-hi">संपर्क</span>
      </h2>
      <p className="lang-en mt-3 text-slate-700">
        For governance queries, grievances or compliance verification, write to{" "}
        <a href="mailto:info@digitarth.in" className="underline" style={{ color: "var(--teal-700)" }}>info@digitarth.in</a>{" "}
        or see our{" "}
        <Link href="/legal/grievance" className="underline" style={{ color: "var(--teal-700)" }}>grievance redressal page</Link>.
      </p>
      <p className="lang-hi mt-3 text-slate-700">
        शासन से जुड़े प्रश्नों, शिकायतों या compliance verification के लिए लिखें{" "}
        <a href="mailto:info@digitarth.in" className="underline" style={{ color: "var(--teal-700)" }}>info@digitarth.in</a>{" "}
        अथवा हमारा{" "}
        <Link href="/legal/grievance" className="underline" style={{ color: "var(--teal-700)" }}>grievance redressal पृष्ठ</Link>{" "}
        देखें।
      </p>
    </div>
  );
}
