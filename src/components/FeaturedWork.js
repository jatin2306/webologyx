import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolioProjects";
import "./featured-work.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const featured = [
  {
    id: "first-rewards",
    category: "Fintech dashboard",
    description:
      "Real-time reporting platform for a finance team — dashboards, exports, and role-based views.",
    result: "42% faster reporting",
    metric: "8 weeks",
    metricLabel: "First release",
    points: ["Live KPI dashboards", "Role-based access", "Export-ready reports"],
    tags: ["Web platform", "Fintech"],
    image: "/images/work/first-rewards.jpg",
  },
  {
    id: "altuwell",
    name: "Sideria",
    category: "Clinic management",
    description:
      "Patient booking and records app for clinics — schedules, history, and day-to-day ops in one place.",
    result: "30k+ patients onboarded",
    metric: "Mobile + web",
    metricLabel: "Delivery",
    points: ["Appointment booking", "Patient records", "Clinic workflows"],
    tags: ["Mobile app", "Healthcare"],
    image: "/images/work/altuwell.jpg",
  },
  {
    id: "shopwise",
    category: "Gift cards & rewards",
    description:
      "A platform to buy gift cards, browse offers, and earn rewards with a clean checkout path.",
    result: "+38% conversions",
    metric: "Rewards loop",
    metricLabel: "Growth focus",
    points: ["Gift card catalog", "Offers & rewards", "Checkout flows"],
    tags: ["E-commerce", "Rewards"],
    image: "/images/work/shopwise.jpg",
  },
  {
    id: "stillra",
    category: "Trading automation",
    description:
      "Intelligent trading workflows and monitoring so operators can move faster with clearer controls.",
    result: "Live ops across markets",
    metric: "24/7",
    metricLabel: "Ops coverage",
    points: ["Automation rules", "Live monitoring", "Operator tooling"],
    tags: ["Fintech", "Automation"],
    image: "/images/portfolio/stillra.png",
  },
  {
    id: "myclinicdesk",
    category: "Healthcare SaaS",
    description:
      "Clinic software for Indian doctors — bookings, records, and billing built for daily use.",
    result: "Used daily in clinics",
    metric: "SaaS",
    metricLabel: "Product model",
    points: ["Doctor schedules", "Patient billing", "Clinic admin"],
    tags: ["SaaS", "Healthcare"],
    image: "/images/portfolio/myclinicdesk.png",
  },
  {
    id: "goldsky",
    category: "Investment platform",
    description:
      "Modern investor experience for portfolio tracking, insights, and cleaner decision flows.",
    result: "Cleaner investor journeys",
    metric: "Web app",
    metricLabel: "Surface",
    points: ["Portfolio views", "Investor insights", "Guided journeys"],
    tags: ["Web platform", "Finance"],
    image: "/images/portfolio/goldsky.png",
  },
  {
    id: "wasalt",
    category: "Real estate",
    description:
      "Property discovery and lead flows that help buyers and sellers move from browse to contact faster.",
    result: "Faster property discovery",
    metric: "Marketplace",
    metricLabel: "Product type",
    points: ["Property search", "Lead capture", "Seller flows"],
    tags: ["Marketplace", "Real estate"],
    image: "/images/portfolio/wasalt-hero.png",
  },
  {
    id: "tr-capital",
    category: "Private markets",
    description:
      "Deal and portfolio tooling for a capital platform team — visibility without the noise.",
    result: "Clearer deal visibility",
    metric: "Dashboard",
    metricLabel: "Primary UI",
    points: ["Deal tracking", "Portfolio views", "Team workflows"],
    tags: ["Fintech", "Dashboard"],
    image: "/images/portfolio/tr-capital.png",
  },
];

const projects = featured
  .map((item, index) => {
    const project = portfolioProjects.find((entry) => entry.id === item.id);
    if (!project) return null;
    return {
      index: String(index + 1).padStart(2, "0"),
      name: item.name || project.title,
      category: item.category,
      description: item.description,
      tags: item.tags,
      result: item.result,
      metric: item.metric,
      metricLabel: item.metricLabel,
      points: item.points,
      href: `/work/case/${item.id}`,
      image: item.image,
    };
  })
  .filter(Boolean);

export default function FeaturedWork() {
  return (
    <section className={`work-feat ${wxSerif.variable}`} aria-label="Featured work">
      <div className="work-feat-shell">
        <header className="work-feat-head">
          <div className="work-feat-copy">
            <p className="work-feat-pill">Featured work</p>
            <h2>
              Built for growth, <em>proven in numbers</em>
            </h2>
            <p className="work-feat-sub">
              A selection of products we designed, built, and shipped with teams
              across fintech, healthcare, and commerce.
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
            >
              <div className="work-feat-media">
                <div className="work-feat-visual work-feat-visual-photo">
                  <img
                    src={project.image}
                    alt={`${project.name} case study preview`}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="work-feat-body">
                <p className="work-feat-meta">
                  {project.index} / {project.category}
                </p>
                <h3>{project.name}</h3>
                <p className="work-feat-desc">{project.description}</p>

                <ul className="work-feat-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="work-feat-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="work-feat-foot">
                  <div className="work-feat-metrics">
                    <div>
                      <strong>{project.result}</strong>
                      <span>Impact</span>
                    </div>
                    <div>
                      <strong>{project.metric}</strong>
                      <span>{project.metricLabel}</span>
                    </div>
                  </div>
                  {project.href.startsWith("/") ? (
                    <Link href={project.href} className="work-feat-link">
                      Case study
                      <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={project.href}
                      className="work-feat-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Case study
                      <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
