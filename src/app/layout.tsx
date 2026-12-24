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
// request to fonts.googleapis.com  -  works offline and avoids FOUC.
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
  title: {
    default: "Digitarth Foundation  -  Digital & AI literacy for every Bhartiya.",
    template: "%s | Digitarth Foundation",
  },
  description:
    "Digitarth Foundation is a Section 8 non-profit delivering digital and AI literacy for every Bhartiya, aligned with Digital India, NEP 2020 and the IndiaAI Mission.",
  applicationName: "Digitarth Foundation",
  authors: [{ name: "Digitarth Foundation", url: "https://digitarth.in" }],
  keywords: [
    "digital literacy India",
    "AI literacy India",
    "NEP 2020",
    "Digital India",
    "IndiaAI",
    "Section 8 non-profit",
    "UPI safety",
    "deepfake",
    "AI for teachers",
  ],
  openGraph: {
    type: "website",
    url: "https://digitarth.in",
    siteName: "Digitarth Foundation",
    title: "Digitarth Foundation  -  Digital & AI literacy for every Bhartiya.",
    description:
      "Free bilingual lessons, printable worksheets and WhatsApp-ready safety messages. A Section 8 non-profit aligned with Digital India, NEP 2020 and the IndiaAI Mission.",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digitarth Foundation  -  Digital & AI literacy for every Bhartiya.",
    description:
      "Free bilingual lessons, printable worksheets and WhatsApp-ready safety messages. A Section 8 non-profit aligned with Digital India, NEP 2020 and the IndiaAI Mission.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

/**
 * Inline script that runs BEFORE React hydration to read the saved
 * language preference from localStorage and set data-lang on <html>.
 * Prevents a flash of wrong-language content on page load. Must be a
 * plain string (no import) so Next.js doesn't try to parse it as React.
 */
const langInitScript = `(function(){try{var l=localStorage.getItem("digitarth-lang");if(l==="en"||l==="hi"){document.documentElement.setAttribute("data-lang",l);}else if(l==="both"){localStorage.setItem("digitarth-lang","en");}}catch(e){}})();`;

/**
 * Organization + WebSite schema (JSON-LD).
 *
 * Google's Knowledge Graph picks the logo it shows beside search results
 * from the `logo` property of this Organization object. Without this
 * schema, Google falls back to a default circle with the first letter
 * of the domain, which is what we were seeing in search.
 *
 * https://developers.google.com/search/docs/appearance/structured-data/logo
 * https://developers.google.com/search/docs/appearance/site-names
 */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": "https://digitarth.in/#organization",
  name: "Digitarth Foundation",
  alternateName: "दिजिटार्थ फाउंडेशन",
  url: "https://digitarth.in",
  logo: "https://digitarth.in/logo.svg",
  image: "https://digitarth.in/logo.svg",
  email: "info@digitarth.in",
  foundingDate: "2026-12-08",
  legalName: "Digitarth Foundation",
  description:
    "Section 8 non-profit delivering digital and AI literacy for every Bhartiya, aligned with Digital India, NEP 2020 and the IndiaAI mission.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    postalCode: "110032",
    addressCountry: "IN",
  },
  identifier: [
    { "@type": "PropertyValue", propertyID: "CIN", value: "U85499DC2026NPL477202" },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://digitarth.in/#website",
  url: "https://digitarth.in",
  name: "Digitarth Foundation",
  publisher: { "@id": "https://digitarth.in/#organization" },
  inLanguage: ["en-IN", "hi-IN"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-lang="en"
      className={`${geistSans.variable} ${inter.variable} ${notoDeva.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
