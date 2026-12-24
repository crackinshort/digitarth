"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import LanguageToggle from "@/components/LanguageToggle";

type NavItem = { href: string; en: string; hi: string };

const nav: NavItem[] = [
  { href: "/", en: "Home", hi: "होम" },
  { href: "/learn", en: "Learn", hi: "सीखें" },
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
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu when the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scroll while the mobile menu is open.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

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
        <Link href="/" aria-label="Digitarth Foundation  -  home">
          <Logo variant="A" />
        </Link>

        {/* Desktop nav */}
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

        {/* Mobile: language toggle + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md"
            style={{ color: "var(--ink)" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t"
          style={{
            background: "rgba(255, 250, 240, 0.98)",
            borderColor: "rgba(26, 34, 56, 0.08)",
          }}
        >
          <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1 text-base">
            {nav.map((n) => {
              const active =
                n.href === "/"
                  ? pathname === "/"
                  : pathname === n.href || pathname.startsWith(`${n.href}/`);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-md px-3 py-3 hover:bg-black/5"
                  style={{
                    color: "var(--ink)",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  <NavLabel en={n.en} hi={n.hi} />
                </Link>
              );
            })}
            <Link
              href="/volunteer"
              className="mt-2 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-white font-medium"
              style={{ background: "var(--coral)" }}
            >
              <span className="lang-en">Get Involved</span>
              <span className="lang-hi">जुड़ें</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
