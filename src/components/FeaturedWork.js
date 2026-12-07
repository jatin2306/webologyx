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
      "A rewards ecosystem to earn, redeem, and shop with exclusive offers, gift cards, and brand partnerships at enterprise scale.",
    points: [
      "Travel, shopping, gift cards, and offers",
      "Brand partnerships and reward catalogues",
      "Secure member portal and admin tooling",
    ],
    tags: ["FinTech", "Rewards", "Enterprise"],
    image: "/images/portfolio/first-rewards-featured.jpg",
  },
  myclinicdesk: {
    category: "Health Tech · SaaS",
    description:
      "Clinic management for Indian doctors — bookings, WhatsApp reminders, patient records, billing, and reports in one product.",
    points: [
      "Appointments and online booking",
      "WhatsApp reminders and prescriptions",
      "Billing, staff logins, and reports",
    ],
    tags: ["SaaS", "Healthcare", "Automation"],
    image: "/images/portfolio/myclinicdesk-featured.jpg",
  },
  shopwise: {
    category: "Rewards commerce",
    description:
      "Premium shopping and rewards marketplace for American Express cardmembers inside the GiftStacc ecosystem.",
    points: [
      "Rewards shopping marketplace",
      "Product discovery and checkout",
      "Partner catalogue integration",
    ],
    tags: ["E-commerce", "Rewards", "Enterprise"],
    image: "/images/portfolio/shopwise-featured.jpg",
  },
  propti: {
    category: "Real Estate · 3D",
    description:
      "Digital real-estate sales platform with project sites, unit selection, virtual viewings, and sales insights for developers.",
    points: [
      "Immersive property previews",
      "Unit selection and project sites",
      "Buyer and developer configuration tools",
    ],
    tags: ["Real Estate", "3D", "Web"],
    image: "/images/portfolio/propti-featured.jpg",
  },
  siderina: {
    category: "Health Tech · SaaS",
    description:
      "UK practice management for small clinics — booking, consent, diary, clinical notes, and invoicing in one patient record.",
    points: [
      "Online booking and consent forms",
      "Locked clinical notes with audit trail",
      "Invoicing and UK data hosting",
    ],
    tags: ["SaaS", "Healthcare", "UK"],
    image: "/images/portfolio/siderina-featured.jpg",
  },
  careadjustor: {
    category: "Health Tech · SaaS",
    description:
      "GDPR-ready clinic software for chiropractors and physiotherapists — booking, records, invoicing, and reporting in eight languages.",
    points: [
      "Online booking and practitioner calendar",
      "Encrypted patient records and invoicing",
      "GDPR-compliant EU hosting",
    ],
    tags: ["SaaS", "Healthcare", "GDPR"],
    image: "/images/portfolio/careadjustor-featured.jpg",
  },
  "tr-capital": {
    category: "Wealth & broking",
    description:
      "Full-service investment and stock-broking experience for a Motilal Oswal associate serving investors since 1995.",
    points: [
      "Multi-product investor journeys",
      "Demat lead forms and contact funnels",
      "Platform showcase for digital trading",
    ],
    tags: ["FinTech", "Wealth", "Web"],
    image: "/images/portfolio/tr-capital-featured.jpg",
  },
  goldsky: {
    category: "Equestrian recruiting",
    description:
      "AI-powered recruiting platform that matches stables with skilled equestrian professionals and speeds hiring.",
    points: [
      "Employer job posts and profile workflows",
      "Smart matching for employers and talent",
      "Plans, notifications, and referral flows",
    ],
    tags: ["Recruiting", "AI", "Web"],
    image: "/images/portfolio/goldsky-featured.jpg",
  },
  wasalt: {
    category: "Real estate",
    description:
      "A high-traffic real estate marketplace to buy, rent, or auction properties across Saudi Arabia.",
    points: [
      "Buy and rent property discovery",
      "Property auctions and listings",
      "Verified professionals and scalable UX",
    ],
    tags: ["Marketplace", "Real estate", "React"],
    image: "/images/portfolio/wasalt-featured.jpg",
  },
};

const projects = featuredIds
  .map((id, index) => {
    const project = portfolioProjects.find((entry) => entry.id === id);
    const meta = featuredMeta[id];
    if (!project || !meta) return null;
    const image = meta.image || project.imageSrc;
    const image540 = image.replace(/-featured\.jpg$/i, "-featured-540.jpg");
    return {
      index: String(index + 1).padStart(2, "0"),
      name: project.title,
      category: meta.category,
      description: meta.description,
      tags: meta.tags,
      points: meta.points.slice(0, 3),
      href: `/work/case/${id}`,
      liveUrl: project.url?.startsWith("http") ? project.url : null,
      image,
      imageSrcSet: `${image540} 540w, ${image} 780w`,
    };
  })
  .filter(Boolean);

export default function FeaturedWork() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured product work by Webologyx Technologies",
    description:
      "Selected Webologyx Technologies products across fintech, healthcare, commerce, recruiting, and real estate — listed by project name and category.",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.name,
      url: `${siteUrl}${project.href}`,
      description: project.description,
      item: {
        "@type": "CreativeWork",
        name: project.name,
        description: project.description,
        url: `${siteUrl}${project.href}`,
        creator: {
          "@type": "Organization",
          name: "Webologyx Technologies",
        },
        about: project.category || undefined,
        keywords: [project.name, project.category, ...(project.tags || [])]
          .filter(Boolean)
          .join(", "),
      },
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
              Selected products from our portfolio — including First Rewards,
              MyClinicDesk, ShopWise, Propti, Siderina, CareAdjustor, TR Capital,
              Goldsky, and Wasalt — across fintech, healthcare, AI, commerce, and
              real estate.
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
                  srcSet={project.imageSrcSet}
                  alt={`${project.name} — ${project.category} product preview by Webologyx Technologies`}
                  width={780}
                  height={374}
                  sizes="(max-width: 900px) min(92vw, 540px), 520px"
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
