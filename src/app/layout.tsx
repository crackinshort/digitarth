import type { Metadata } from "next";
import { Geist, Inter, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Primary English UI/body font. Self-hosted by next/font so no runtime
// request to fonts.googleapis.com — works offline and avoids FOUC.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Devanagari body font used only for .lang-hi text. Self-hosted. Has full
// Hindi script coverage (vs. "Mangal" which only exists on some Windows
// installs). See https://fonts.google.com/noto/specimen/Noto+Serif+Devanagari
const notoDeva = Noto_Serif_Devanagari({
  variable: "--font-noto-deva",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digitarth.in"),
  title: "Digitarth Foundation — Digital & AI literacy for every Bhartiya.",
  description:
    "Digitarth Foundation is a Section 8 non-profit delivering digital and AI literacy for every Bhartiya, aligned with Digital India, NEP 2020 and the IndiaAI Mission.",
};

/**
 * Inline script that runs BEFORE React hydration to read the saved
 * language preference from localStorage and set data-lang on <html>.
 * Prevents a flash of wrong-language content on page load. Must be a
 * plain string (no import) so Next.js doesn't try to parse it as React.
 */
const langInitScript = `(function(){try{var l=localStorage.getItem("digitarth-lang");if(l==="en"||l==="hi"){document.documentElement.setAttribute("data-lang",l);}else if(l==="both"){localStorage.setItem("digitarth-lang","en");}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-lang="en"
      className={`${geistSans.variable} ${inter.variable} ${notoDeva.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
