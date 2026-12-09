import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import CertificationsBar from "../components/CertificationsBar";
import Footer from "../components/Footer";
import CookieConsent from "../components/CookieConsent";
import AnalyticsGate from "../components/AnalyticsGate";
import DeferredLeadCapture from "../components/DeferredLeadCapture";
import TawkToChat from "../components/TawkToChat";
import DeployWatch from "../components/DeployWatch";
import { homeSections } from "@/data/homeSections";
import {
  buildOfferCatalogJsonLd,
  getCoreSeoKeywords,
  getDiscoveryTopics,
} from "@/data/seoCatalog";
import {
  brandAlternateNames,
  brandName,
  brandShort,
  contactEmail,
  siteUrl,
  socialLinks,
} from "@/data/site";
import { defaultOgImage } from "@/lib/seo";

// Single family for body + UI — avoids an extra render-blocking font file (Inter).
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
    "Webologyx Technologies is a technology and software development company for custom web development, mobile apps, UI/UX, SaaS, AI, cloud, and IT services — also found when searching Webologix or Webologics.",
  keywords: getCoreSeoKeywords(),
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
  const offerCatalog = buildOfferCatalogJsonLd();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteUrl}/#organization`,
        name: brandName,
        alternateName: [brandShort, ...brandAlternateNames],
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/logo-wordmark.png`,
          width: 560,
          height: 96,
        },
        image: `${siteUrl}/images/logo-wordmark.png`,
        description:
          "Webologyx Technologies is a product engineering and IT services company for custom software, web development, mobile apps, UI/UX, SaaS, AI, and cloud. Founded in 2015 by Neeraj Singh. Also searched as Webologix, Webologics, Webology, and Webologex.",
        slogan: "Product engineering for startups and enterprises.",
        foundingDate: "2015",
        founder: {
          "@type": "Person",
          name: "Neeraj Singh",
          jobTitle: "Founder & CEO",
        },
        email: contactEmail,
        telephone: "+91-9205210930",
        sameAs: socialLinks,
        knowsAbout: getDiscoveryTopics(),
        areaServed: ["IN", "US", "GB", "Worldwide"],
        serviceType: [
          "Software development",
          "IT services",
          "Web development",
          "Mobile app development",
          "AI solutions",
          "Cloud and DevOps",
        ],
        hasOfferCatalog: { "@id": `${siteUrl}/#services` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Noida One, B-8, Block B, Industrial Area, Sector 62",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          postalCode: "201309",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-9205210930",
            contactType: "sales",
            email: contactEmail,
            areaServed: "Worldwide",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-9205210930",
            contactType: "customer service",
            email: contactEmail,
            areaServed: "Worldwide",
            availableLanguage: ["English", "Hindi"],
          },
        ],
      },
      offerCatalog,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: brandName,
        alternateName: [brandShort, ...brandAlternateNames],
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-IN",
        hasPart: [
          { "@type": "WebPage", name: "Home", url: `${siteUrl}/` },
          { "@type": "WebPage", name: "About us", url: `${siteUrl}/about-us` },
          { "@type": "WebPage", name: "Work", url: `${siteUrl}/work` },
          { "@type": "WebPage", name: "Blogs", url: `${siteUrl}/blog` },
          { "@type": "WebPage", name: "Contact", url: `${siteUrl}/contact-us` },
          { "@type": "WebPage", name: "Book a call", url: `${siteUrl}/book-a-call` },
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
    <html lang="en" className={plusJakarta.variable}>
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

        <div className="site-chrome-bottom relative z-20 isolate">
          <CertificationsBar />
          <Footer />
        </div>

        <CookieConsent />
        <DeferredLeadCapture />
        <AnalyticsGate />
        <TawkToChat />
        <DeployWatch />
      </body>
    </html>
  );
}
