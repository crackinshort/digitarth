import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use — Digitarth Foundation",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>Terms of use</h1>
      <p>
        By using this website you agree to use it lawfully and respectfully.
        The content is published by Digitarth Foundation, a Section 8 non-profit company
        incorporated in India, for educational and informational purposes.
      </p>
      <p>
        Any disputes shall be governed by the laws of India and subject to the
        exclusive jurisdiction of courts at Delhi.
      </p>
    </div>
  );
}
