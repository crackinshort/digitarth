import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t" style={{ background: "var(--ink)", color: "rgba(255,255,255,0.8)", borderColor: "transparent" }}>
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-4 text-sm">
        <div>
          <div className="font-semibold text-white">Digitarth Foundation</div>
          <p className="mt-2 text-white/70">
            A Section 8 non-profit company (Companies Act, 2013) advancing digital
            and AI literacy for every Indian.
          </p>
          <p className="mt-3 text-xs text-white/50">
            CIN: U85499DC2026NPL477202
            <br />
            PAN: AANCD3206H
            <br />
            TAN: DELD35725E
            <br />
            80G Reg. No.: applying
            <br />
            12A Reg. No.: applying
            <br />
            CSR-1 Reg. No.: applying
            <br />
            NITI Aayog Darpan ID: applying
          </p>
        </div>
        <div>
          <div className="font-semibold">Explore</div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/about" className="hover:text-[color:var(--coral)]">About us</Link></li>
            <li><Link href="/mission-vision" className="hover:text-[color:var(--coral)]">Mission & Vision</Link></li>
            <li><Link href="/learn" className="hover:text-[color:var(--coral)]">Learn</Link></li>
            <li><Link href="/share" className="hover:text-[color:var(--coral)]">Share (WhatsApp)</Link></li>
            <li><Link href="/share/myth-cards" className="hover:text-[color:var(--coral)]">Printable cards</Link></li>
            <li><Link href="/share/worksheets/what-is-ai" className="hover:text-[color:var(--coral)]">Teacher worksheets</Link></li>
            <li><Link href="/resources" className="hover:text-[color:var(--coral)]">Resources</Link></li>
            <li><Link href="/stories" className="hover:text-[color:var(--coral)]">Stories</Link></li>
            <li><Link href="/volunteer" className="hover:text-[color:var(--coral)]">Volunteer</Link></li>
            <li><Link href="/contact" className="hover:text-[color:var(--coral)]">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Governance</div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/governance" className="hover:text-[color:var(--coral)]">Governance overview</Link></li>
            <li><Link href="/about" className="hover:text-[color:var(--coral)]">Board of directors</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Legal</div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/legal/privacy" className="hover:text-[color:var(--coral)]">Privacy (DPDP Act, 2023)</Link></li>
            <li><Link href="/legal/terms" className="hover:text-[color:var(--coral)]">Terms of use</Link></li>
            <li><Link href="/legal/refund" className="hover:text-[color:var(--coral)]">Refund & donation policy</Link></li>
            <li><Link href="/legal/grievance" className="hover:text-[color:var(--coral)]">Grievance redressal</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/50 flex flex-col md:flex-row gap-2 justify-between">
          <div>© 2026 Digitarth Foundation. All rights reserved.</div>
          <div>
            Registered office: Shahdara, Delhi · info@digitarth.in
          </div>
        </div>
      </div>
    </footer>
  );
}
