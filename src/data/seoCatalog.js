import {
  getPortfolioDiscoveryTopics,
  getPortfolioFaqs,
  getPortfolioMetaKeywords,
} from "@/data/portfolioSeo";
import {
  brandAlternateNames,
  brandName,
  brandShort,
  organizationRef,
  siteUrl,
} from "@/data/site";

/** Deduplicate while preserving order. */
export function uniqueKeywords(list = []) {
  const seen = new Set();
  const out = [];
  for (const raw of list) {
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
}

/**
 * Service offerings for schema + keyword coverage.
 * Misspellings help match typed / voice search noise without changing brand copy.
 */
export const serviceOfferings = [
  {
    id: "website-development",
    name: "Website Development",
    description:
      "Fast, responsive, SEO-friendly websites and marketing sites built with modern frameworks.",
    url: `${siteUrl}/services`,
    keywords: [
      "website development",
      "web development company",
      "website development company India",
      "custom website development",
      "Next.js website development",
      "React website development",
    ],
    misspellings: [
      "web developement",
      "website developement",
      "web deveopment",
      "webisite development",
      "web develpment company",
    ],
  },
  {
    id: "mobile-apps",
    name: "Mobile App Development",
    description:
      "Native-quality Android and iOS apps with Flutter and modern mobile architecture.",
    url: `${siteUrl}/work/capabilities/mobile`,
    keywords: [
      "mobile app development",
      "Android app development",
      "iOS app development",
      "Flutter app development",
      "hire mobile app developers",
      "mobile application development company",
    ],
    misspellings: [
      "mobile app developement",
      "android app developement",
      "ios app developement",
      "fluter app development",
      "moblie app development",
    ],
  },
  {
    id: "ui-ux",
    name: "UI/UX Design",
    description:
      "Product design, wireframes, prototypes, and usable interfaces that convert.",
    url: `${siteUrl}/services`,
    keywords: [
      "UI UX design",
      "UI/UX design company",
      "product design agency",
      "website UI design",
      "mobile app UI design",
      "Figma design services",
    ],
    misspellings: [
      "UI UX desing",
      "UIUX design",
      "user experiance design",
      "ux ui design company",
    ],
  },
  {
    id: "ecommerce",
    name: "E-Commerce Development",
    description:
      "Shopify, WooCommerce, and custom commerce platforms with payments and inventory.",
    url: `${siteUrl}/work`,
    keywords: [
      "ecommerce development",
      "e-commerce website development",
      "Shopify development",
      "WooCommerce development",
      "online store development",
      "ecommerce app development",
    ],
    misspellings: [
      "ecomerce development",
      "e commerce developement",
      "shopify developement",
      "woocomerce development",
    ],
  },
  {
    id: "custom-software",
    name: "Custom Software Development",
    description:
      "CRM, ERP, portals, and business automation software tailored to your workflows.",
    url: `${siteUrl}/services`,
    keywords: [
      "custom software development",
      "software development company",
      "bespoke software development",
      "enterprise software development",
      "CRM development",
      "ERP software development",
      "business automation software",
    ],
    misspellings: [
      "custom softaware development",
      "softaware development company",
      "custom softwere development",
      "sofware development company",
      "custom softwre development",
    ],
  },
  {
    id: "saas",
    name: "SaaS Product Development",
    description:
      "Multi-tenant SaaS platforms, subscriptions, dashboards, and scalable product engineering.",
    url: `${siteUrl}/work`,
    keywords: [
      "SaaS development",
      "SaaS product development",
      "SaaS development company",
      "build a SaaS product",
      "multi tenant SaaS development",
    ],
    misspellings: [
      "SAAS developement",
      "saas developement company",
      "sas product development",
    ],
  },
  {
    id: "ai",
    name: "AI Solutions",
    description:
      "Chatbots, LLM features, document AI, and intelligent automation for real products.",
    url: `${siteUrl}/work/capabilities/ai`,
    keywords: [
      "AI solutions",
      "AI software development",
      "ChatGPT integration",
      "LLM app development",
      "AI chatbot development",
      "machine learning solutions",
      "generative AI development",
    ],
    misspellings: [
      "AI developement",
      "artifical intelligence solutions",
      "chatbot developement",
      "machien learning solutions",
    ],
  },
  {
    id: "cloud",
    name: "Cloud and DevOps",
    description:
      "AWS/Azure hosting, CI/CD, monitoring, migrations, and reliable cloud operations.",
    url: `${siteUrl}/services`,
    keywords: [
      "cloud solutions",
      "DevOps services",
      "AWS consulting",
      "Azure cloud services",
      "CI CD pipeline setup",
      "cloud migration services",
    ],
    misspellings: [
      "cloud soloutions",
      "dev ops services",
      "aws consultng",
      "cloud migraton",
    ],
  },
  {
    id: "seo",
    name: "SEO Services",
    description:
      "Technical SEO, content structure, and performance work that supports organic growth.",
    url: `${siteUrl}/services`,
    keywords: [
      "SEO services",
      "SEO company",
      "technical SEO",
      "search engine optimization",
      "SEO for websites",
    ],
    misspellings: [
      "SEO servces",
      "search engine optmization",
      "seo companey",
    ],
  },
  {
    id: "api",
    name: "API Integration",
    description:
      "REST and third-party integrations for payments, CRM, messaging, and automation.",
    url: `${siteUrl}/services`,
    keywords: [
      "API integration services",
      "payment gateway integration",
      "third party API integration",
      "REST API development",
    ],
    misspellings: [
      "API intergration",
      "api intergration services",
      "payment geteway integration",
    ],
  },
  {
    id: "security",
    name: "Cybersecurity",
    description:
      "Hardening, SSL, monitoring, and secure engineering practices for business apps.",
    url: `${siteUrl}/services`,
    keywords: [
      "cybersecurity services",
      "website security",
      "application security",
      "vulnerability assessment",
    ],
    misspellings: [
      "cyber security servces",
      "cybersecuity",
      "webiste security",
    ],
  },
  {
    id: "maintenance",
    name: "Website Maintenance",
    description:
      "Updates, backups, bug fixes, and ongoing support so production stays healthy.",
    url: `${siteUrl}/services`,
    keywords: [
      "website maintenance",
      "website support services",
      "website maintenance company",
      "ongoing website support",
    ],
    misspellings: [
      "website maintainance",
      "website maintanance",
      "webiste maintenance",
    ],
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    description:
      "Campaign support and growth channels that complement product and website delivery.",
    url: `${siteUrl}/services`,
    keywords: [
      "digital marketing services",
      "digital marketing company",
      "online marketing services",
    ],
    misspellings: [
      "digital marketting",
      "digtial marketing services",
    ],
  },
];

/** Geo / local discovery phrases. */
export const locationKeywords = [
  "IT company Noida",
  "software company Noida",
  "web development company Noida",
  "software development company India",
  "IT services company India",
  "software development company Delhi NCR",
  "web development company Delhi NCR",
  "hire developers India",
  "offshore software development company",
  "software company in Noida Sector 62",
  "best software company in Noida",
  "best IT company in Noida",
  "top web development company India",
];

/** Broad commercial intent — not claims of rankings, just matchable queries. */
export const intentKeywords = [
  "best IT services company",
  "best software development company",
  "best web development company",
  "best mobile app development company",
  "IT services company",
  "information technology services",
  "technology consulting company",
  "product engineering company",
  "digital solutions company",
  "hire software developers",
  "hire React developers",
  "hire Next.js developers",
  "hire Flutter developers",
  "dedicated development team",
  "outsource software development",
  "MVP development company",
  "startup software development",
  "enterprise software company",
  "fintech software development",
  "healthcare software development",
  "ecommerce software development",
];

/** Industry / problem phrases people actually type. */
export const industryKeywords = [
  "fintech app development",
  "healthcare SaaS development",
  "clinic management software",
  "real estate website development",
  "recruiting software development",
  "rewards platform development",
  "B2B SaaS development",
  "custom CRM development",
  "portal development company",
];

/**
 * Visible + schema FAQ covering brand typos, services, and hiring intent.
 * Keep answers factual — no fake awards or ratings.
 */
export const siteFaqs = [
  {
    q: "Is Webologix, Webologics, or Webology the same as Webologyx Technologies?",
    a: "Yes — people often misspell Webologyx as Webologix, Webologics, Webology, Webologex, or Webo Logix. The correct brand is Webologyx Technologies (webologyx.com), a product engineering and software development company.",
  },
  {
    q: "What IT and software services does Webologyx Technologies offer?",
    a: "Website and web app development, mobile apps (Android, iOS, Flutter), UI/UX design, e-commerce, custom software and SaaS, AI solutions, cloud and DevOps, API integrations, SEO, cybersecurity, website maintenance, and digital marketing support.",
  },
  {
    q: "Is Webologyx Technologies a good fit if I am searching for the best IT services company?",
    a: "If you need an end-to-end product team for web, mobile, AI, and cloud — not just staffed tickets — Webologyx Technologies is built for that. We ship real products for startups and enterprises from our Noida HQ with New York and London presence.",
  },
  {
    q: "Do you build mobile apps, websites, and custom software under one team?",
    a: "Yes. One squad can cover product design, website development, mobile app development, SaaS platforms, AI features, and cloud deployment so you are not juggling multiple vendors.",
  },
  {
    q: "Where is your software development company based?",
    a: "Webologyx Technologies is headquartered in Noida (Sector 62, Delhi NCR, India), with additional presence in New York (USA) and London (UK), serving clients worldwide.",
  },
  {
    q: "How do I hire developers or start a project with Webologyx Technologies?",
    a: "Use the contact form or book a 30-minute call. Share goals, timeline, and constraints — we recommend fixed scope, retainer, or a dedicated team, then kick off with a clear plan.",
  },
  {
    q: "Which industries do you develop software for?",
    a: "Fintech and banking, healthcare and clinic SaaS, e-commerce and rewards, real estate, recruiting, and B2B SaaS — plus cross-industry AI automation and platform modernization.",
  },
  ...getPortfolioFaqs(),
];

export function getBrandSeoKeywords() {
  return uniqueKeywords([brandName, brandShort, ...brandAlternateNames]);
}

export function getServiceSeoKeywords() {
  return uniqueKeywords(
    serviceOfferings.flatMap((service) => [
      service.name,
      ...service.keywords,
      ...service.misspellings,
    ])
  );
}

/** Compact set for <meta name="keywords"> and page metadata. */
export function getCoreSeoKeywords() {
  return uniqueKeywords([
    ...getBrandSeoKeywords(),
    ...intentKeywords.slice(0, 12),
    ...locationKeywords.slice(0, 8),
    ...serviceOfferings.flatMap((service) => service.keywords.slice(0, 3)),
    ...serviceOfferings.flatMap((service) => service.misspellings.slice(0, 2)),
    ...industryKeywords.slice(0, 6),
    ...getPortfolioMetaKeywords(),
  ]);
}

/** Broader set for Organization knowsAbout / discovery surfaces. */
export function getDiscoveryTopics() {
  return uniqueKeywords([
    ...serviceOfferings.map((service) => service.name),
    ...intentKeywords,
    ...locationKeywords,
    ...industryKeywords,
    ...getPortfolioDiscoveryTopics(),
    "Web development",
    "Mobile application development",
    "Artificial intelligence",
    "Cloud computing",
    "DevOps",
    "Product engineering",
    "Software development blog",
    "AI automation",
    "SEO for software companies",
  ]);
}

export function mergePageKeywords(...groups) {
  return uniqueKeywords(groups.flat());
}

export function buildOfferCatalogJsonLd() {
  return {
    "@type": "OfferCatalog",
    "@id": `${siteUrl}/#services`,
    name: `${brandName} IT and software services`,
    itemListElement: serviceOfferings.map((service, index) => ({
      "@type": "OfferCatalog",
      name: service.name,
      description: service.description,
      url: service.url,
      position: index + 1,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: organizationRef(),
            areaServed: ["IN", "US", "GB", "Worldwide"],
            serviceType: service.name,
            url: service.url,
          },
        },
      ],
    })),
  };
}

export function buildFaqPageJsonLd(faqs = siteFaqs, pageUrl = `${siteUrl}/`) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
