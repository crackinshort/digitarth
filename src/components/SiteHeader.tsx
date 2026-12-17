import Link from "next/link";
import Logo from "@/components/Logo";
import LanguageToggle from "@/components/LanguageToggle";

const nav = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/learn#educators", label: "Educators" },
  { href: "/share", label: "Share" },
  { href: "/resources", label: "Resources" },
  { href: "/stories", label: "Stories" },
  { href: "/about", label: "About" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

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
              {n.label}
            </Link>
          ))}
          <LanguageToggle />
          <Link
            href="/volunteer"
            className="ml-1 inline-flex items-center rounded-full px-4 py-1.5 text-white font-medium hover:opacity-90 transition"
            style={{ background: "var(--coral)" }}
          >
            Get Involved
          </Link>
        </nav>
      </div>
      <div className="md:hidden border-t" style={{ borderColor: "rgba(26, 34, 56, 0.08)" }}>
        <div className="mx-auto max-w-6xl px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} style={{ color: "var(--ink)" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
