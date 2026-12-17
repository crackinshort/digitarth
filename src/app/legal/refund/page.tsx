import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donation & Refund Policy — Digitarth Foundation",
  description:
    "How Digitarth Foundation uses donations, Section 80G tax-exemption status, and the process to request a refund of a donation made in error.",
};

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>
        <span className="lang-en">Donation &amp; refund policy</span>
        <span className="lang-hi">दान एवं refund नीति</span>
      </h1>
      <p className="lang-en">
        Donations to Digitarth Foundation are voluntary and used solely for the
        charitable objects stated in our Memorandum of Association. Eligible
        donations are entitled to tax exemption under Section 80G of the
        Income Tax Act, 1961, subject to applicable conditions.
      </p>
      <p className="lang-hi">
        Digitarth Foundation को दिए गए दान स्वैच्छिक हैं और केवल हमारे
        Memorandum of Association में उल्लिखित charitable उद्देश्यों के लिए
        उपयोग किए जाते हैं। पात्र दान, लागू शर्तों के अधीन, Income Tax Act,
        1961 की Section 80G के अंतर्गत कर-छूट के पात्र हैं।
      </p>
      <p className="lang-en">
        If a donation has been made in error, please write to{" "}
        <a href="mailto:info@digitarth.in">info@digitarth.in</a> within 7 days
        with the transaction reference. Verified erroneous donations will be
        refunded within 10 working days to the original payment method, net of
        unrecoverable payment-gateway charges.
      </p>
      <p className="lang-hi">
        यदि कोई दान ग़लती से किया गया हो, तो कृपया 7 दिनों के भीतर transaction
        reference के साथ{" "}
        <a href="mailto:info@digitarth.in">info@digitarth.in</a> पर लिखें।
        सत्यापित ग़लत दान 10 working दिनों के भीतर मूल payment method में
        refund किए जाएँगे, non-recoverable payment-gateway शुल्क को छोड़कर।
      </p>
    </div>
  );
}
