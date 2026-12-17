import Link from "next/link";
import Logo from "@/components/Logo";
import LanguageToggle from "@/components/LanguageToggle";

type NavItem = { href: string; en: string; hi: string };

const nav: NavItem[] = [
  { href: "/", en: "Home", hi: "होम" },
  { href: "/learn", en: "Learn", hi: "सीखें" },
  { href: "/learn#educators", en: "Educators", hi: "शिक्षक" },
  { href: "/share", en: "Share", hi: "साझा" },
  { href: "/resources", en: "Resources", hi: "संसाधन" },
  { href: "/stories", en: "Stories", hi: "कहानियाँ" },
  { href: "/about", en: "About", hi: "हमारे बारे में" },
  { href: "/volunteer", en: "Volunteer", hi: "स्वयंसेवक" },
  { href: "/contact", en: "Contact", hi: "संपर्क" },
];

function NavLabel({ en, hi }: { en: string; hi: string }) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-hi">{hi}</span>
    </>
  );
}

export default function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        background: "rgba(255, 250, 240, 0.9)",
        backdropFilter: "blur(8px)",
        borderColor: "rgba(26, 34, 56, 0.08)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Digitarth Foundation — home">
          <Logo variant="A" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="hover:opacity-70 transition"
              style={{ color: "var(--ink)" }}
            >
              <NavLabel en={n.en} hi={n.hi} />
            </Link>
          ))}
          <LanguageToggle />
          <Link
            href="/volunteer"
            className="ml-1 inline-flex items-center rounded-full px-4 py-1.5 text-white font-medium hover:opacity-90 transition"
            style={{ background: "var(--coral)" }}
          >
            <span className="lang-en">Get Involved</span>
            <span className="lang-hi">जुड़ें</span>
          </Link>
        </nav>
      </div>
      <div className="md:hidden border-t" style={{ borderColor: "rgba(26, 34, 56, 0.08)" }}>
        <div className="mx-auto max-w-6xl px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} style={{ color: "var(--ink)" }}>
                <NavLabel en={n.en} hi={n.hi} />
              </Link>
            ))}
          </nav>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
