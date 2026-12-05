import { portfolioProjects } from "./portfolioProjects";

/** Extra case-study fields keyed by portfolio project id. */
const caseStudyExtras = {
  "first-rewards": {
    headline: "A banking rewards platform, live for high-traffic members",
    lead: "IDFC needed a secure loyalty portal. We shipped member dashboards, catalogues, and admin tooling built for banking-grade scale.",
    industry: "Banking & Fintech",
    timeline: "16 weeks",
    team: "1 PM, 4 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Members served", value: "High volume" },
      { label: "Reporting", value: "42% faster" },
      { label: "Surface", value: "Web portal" },
    ],
    results: [
      { value: "+42%", label: "Faster reporting for finance and ops teams." },
      { value: "Secure", label: "Banking-grade access, campaigns, and integrations." },
      { value: "1 portal", label: "Earn, track, and redeem in a single member experience." },
    ],
    challenge: [
      "The bank needed a loyalty experience that could handle high traffic without feeling like a bolted-on microsite.",
      "The goal was a secure member portal with clear redemption paths and admin tools the internal team could run every day.",
    ],
    solution:
      "We designed and engineered the full rewards platform — member dashboards, catalogues, campaign admin, and secure API integrations — so customers could earn and redeem without leaving a trusted banking experience.",
    features: [
      {
        title: "Member dashboard",
        text: "Balances, history, and redemption status in one clear view.",
      },
      {
        title: "Rewards catalogue",
        text: "Browseable offers and rewards with campaign-ready admin controls.",
      },
      {
        title: "Secure integrations",
        text: "Banking-grade APIs for identity, ledger, and campaign systems.",
      },
      {
        title: "Ops tooling",
        text: "Admin workflows for campaigns, catalogues, and support teams.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 3",
        text: "Workshops with product and ops, a written scope, and a prioritised backlog.",
      },
      {
        title: "Design and prototype, weeks 4 to 6",
        text: "Member journeys and admin flows tested before heavy engineering.",
      },
      {
        title: "Build and QA, weeks 7 to 14",
        text: "Weekly demos, security reviews, and staged rollouts.",
      },
      {
        title: "Launch and support, weeks 15 to 16",
        text: "Go-live, monitoring, and handoff to the bank’s ops team.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Redis"],
    quote: {
      text: "The portal felt like part of the bank — fast, clear, and ready for real member volume.",
      name: "Product stakeholder",
      role: "Rewards programme, IDFC",
    },
  },
  altuwell: {
    displayName: "Sideria",
    headline: "A clinic management app patients and staff can actually use",
    lead: "The clinic needed bookings and records in one place. We shipped a mobile-first product for day-to-day care ops.",
    industry: "Healthcare",
    timeline: "14 weeks",
    team: "1 PM, 3 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Patients", value: "30k+" },
      { label: "Platforms", value: "iOS + Android" },
      { label: "Focus", value: "Clinic ops" },
    ],
    results: [
      { value: "30k+", label: "Patients onboarded onto the shared care product." },
      { value: "1 app", label: "Booking, records, and reminders without spreadsheet chaos." },
      { value: "Daily use", label: "Built for the clinic floor, not a slide deck." },
    ],
    challenge: [
      "Clinics were juggling bookings, notes, and follow-ups across tools that did not talk to each other.",
      "They needed a product families and staff could open every day without training overhead.",
    ],
    solution:
      "We built the app end-to-end: care profiles, shared journals, medication reminders, lab tracking, and access rules so the care circle stays aligned.",
    features: [
      {
        title: "Appointment booking",
        text: "Schedules and reminders that keep patients and staff in sync.",
      },
      {
        title: "Patient records",
        text: "Visit history and notes where the care team expects them.",
      },
      {
        title: "Medication tracking",
        text: "Reminders with clear ownership of who gave each dose.",
      },
      {
        title: "Care circle access",
        text: "Invite family and staff with per-person permissions.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 2",
        text: "Interviews with clinicians and caregivers, then a focused MVP backlog.",
      },
      {
        title: "Design and prototype, weeks 3 to 5",
        text: "Clickable flows tested with real clinic workflows.",
      },
      {
        title: "Build and QA, weeks 6 to 12",
        text: "Sprint demos, device testing, and staged releases.",
      },
      {
        title: "Launch and support, weeks 13 to 14",
        text: "App store release, training, and early monitoring.",
      },
    ],
    stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    quote: {
      text: "We finally have one place for bookings and records — the team uses it every day.",
      name: "Clinic lead",
      role: "Operations",
    },
  },
  shopwise: {
    headline: "A gift card and rewards marketplace built to convert",
    lead: "American Express needed a polished rewards commerce experience. We shipped discovery, checkout, and catalogue flows that members actually complete.",
    industry: "E-commerce & Rewards",
    timeline: "12 weeks",
    team: "1 PM, 3 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Conversion lift", value: "+38%" },
      { label: "Surface", value: "Mobile-first" },
      { label: "Focus", value: "Checkout" },
    ],
    results: [
      { value: "+38%", label: "Higher conversions on the rewards shopping path." },
      { value: "Faster", label: "Product discovery to checkout without friction." },
      { value: "Catalogue", label: "Partner offers presented in a clear member experience." },
    ],
    challenge: [
      "Members were dropping out between browsing rewards and completing redemption.",
      "The business needed a commerce surface that felt premium and still moved quickly on mobile.",
    ],
    solution:
      "We built the storefront, checkout, and partner catalogue UI — tuned for conversion, mobile browsing, and seamless rewards redemption.",
    features: [
      {
        title: "Gift card catalogue",
        text: "Browseable offers with clear categories and reward context.",
      },
      {
        title: "Offers and rewards",
        text: "Campaign-ready surfaces that keep members in the loop.",
      },
      {
        title: "Checkout flows",
        text: "Mobile-first purchase and redemption without dead ends.",
      },
      {
        title: "Partner catalogue",
        text: "Integrated partner inventory presented as one storefront.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 2",
        text: "Funnel review, conversion goals, and a prioritised backlog.",
      },
      {
        title: "Design and prototype, weeks 3 to 4",
        text: "Mobile journeys tested before engineering locked the path.",
      },
      {
        title: "Build and QA, weeks 5 to 10",
        text: "Weekly demos, catalogue integration, and checkout hardening.",
      },
      {
        title: "Launch and support, weeks 11 to 12",
        text: "Go-live, monitoring, and conversion follow-up.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    quote: {
      text: "The shopping path finally feels as polished as the brand — and it converts.",
      name: "Programme lead",
      role: "Rewards commerce",
    },
  },
  stillra: {
    headline: "An AI companion for type 1 diabetes, built for daily life",
    lead: "Stillra needed calm CGM insights and clinic-ready briefs. We shipped the mobile product end-to-end with integrations and encrypted EU hosting.",
    industry: "Health Tech · AI",
    timeline: "16 weeks",
    team: "1 PM, 3 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "CGM links", value: "Dexcom + Libre" },
      { label: "Hosting", value: "EU encrypted" },
      { label: "Surface", value: "Mobile app" },
    ],
    results: [
      { value: "Live CGM", label: "Readings, reports, and smart alarm filtering in one app." },
      { value: "AI briefs", label: "Morning, evening, and weekly summaries patients can use." },
      { value: "Clinic ready", label: "A one-page doctor brief from two weeks of real life." },
    ],
    challenge: [
      "People with type 1 diabetes were drowning in alarms and fragmented glucose data.",
      "The product needed to feel calm, private, and useful both at home and in clinic visits.",
    ],
    solution:
      "We built the mobile app end-to-end: CGM integrations, glucose timelines, smart alarms, AI companion chat, meal analysis, caregiver sharing, and EU-hosted encrypted storage.",
    features: [
      {
        title: "CGM integrations",
        text: "Dexcom and FreeStyle Libre readings in a clear timeline.",
      },
      {
        title: "AI companion",
        text: "Daily and weekly briefs that turn noise into next steps.",
      },
      {
        title: "Smart alarms",
        text: "Filtering and sleep mode so alerts stay useful.",
      },
      {
        title: "Doctor brief",
        text: "A one-page clinic summary from recent everyday data.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 3",
        text: "Clinical and patient interviews, privacy constraints, MVP scope.",
      },
      {
        title: "Design and prototype, weeks 4 to 6",
        text: "Calm mobile flows tested with real CGM scenarios.",
      },
      {
        title: "Build and QA, weeks 7 to 14",
        text: "Integrations, AI briefs, security review, and staged builds.",
      },
      {
        title: "Launch and support, weeks 15 to 16",
        text: "Release, monitoring, and early caregiver feedback loops.",
      },
    ],
    stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "AWS", "OpenAI API"],
    quote: {
      text: "It turns everyday glucose noise into something I can act on — and take to clinic.",
      name: "Early user",
      role: "Type 1 diabetes",
    },
  },
  myclinicdesk: {
    headline: "Clinic software Indian doctors can run every day",
    lead: "MyClinicDesk needed affordable clinic ops in one product. We shipped booking, WhatsApp reminders, records, and billing end-to-end.",
    industry: "Health Tech · SaaS",
    timeline: "12 weeks",
    team: "1 PM, 3 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Price point", value: "₹499/mo" },
      { label: "Channels", value: "Web + WhatsApp" },
      { label: "Focus", value: "Clinic ops" },
    ],
    results: [
      { value: "All-in-one", label: "Booking, records, billing, and reminders in one SaaS." },
      { value: "WhatsApp", label: "Confirmations, prescriptions, and dues where patients already are." },
      { value: "Daily use", label: "Built for small clinics, not enterprise paperwork." },
    ],
    challenge: [
      "Small clinics were paying for tools they barely used, while still chasing patients on WhatsApp and paper.",
      "They needed an affordable product that covered registration, booking, records, and billing without a heavy IT team.",
    ],
    solution:
      "We built the product end-to-end: QR registration, public booking, WhatsApp automation, visit records, billing, staff permissions, and subscription plans.",
    features: [
      {
        title: "Online booking",
        text: "Public booking pages with WhatsApp confirmations and reminders.",
      },
      {
        title: "Patient records",
        text: "Visit-wise notes, prescriptions, and history in one place.",
      },
      {
        title: "Billing and dues",
        text: "Invoices and outstanding balances that staff can track quickly.",
      },
      {
        title: "Staff permissions",
        text: "Role-based access for reception, doctors, and admin.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 2",
        text: "Clinic interviews, pricing constraints, and MVP scope.",
      },
      {
        title: "Design and prototype, weeks 3 to 4",
        text: "Reception and doctor flows tested before build.",
      },
      {
        title: "Build and QA, weeks 5 to 10",
        text: "WhatsApp automation, billing, and weekly demos.",
      },
      {
        title: "Launch and support, weeks 11 to 12",
        text: "Go-live, onboarding, and early clinic support.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS", "WhatsApp API"],
    quote: {
      text: "We stopped juggling WhatsApp chats and notebooks — the clinic runs from one place.",
      name: "Clinic owner",
      role: "MyClinicDesk customer",
    },
  },
  goldsky: {
    headline: "An AI recruiting marketplace for the equestrian industry",
    lead: "Goldsky needed faster, better hiring matches. We shipped employer and rider flows with smart ranking and automated notifications.",
    industry: "AI · Marketplace",
    timeline: "14 weeks",
    team: "1 PM, 3 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Matching", value: "Top-3 AI" },
      { label: "Plans", value: "Gold + Concierge" },
      { label: "Surface", value: "Web platform" },
    ],
    results: [
      { value: "Top-3", label: "AI ranking that shortens hiring shortlists." },
      { value: "Faster", label: "From job post to shortlist without spreadsheet chaos." },
      { value: "Growth", label: "Referral and founding-member flows built in." },
    ],
    challenge: [
      "Stables and riders were hiring through fragmented channels with high turnover.",
      "They needed matching that understood skills and personality, not just keyword filters.",
    ],
    solution:
      "We built onboarding, job posts, AI top-3 matching, notifications, tiered hiring plans, and referral automation from post to hire.",
    features: [
      {
        title: "AI matching",
        text: "Personality and skills ranking with a clear top-3 shortlist.",
      },
      {
        title: "Employer workflows",
        text: "Job posts, candidates, and plan tiers in one hiring path.",
      },
      {
        title: "Rider profiles",
        text: "Skills and availability presented for better matches.",
      },
      {
        title: "Referrals",
        text: "Refer & Ride growth loops wired into the product.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 2",
        text: "Hiring interviews, matching criteria, and MVP scope.",
      },
      {
        title: "Design and prototype, weeks 3 to 5",
        text: "Employer and rider journeys validated before build.",
      },
      {
        title: "Build and QA, weeks 6 to 12",
        text: "Matching engine, plans, notifications, weekly demos.",
      },
      {
        title: "Launch and support, weeks 13 to 14",
        text: "Go-live, founding-member rollout, and monitoring.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS", "OpenAI API"],
    quote: {
      text: "Shortlists finally feel relevant — we spend time interviewing, not sorting.",
      name: "Hiring lead",
      role: "Equestrian recruiting",
    },
  },
  wasalt: {
    headline: "A property marketplace built for discovery and leads",
    lead: "Wasalt needed faster paths from browse to contact. We shipped search, listing, and lead flows for a high-traffic real estate marketplace.",
    industry: "Real estate",
    timeline: "12 weeks",
    team: "1 PM, 3 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Focus", value: "Discovery" },
      { label: "Traffic", value: "High volume" },
      { label: "Surface", value: "Marketplace" },
    ],
    results: [
      { value: "Faster", label: "Property discovery from search to contact." },
      { value: "Clearer", label: "Listing and lead capture without dead ends." },
      { value: "Scale", label: "Front-end patterns ready for marketplace traffic." },
    ],
    challenge: [
      "Buyers were bouncing before they reached sellers, and lead quality was inconsistent.",
      "The marketplace needed discovery UX that stayed fast under real traffic.",
    ],
    solution:
      "We delivered marketplace UX and scalable front-end patterns for search, listings, and lead capture — so buyers move from browse to contact with less friction.",
    features: [
      {
        title: "Property search",
        text: "Filters and results tuned for high-traffic browsing.",
      },
      {
        title: "Listing pages",
        text: "Clear property detail that keeps buyers moving forward.",
      },
      {
        title: "Lead capture",
        text: "Contact flows that convert interest into seller leads.",
      },
      {
        title: "Seller journeys",
        text: "Paths that help sellers respond without losing context.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 2",
        text: "Funnel review, traffic constraints, and backlog.",
      },
      {
        title: "Design and prototype, weeks 3 to 4",
        text: "Search and listing flows tested with real scenarios.",
      },
      {
        title: "Build and QA, weeks 5 to 10",
        text: "Front-end delivery, performance checks, weekly demos.",
      },
      {
        title: "Launch and support, weeks 11 to 12",
        text: "Release, monitoring, and conversion follow-up.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    quote: {
      text: "Discovery feels lighter — buyers get to contact without fighting the UI.",
      name: "Marketplace lead",
      role: "Wasalt",
    },
  },
  "tr-capital": {
    headline: "A wealth and broking platform that converts interest into advice",
    lead: "TR Capital needed a site that explained products and captured investor intent. We shipped services, education, and lead funnels aligned to regulated workflows.",
    industry: "Fintech · Wealth",
    timeline: "10 weeks",
    team: "1 PM, 2 developers, 1 designer, 1 QA",
    heroStats: [
      { label: "Investors", value: "18K+" },
      { label: "Focus", value: "Lead to advisor" },
      { label: "Surface", value: "Web platform" },
    ],
    results: [
      { value: "Clearer", label: "Multi-product investor journeys without confusion." },
      { value: "Leads", label: "Demat and contact funnels ready for advisors." },
      { value: "Trust", label: "Platform and compliance content in the right places." },
    ],
    challenge: [
      "Prospective investors could not see the full service mix or start a conversation cleanly.",
      "The firm needed a conversion-ready site that still respected regulated broking workflows.",
    ],
    solution:
      "We designed and built the marketing and conversion experience — service catalogues, education, RIISE app highlights, strategy builder messaging, and lead capture.",
    features: [
      {
        title: "Service catalogue",
        text: "Equity, mutual funds, PMS, F&O, and more in clear journeys.",
      },
      {
        title: "Lead funnels",
        text: "Demat and contact forms that hand off to advisors.",
      },
      {
        title: "Platform showcase",
        text: "RIISE app and strategy builder presented with trust cues.",
      },
      {
        title: "Investor education",
        text: "Content that supports decisions without drowning the CTA.",
      },
    ],
    process: [
      {
        title: "Discovery and scoping, weeks 1 to 2",
        text: "Stakeholder workshops, compliance constraints, backlog.",
      },
      {
        title: "Design and prototype, weeks 3 to 4",
        text: "Investor journeys and lead forms validated early.",
      },
      {
        title: "Build and QA, weeks 5 to 8",
        text: "Site build, form wiring, content structure, demos.",
      },
      {
        title: "Launch and support, weeks 9 to 10",
        text: "Go-live, analytics checks, and advisor handoff.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "AWS"],
    quote: {
      text: "Investors understand what we offer — and we get cleaner conversations from the site.",
      name: "Business lead",
      role: "TR Capital",
    },
  },
};

function buildCaseStudy(project) {
  const extras = caseStudyExtras[project.id];
  if (!extras) return null;

  return {
    slug: project.id,
    title: extras.displayName || project.title,
    client: project.client || extras.displayName || project.title,
    category: project.category,
    tags: project.tags || [],
    image: project.imageSrc,
    url: project.url,
    ...extras,
  };
}

export const caseStudies = portfolioProjects
  .map(buildCaseStudy)
  .filter(Boolean);

export function getCaseStudy(slug) {
  return caseStudies.find((study) => study.slug === slug) || null;
}

export function getCaseStudySlugs() {
  return caseStudies.map((study) => study.slug);
}

export function getNextCaseStudy(slug) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  if (index < 0) return caseStudies[0] || null;
  return caseStudies[(index + 1) % caseStudies.length];
}
