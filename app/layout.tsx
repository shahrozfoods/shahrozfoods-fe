import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const siteUrl = "https://shahrozfoods.com.pk";
const complaintsEmail = "Complaints@shahrozfoods.com.pk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bottle Juice & Tasty Treats",
    template: "%s | Bottle Juice & Tasty Treats",
  },
  description:
    "A minimal, search-friendly food website focused on bottled juice and tasty treats, with clean server-rendered pages and contact information for customer inquiries.",
  applicationName: "Bottle Juice & Tasty Treats",
  keywords: [
    "bottle juice",
    "tasty treats",
    "food products Pakistan",
    "juice brand",
    "snack products",
    "shahrozfoods.com.pk",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bottle Juice & Tasty Treats",
    description:
      "Fresh bottled juice and tasty treats presented through a refined, fast, SEO-ready website.",
    url: siteUrl,
    siteName: "Bottle Juice & Tasty Treats",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bottle Juice & Tasty Treats",
    description:
      "Fresh bottled juice and tasty treats presented through a refined, fast, SEO-ready website.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "food",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bottle Juice & Tasty Treats",
    url: siteUrl,
    logo: `${siteUrl}/logo-mark.svg`,
    email: complaintsEmail,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: complaintsEmail,
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
  };

  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <div className="page-noise" />
        <div className="top-glow top-glow-left" />
        <div className="top-glow top-glow-right" />
        <div className="page-shell">
          <header className="site-header">
            <div className="container nav-wrap">
              <Link href="/" className="brand" aria-label="Homepage">
                <span className="brand-mark">SF</span>
                <span className="brand-copy">
                  <strong>Bottle Juice</strong>
                  <small>&amp; Tasty Treats</small>
                </span>
              </Link>
              <nav className="site-nav" aria-label="Main navigation">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main className="main-content">{children}</main>
          <footer className="site-footer">
            <div className="container footer-wrap">
              <div className="footer-intro">
                <p className="footer-title">Bottle Juice &amp; Tasty Treats</p>
                <p className="footer-copy">
                  A clean digital storefront built around bright flavor, easy
                  browsing, and search-friendly performance.
                </p>
              </div>
              <div className="footer-links">
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <a href={`mailto:${complaintsEmail}`}>{complaintsEmail}</a>
              </div>
            </div>
          </footer>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
