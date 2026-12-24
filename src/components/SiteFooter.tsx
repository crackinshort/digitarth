import Link from "next/link";

function L({ en, hi }: { en: string; hi: string }) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-hi">{hi}</span>
    </>
  );
}

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t" style={{ background: "var(--ink)", color: "rgba(255,255,255,0.8)", borderColor: "transparent" }}>
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-4 text-sm">
        <div>
          <div className="font-semibold text-white">Digitarth Foundation</div>
          <p className="lang-en mt-2 text-white/70">
            A Section 8 non-profit company (Companies Act, 2013) advancing digital
            and AI literacy for every Indian.
          </p>
          <p className="lang-hi mt-2 text-white/70">
            एक Section 8 non-profit कंपनी (Companies Act, 2013)  -  हर भारतीय के लिए
            डिजिटल और AI साक्षरता।
          </p>
          <p className="mt-3 text-xs text-white/50">
            CIN: U85499DC2026NPL477202
            <br />
            PAN: AANCD3206H
            <br />
            TAN: DELD35725E
            <br />
            <L en="80G Reg. No.: applying" hi="80G पंजीकरण: आवेदन में" />
            <br />
            <L en="12A Reg. No.: applying" hi="12A पंजीकरण: आवेदन में" />
            <br />
            <L en="CSR-1 Reg. No.: applying" hi="CSR-1 पंजीकरण: आवेदन में" />
            <br />
            <L en="NITI Aayog Darpan ID: DL/2026/1300101" hi="NITI Aayog दर्पण ID: DL/2026/1300101" />
          </p>
        </div>
        <div>
          <div className="font-semibold"><L en="Explore" hi="खोजें" /></div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/about" className="hover:text-[color:var(--coral)]"><L en="About us" hi="हमारे बारे में" /></Link></li>
            <li><Link href="/mission-vision" className="hover:text-[color:var(--coral)]"><L en="Mission & Vision" hi="लक्ष्य और दृष्टि" /></Link></li>
            <li><Link href="/learn" className="hover:text-[color:var(--coral)]"><L en="Learn" hi="सीखें" /></Link></li>
            <li><Link href="/share" className="hover:text-[color:var(--coral)]"><L en="Share (WhatsApp)" hi="साझा (WhatsApp)" /></Link></li>
            <li><Link href="/share/myth-cards" className="hover:text-[color:var(--coral)]"><L en="Printable cards" hi="Printable कार्ड" /></Link></li>
            <li><Link href="/share/worksheets/what-is-ai" className="hover:text-[color:var(--coral)]"><L en="Teacher worksheets" hi="शिक्षक worksheet" /></Link></li>
            <li><Link href="/resources" className="hover:text-[color:var(--coral)]"><L en="Resources" hi="संसाधन" /></Link></li>
            <li><Link href="/stories" className="hover:text-[color:var(--coral)]"><L en="Stories" hi="कहानियाँ" /></Link></li>
            <li><Link href="/volunteer" className="hover:text-[color:var(--coral)]"><L en="Volunteer" hi="स्वयंसेवक" /></Link></li>
            <li><Link href="/contact" className="hover:text-[color:var(--coral)]"><L en="Contact" hi="संपर्क" /></Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold"><L en="Governance" hi="शासन" /></div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/governance" className="hover:text-[color:var(--coral)]"><L en="Governance overview" hi="शासन अवलोकन" /></Link></li>
            <li><Link href="/about" className="hover:text-[color:var(--coral)]"><L en="Board of directors" hi="निदेशक मंडल" /></Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold"><L en="Legal" hi="कानूनी" /></div>
          <ul className="mt-2 space-y-1 text-white/70">
            <li><Link href="/legal/privacy" className="hover:text-[color:var(--coral)]"><L en="Privacy (DPDP Act, 2023)" hi="गोपनीयता (DPDP Act, 2023)" /></Link></li>
            <li><Link href="/legal/terms" className="hover:text-[color:var(--coral)]"><L en="Terms of use" hi="उपयोग की शर्तें" /></Link></li>
            <li><Link href="/legal/refund" className="hover:text-[color:var(--coral)]"><L en="Refund & donation policy" hi="Refund और दान नीति" /></Link></li>
            <li><Link href="/legal/grievance" className="hover:text-[color:var(--coral)]"><L en="Grievance redressal" hi="शिकायत निवारण" /></Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/50 flex flex-col md:flex-row gap-2 justify-between">
          <div>
            <L en="© 2026 Digitarth Foundation. All rights reserved." hi="© 2026 Digitarth Foundation. सर्वाधिकार सुरक्षित।" />
          </div>
          <div>
            <L en="Registered office: Shahdara, Delhi" hi="पंजीकृत कार्यालय: शाहदरा, दिल्ली" /> · info@digitarth.in
          </div>
        </div>
      </div>
    </footer>
  );
}
