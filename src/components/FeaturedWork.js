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
    description: "Real-time reporting platform for a finance team.",
    result: "42% faster reporting",
    tags: ["Web platform", "Fintech"],
    visual: "chart",
    image: "/images/work/first-rewards.jpg",
  },
  {
    id: "altuwell",
    name: "Sideria",
    href: "/work",
    category: "Clinic management",
    description: "Patient booking and records app for clinics.",
    result: "30k+ patients onboarded",
    tags: ["Mobile app", "Healthcare"],
    visual: "phones",
    image: "/images/work/altuwell.jpg",
  },
  {
    id: "shopwise",
    category: "Gift cards & rewards",
    description: "A platform to buy gift cards, browse offers, and earn rewards.",
    result: "+38% conversions",
    tags: ["E-commerce", "Rewards"],
    visual: "panels",
    image: "/images/work/shopwise.jpg",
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
      href: item.href || project.url || "/work",
      visual: item.visual,
      image: item.image,
    };
  })
  .filter(Boolean);

function WorkVisual({ type, image, name }) {
  if (image) {
    return (
      <div className="work-feat-visual work-feat-visual-photo">
        <img src={image} alt={`${name} project`} />
      </div>
    );
  }
  if (type === "chart") {
    return (
      <div className="work-feat-visual work-feat-visual-chart" aria-hidden="true">
        <i style={{ height: "38%" }} />
        <i style={{ height: "62%" }} />
        <i style={{ height: "48%" }} />
        <i style={{ height: "84%" }} />
        <i style={{ height: "56%" }} />
        <i style={{ height: "70%" }} />
      </div>
    );
  }
  if (type === "phones") {
    return (
      <div className="work-feat-visual work-feat-visual-phones" aria-hidden="true">
        <div>
          <b />
          <b />
          <b />
        </div>
        <div>
          <b />
          <b />
          <b />
        </div>
      </div>
    );
  }
  return (
    <div className="work-feat-visual work-feat-visual-panels" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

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
              key={project.name}
              className={`work-feat-row${index % 2 === 1 ? " is-flip" : ""}`}
            >
              <div className="work-feat-media">
                <WorkVisual type={project.visual} image={project.image} name={project.name} />
              </div>
              <div className="work-feat-body">
                <p className="work-feat-meta">
                  {project.index} / {project.category}
                </p>
                <h3>{project.name}</h3>
                <p className="work-feat-desc">{project.description}</p>
                <div className="work-feat-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <p className="work-feat-result">{project.result}</p>
                {project.href.startsWith("/") ? (
                  <Link href={project.href} className="work-feat-link">
                    Case study
                    <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                ) : (
                  <a href={project.href} className="work-feat-link" target="_blank" rel="noreferrer">
                    Case study
                    <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
