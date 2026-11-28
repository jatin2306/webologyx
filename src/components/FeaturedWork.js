import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { portfolioProjects } from "@/data/portfolioProjects";
import "./featured-work.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const featuredIds = ["myclinicdesk", "altuwell", "first-rewards", "shopwise"];

const projects = featuredIds
  .map((id) => portfolioProjects.find((project) => project.id === id))
  .filter(Boolean)
  .map((project) => ({
    name: project.title,
    category: project.category,
    image: project.imageSrc,
    imageFit: project.imageFit || "cover",
    result: project.spotlightLabel,
    href: project.url || "/work",
  }));

export default function FeaturedWork() {
  return (
    <section className={`work-feat ${wxSerif.variable}`} aria-label="Featured work">
      <div className="work-feat-wrap">
        <header className="work-feat-head">
          <p className="work-feat-pill">Our work</p>
          <h2>
            Whatever you need built, <em>we have shipped it</em>
          </h2>
        </header>

        <div className="work-feat-stage">
          <p className="work-feat-badge">
            <strong>80+</strong>
            <small>projects</small>
          </p>
          <div className="work-feat-collage">
            {projects.map((project, index) => (
              <a
                key={project.name}
                href={project.href}
                className={`work-feat-card is-${index + 1}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="work-feat-shot">
                  {project.image ? (
                    <img src={project.image} alt="" style={{ objectFit: project.imageFit }} />
                  ) : null}
                </span>
                <strong>{project.name}</strong>
                <small>{project.category}</small>
                <em>{project.result}</em>
              </a>
            ))}
          </div>
        </div>

        <Link href="/work" className="work-feat-btn">
          View all work
          <span className="work-feat-arrow" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
