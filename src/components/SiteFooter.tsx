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
            CIN: [U00000XX0000NPL000000]
            <br />
            PAN: [AAAAA0000A]
            <br />
            80G Reg. No.: [AAAAA0000A20231] (pending/apply)
            <br />
            12A Reg. No.: [AAAAA0000A20231]
            <br />
            CSR-1 Reg. No.: [CSR00000000] (apply)
            <br />
            NITI Aayog Darpan ID: [XX/20XX/0000000]
          </p>
        </div>
        <div>
          <div className="font-semibold">Explore</div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/about" className="hover:text-[color:var(--coral)]">About us</Link></li>
            <li><Link href="/mission-vision" className="hover:text-[color:var(--coral)]">Mission & Vision</Link></li>
            <li><Link href="/volunteer" className="hover:text-[color:var(--coral)]">Volunteer</Link></li>
            <li><Link href="/blog" className="hover:text-[color:var(--coral)]">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-[color:var(--coral)]">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Governance</div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/governance/annual-reports" className="hover:text-[color:var(--coral)]">Annual reports</Link></li>
            <li><Link href="/governance/financials" className="hover:text-[color:var(--coral)]">Audited financials</Link></li>
            <li><Link href="/governance/policies" className="hover:text-[color:var(--coral)]">Policies (POSH, Child protection)</Link></li>
            <li><Link href="/governance/board" className="hover:text-[color:var(--coral)]">Board & trustees</Link></li>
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
            Registered office: [Street, City, State, PIN] · [email@example.org] · [+91-XXXXX-XXXXX]
          </div>
        </div>
      </div>
    </footer>
  );
}
