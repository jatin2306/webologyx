import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import CertificationsBar from "../components/CertificationsBar";
import Footer from "../components/Footer";
import CookieConsent from "../components/CookieConsent";
import AnalyticsGate from "../components/AnalyticsGate";
import LeadCaptureModal from "../components/LeadCaptureModal";
import TawkToChat from "../components/TawkToChat";
import DeployWatch from "../components/DeployWatch";
import { homeSections } from "@/data/homeSections";
import { brandName, brandShort, contactEmail, siteUrl, socialLinks } from "@/data/site";
import { defaultOgImage } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brandName} | Technology & Software Development Company`,
    template: `%s | ${brandName}`,
  },
  description:
    "Webologyx Technologies is a technology and software development company delivering custom web development, mobile applications, UI/UX design, SaaS platforms and digital solutions.",
  keywords: [
    brandName,
    brandShort,
    "Webologyx Technologies company",
    "Webologyx Technologies software development",
    "web development company",
    "custom software development",
    "mobile app development",
    "SaaS development",
    "UI UX design",
  ],
  applicationName: brandName,
  authors: [{ name: brandName, url: siteUrl }],
  creator: brandName,
  publisher: brandName,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: brandName,
    title: `${brandName} | Technology & Software Development Company`,
    description:
      "Building digital products, scalable software and modern web experiences with Webologyx Technologies.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandName} | Technology & Software Development Company`,
    description:
      "Custom software, web development and digital solutions from Webologyx Technologies.",
    images: [`${siteUrl}${defaultOgImage.url}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: brandName,
        alternateName: [brandShort, "WebologyX"],
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/logo-wordmark.png`,
          width: 901,
          height: 155,
        },
        image: `${siteUrl}/images/logo-wordmark.png`,
        description:
          "Webologyx Technologies is a product engineering company providing software development and digital solutions.",
        slogan: "Product engineering for startups and enterprises.",
        email: contactEmail,
        telephone: "+91-9205210930",
        sameAs: socialLinks,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Noida One, B-8, Block B, Industrial Area, Sector 62",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          postalCode: "201309",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9205210930",
          contactType: "customer service",
          email: contactEmail,
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: brandName,
        alternateName: [brandShort, "WebologyX"],
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en",
        hasPart: [
          { "@type": "WebPage", name: "Home", url: `${siteUrl}/` },
          { "@type": "WebPage", name: "About us", url: `${siteUrl}/about-us` },
          { "@type": "WebPage", name: "Work", url: `${siteUrl}/work` },
          { "@type": "WebPage", name: "Contact", url: `${siteUrl}/contact-us` },
          ...homeSections.map((section) => ({
            "@type": "WebPage",
            name: section.title,
            url: `${siteUrl}/${section.slug}`,
          })),
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
        <body className="bg-[var(--color-light)] text-[var(--color-text)] antialiased overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <a href="#content" className="skip-to-content">
          Skip to main content
        </a>

        <Navbar />

        <main id="content" tabIndex={-1} className="relative z-0 w-full overflow-x-clip">
          {children}
        </main>

        <div className="relative z-20 isolate">
          <CertificationsBar />
          <Footer />
        </div>

        <CookieConsent />
        <LeadCaptureModal />
        <AnalyticsGate />
        <TawkToChat />
        <DeployWatch />
      </body>
    </html>
  );
}
