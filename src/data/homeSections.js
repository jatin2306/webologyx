import {
  getFeaturedProjectNames,
  getPortfolioCategories,
  getPortfolioIndustryLabels,
} from "@/data/portfolioSeo";

/** Homepage sections with indexable public URLs. */
export const homeSections = [
  {
    slug: "services",
    id: "services",
    label: "Services",
    title: "Software Development Services",
    description:
      "Webologyx Technologies builds web platforms, mobile apps, AI solutions, and cloud systems end to end for growing businesses.",
    keywords: [
      "software development services",
      "IT services company",
      "best IT services company",
      "web development company",
      "mobile app development company",
      "custom software development",
      "SaaS development",
      "AI solutions",
      "cloud devops",
      "UI UX design",
      "ecommerce development",
      "web developement",
      "softaware development company",
      "IT company Noida",
    ],
    summary:
      "One product team for design, engineering, AI, and cloud — built to ship fast without handing work across vendors.",
    points: [
      "Web platforms and SaaS products",
      "iOS and Android mobile apps",
      "AI features and automation",
      "Cloud, CI/CD, and DevOps",
    ],
  },
  {
    slug: "featured-work",
    id: "featured-work",
    label: "Featured work",
    title: "Featured Product Work",
    description:
      "Featured Webologyx Technologies builds across fintech, healthcare SaaS, rewards commerce, recruiting, and real estate — live products shipped end to end.",
    keywords: [
      "software portfolio",
      "product case studies",
      "fintech development",
      "healthcare software",
      "rewards platform development",
      "real estate marketplace",
      "SaaS product engineering",
      ...getFeaturedProjectNames(),
      ...getPortfolioCategories(),
      ...getPortfolioIndustryLabels(),
    ],
    summary:
      "Selected live products — First Rewards, clinic platforms, ShopWise, Propti, Goldsky, Wasalt, and more — designed, built, and shipped by Webologyx Technologies.",
    points: [
      "Enterprise rewards and commerce platforms",
      "Clinic and practice-management SaaS",
      "Recruiting and real-estate products",
      "Case studies with live product URLs",
    ],
  },
  {
    slug: "how-we-work",
    id: "how-we-work",
    label: "How we work",
    title: "How We Work",
    description:
      "Webologyx Technologies follows a clear collaborative process from discovery to launch and ongoing support.",
    keywords: [
      "software development process",
      "agile product delivery",
      "discover design build launch",
    ],
    summary:
      "A proven, flexible approach that keeps you involved and confident from first workshop to production support.",
    points: [
      "Discover goals and constraints",
      "Design for real users",
      "Build secure, high-performance systems",
      "Launch, support, and improve",
    ],
  },
  {
    slug: "tech-stack",
    id: "tech-stack",
    label: "Tech stack",
    title: "Our Tech Stack",
    description:
      "Webologyx Technologies adapts to your setup — existing stacks, greenfield builds, and mixed or legacy systems.",
    keywords: [
      "tech stack",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "software architecture",
    ],
    summary:
      "We work with the tools you already use, recommend a fit-for-purpose stack when you start fresh, and connect new features to legacy systems step by step.",
    points: [
      "Join your existing stack",
      "Recommend modern tools for new builds",
      "Integrate APIs, GraphQL, and Docker",
      "Next.js, Node.js, PostgreSQL, AWS and more",
    ],
  },
  {
    slug: "clients",
    id: "testimonials",
    label: "Clients",
    title: "Client Testimonials",
    description:
      "Notes from recent Webologyx Technologies work with clients across the US and Europe in web, mobile, AI, and IoT.",
    keywords: [
      "client testimonials",
      "software development reviews",
      "Webologyx Technologies clients",
    ],
    summary:
      "Feedback from recent product engagements spanning web development, mobile apps, AI solutions, and IoT systems.",
    points: [
      "US and Europe project delivery",
      "Web, mobile, AI, and IoT work",
      "Practical support after launch",
      "Clear communication across time zones",
    ],
  },
  {
    slug: "engagement",
    id: "engagement",
    label: "Engagement",
    title: "Engagement Models",
    description:
      "Choose fixed price, monthly retainer, or a dedicated team — from fixed scope to fully flexible delivery.",
    keywords: [
      "fixed price software development",
      "dedicated development team",
      "monthly retainer",
      "engagement models",
      "hire software developers",
      "outsource software development",
      "offshore software development company",
    ],
    summary:
      "Pick the point on the line that matches how your project works: predictable budget, steady support, or a flexible dedicated team.",
    points: [
      "Fixed price for defined scope",
      "Monthly retainer for ongoing improvements",
      "Dedicated team for shifting priorities",
      "Clear commercial fit before build starts",
    ],
  },
  {
    slug: "faq",
    id: "faq",
    label: "FAQ",
    title: "IT Services and Software Development FAQ",
    description:
      "Answers about Webologyx Technologies services, brand name spellings (Webologix, Webologics), hiring developers, and IT software work from Noida.",
    keywords: [
      "Webologyx FAQ",
      "Webologix",
      "Webologics",
      "best IT services company",
      "software development company FAQ",
      "hire developers India",
      "IT company Noida",
    ],
    summary:
      "Straight answers on services, misspellings of the brand name, engagement, and how to start a project with Webologyx Technologies.",
    points: [
      "Brand spelling variants and correct name",
      "Full IT and software service list",
      "Where the company is based",
      "How to hire a team or start a project",
    ],
  },
];

export function getHomeSection(slug) {
  return homeSections.find((section) => section.slug === slug) || null;
}

export function getHomeSectionSlugs() {
  return homeSections.map((section) => section.slug);
}
