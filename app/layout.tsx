import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MicrosoftClarity from "@/components/MicrosoftClarity";

// The font file is part of the repo, so a build does not depend on Google's font server.
// Geist, Latin letters only, SIL Open Font License (app/fonts/OFL.txt).
const geistSans = localFont({
  src: "./fonts/geist-latin-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Qzenta | Business Technology, Software & Automation",
    template: "%s | Qzenta",
  },
  description:
    "Websites, hosting, domains and workflow automation for growing businesses in South Africa. Accounting and payroll software in development.",
  metadataBase: new URL("https://www.qzenta.com"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://www.qzenta.com",
    siteName: "Qzenta",
    description:
      "Business technology, software and automation. quietly excellent.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Qzenta (Pty) Ltd",
  url: "https://www.qzenta.com",
  sameAs: ["https://github.com/qzenta"],
  logo: "https://www.qzenta.com/brand/logo-horizontal.svg",
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@qzenta.com",
    contactType: "customer service",
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "Gauteng",
    addressCountry: "ZA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={geistSans.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="bg-white text-slate-900 antialiased flex flex-col min-h-screen font-sans">
        <GoogleAnalytics />
        <MicrosoftClarity />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-onyx-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
