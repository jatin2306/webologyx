import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getNextCaseStudy } from "@/data/caseStudies";
import "./case-study.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wx-serif",
  display: "swap",
});

export default function CaseStudyPage({ study }) {
  const next = getNextCaseStudy(study.slug);

  return (
    <article className={`case ${wxSerif.variable}`}>
      <div className="case-wrap">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <Link href="/work">Our Work</Link>
          <span>/</span>
          <span>Case study</span>
          <span>/</span>
          <span>{study.title}</span>
        </nav>

        <header className="case-hero">
          <div className="case-hero-copy">
            <div className="case-tags">
              {study.tags.slice(0, 3).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <h1>{study.headline}</h1>
            <p className="case-lead">{study.lead}</p>
            <div className="case-hero-actions">
              <Link href="/contact-us" className="case-btn case-btn-primary">
                Start a similar project
              </Link>
              <a href="#results" className="case-btn case-btn-ghost">
                Jump to results
              </a>
            </div>
          </div>

          <dl className="case-meta">
            <div>
              <dt>Client</dt>
              <dd>{study.client}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{study.industry}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{study.timeline}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{study.team}</dd>
            </div>
          </dl>
        </header>

        <figure className="case-cover">
          <img
            src={study.image}
            alt={`${study.title} product screenshot`}
            width={1200}
            height={750}
            loading="eager"
            decoding="async"
          />
        </figure>

        <ul className="case-hero-stats">
          {study.heroStats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>

        <section className="case-section" id="results" aria-labelledby="results-title">
          <h2 id="results-title">The results, after launch</h2>
          <ul className="case-results">
            {study.results.map((result) => (
              <li key={result.value}>
                <strong>{result.value}</strong>
                <p>{result.label}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="challenge-title">
          <h2 id="challenge-title">The challenge</h2>
          {study.challenge.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="case-section" aria-labelledby="built-title">
          <h2 id="built-title">What we built</h2>
          <p>{study.solution}</p>
          <ul className="case-features">
            {study.features.map((feature) => (
              <li key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="process-title">
          <h2 id="process-title">How we delivered it</h2>
          <ol className="case-process">
            {study.process.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section" aria-labelledby="stack-title">
          <h2 id="stack-title">Tech stack</h2>
          <ul className="case-stack">
            {study.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <blockquote className="case-quote">
          <p>&ldquo;{study.quote.text}&rdquo;</p>
          <footer>
            <strong>{study.quote.name}</strong>
            <span>{study.quote.role}</span>
          </footer>
        </blockquote>

        {next && next.slug !== study.slug ? (
          <aside className="case-next">
            <p>Next case study</p>
            <h2>{next.headline}</h2>
            <Link href={`/work/case/${next.slug}`}>
              Read case study
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </aside>
        ) : null}

        <section className="case-cta" aria-labelledby="case-cta-title">
          <h2 id="case-cta-title">Have a project in mind?</h2>
          <p>Tell us what you need built. We reply within 24 hours with a plan.</p>
          <div className="case-hero-actions">
            <Link href="/contact-us" className="case-btn case-btn-primary">
              Discuss this kind of project
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <Link href="/book-a-call" className="case-btn case-btn-ghost">
              Book a call
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
