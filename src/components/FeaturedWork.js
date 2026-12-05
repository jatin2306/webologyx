import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolioProjects";
import { siteUrl } from "@/data/site";
import "./featured-work.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

/** Keep the first two flagships, then feature stronger portfolio picks. */
const featuredIds = [
  "first-rewards",
  "myclinicdesk",
  "shopwise",
  "propti",
  "siderina",
  "careadjustor",
  "tr-capital",
  "goldsky",
  "wasalt",
];

const featuredMeta = {
  "first-rewards": {
    category: "Loyalty & Rewards",
    description:
      "Earn, redeem, and shop with offers, gift cards, and brand partnerships.",
    result: "Earn & redeem",
    metric: "Enterprise",
    metricLabel: "Scale",
    points: [
      "Travel, shopping, gift cards, and offers",
      "Secure member portal and admin tooling",
    ],
    tags: ["FinTech", "Rewards"],
    image: "/images/portfolio/first-rewards-featured.jpg",
  },
  myclinicdesk: {
    category: "Health Tech · SaaS",
    description:
      "Clinic ops for Indian doctors — bookings, WhatsApp, records, and billing.",
    result: "Daily clinic ops",
    metric: "SaaS",
    metricLabel: "Model",
    points: [
      "Appointments and online booking",
      "WhatsApp reminders and billing",
    ],
    tags: ["SaaS", "Healthcare"],
    image: "/images/portfolio/myclinicdesk-featured.jpg",
  },
  shopwise: {
    category: "Rewards commerce",
    description:
      "Premium rewards marketplace for Amex cardmembers in GiftStacc.",
    result: "Higher conversion",
    metric: "Marketplace",
    metricLabel: "Type",
    points: [
      "Rewards shopping and checkout",
      "Partner catalogue integration",
    ],
    tags: ["E-commerce", "Rewards"],
    image: "/images/portfolio/shopwise-featured.jpg",
  },
  propti: {
    category: "Real Estate · 3D",
    description:
      "Property discovery with immersive previews and configuration for buyers.",
    result: "3D discovery",
    metric: "Web",
    metricLabel: "Surface",
    points: [
      "Immersive property previews",
      "Buyer and developer configuration tools",
    ],
    tags: ["Real Estate", "3D"],
    image: "/images/portfolio/propti-featured.jpg",
  },
  siderina: {
    category: "Health Tech · SaaS",
    description:
      "UK practice management — booking, consent, notes, and invoicing.",
    result: "UK-hosted",
    metric: "2FA + audit",
    metricLabel: "Compliance",
    points: [
      "Online booking and consent",
      "Locked notes with audit trail",
    ],
    tags: ["SaaS", "UK"],
    image: "/images/portfolio/siderina-featured.jpg",
  },
  careadjustor: {
    category: "Health Tech · SaaS",
    description:
      "GDPR-ready clinic software for chiropractors and physiotherapists.",
    result: "8 languages",
    metric: "EU hosted",
    metricLabel: "Footprint",
    points: [
      "Booking and practitioner calendar",
      "Encrypted records and invoicing",
    ],
    tags: ["SaaS", "GDPR"],
    image: "/images/portfolio/careadjustor-featured.jpg",
  },
  "tr-capital": {
    category: "Wealth & broking",
    description:
      "Investment and stock-broking platform for Motilal Oswal associate investors.",
    result: "18K+ investors",
    metric: "Since 1995",
    metricLabel: "Track record",
    points: ["Multi-product investor journeys", "Demat and trading platforms"],
    tags: ["FinTech", "Wealth"],
    image: "/images/portfolio/tr-capital-featured.jpg",
  },
  goldsky: {
    category: "Equestrian recruiting",
    description:
      "Recruitment platform connecting employers with equestrian talent.",
    result: "Hire & match",
    metric: "Web app",
    metricLabel: "Surface",
    points: ["Employer hiring flows", "Job matching for talent"],
    tags: ["Recruiting", "Web"],
    image: "/images/portfolio/goldsky-featured.jpg",
  },
  wasalt: {
    category: "Real estate",
    description:
      "Marketplace to buy, rent, or auction properties in Saudi Arabia.",
    result: "Buy & auction",
    metric: "KSA",
    metricLabel: "Market",
    points: ["Buy and rent properties", "Property auctions"],
    tags: ["Marketplace", "React"],
    image: "/images/portfolio/wasalt-featured.jpg",
  },
};

const projects = featuredIds
  .map((id, index) => {
    const project = portfolioProjects.find((entry) => entry.id === id);
    const meta = featuredMeta[id];
    if (!project || !meta) return null;
    return {
      index: String(index + 1).padStart(2, "0"),
      name: project.title,
      category: meta.category,
      description: meta.description,
      tags: meta.tags,
      result: meta.result,
      metric: meta.metric,
      metricLabel: meta.metricLabel,
      points: meta.points.slice(0, 2),
      href: `/work/case/${id}`,
      liveUrl: project.url?.startsWith("http") ? project.url : null,
      image: meta.image || project.imageSrc,
    };
  })
  .filter(Boolean);

export default function FeaturedWork() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured product work by Webologyx",
    description:
      "Selected Webologyx products across fintech, healthcare, commerce, recruiting, and real estate.",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.name,
      url: `${siteUrl}${project.href}`,
      description: project.description,
    })),
  };

  return (
    <section
      className={`work-feat ${wxSerif.variable}`}
      id="featured-work"
      aria-labelledby="featured-work-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <div className="work-feat-shell">
        <header className="work-feat-head">
          <div className="work-feat-copy">
            <p className="work-feat-pill">Featured work</p>
            <h2 id="featured-work-heading">
              Built for growth, <em>proven in numbers</em>
            </h2>
            <p className="work-feat-sub">
              Selected products from our portfolio — fintech, healthcare, AI,
              commerce, and real estate — designed, built, and shipped end to end.
            </p>
          </div>
          <Link href="/work" className="work-feat-btn">
            View all work
            <span className="work-feat-arrow" aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </span>
          </Link>
        </header>

        <div className="work-feat-list">
          {projects.map((project, index) => (
            <article
              key={`${project.index}-${project.name}`}
              className={`work-feat-row${index % 2 === 1 ? " is-flip" : ""}`}
              itemScope
              itemType="https://schema.org/CreativeWork"
            >
              <div className="work-feat-media">
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.category} product preview by Webologyx`}
                  width={1168}
                  height={560}
                  loading="lazy"
                  decoding="async"
                  itemProp="image"
                />
              </div>
              <div className="work-feat-body">
                <p className="work-feat-meta">
                  {project.index} / {project.category}
                </p>
                <h3 itemProp="name">{project.name}</h3>
                <p className="work-feat-desc" itemProp="description">
                  {project.description}
                </p>

                <ul className="work-feat-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="work-feat-foot">
                  <div className="work-feat-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="work-feat-actions">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        className="work-feat-live"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live
                        <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    ) : null}
                    <Link href={project.href} className="work-feat-link">
                      Case study
                      <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
