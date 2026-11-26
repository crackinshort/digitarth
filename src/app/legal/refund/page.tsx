import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donation & Refund Policy — Digitarth Foundation",
};

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>Donation &amp; refund policy</h1>
      <p>
        Donations to Digitarth Foundation are voluntary and used solely for the
        charitable objects stated in our Memorandum of Association. Eligible
        donations are entitled to tax exemption under Section 80G of the
        Income Tax Act, 1961, subject to applicable conditions.
      </p>
      <p>
        If a donation has been made in error, please write to{" "}
        <a href="mailto:donate@digitarth.org">donate@digitarth.org</a> within 7 days
        with the transaction reference. Verified erroneous donations will be
        refunded within 10 working days to the original payment method, net of
        unrecoverable payment-gateway charges.
      </p>
    </div>
  );
}
