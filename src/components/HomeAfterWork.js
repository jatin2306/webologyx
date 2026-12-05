import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import {
  ArrowRight,
  CalendarSync,
  ChevronRight,
  Layers,
  Lightbulb,
  Plug,
  RefreshCw,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { officePhotos } from "@/data/teamMembers";
import HomeAfterWorkForm from "./HomeAfterWorkForm";
import HomeQuotesCarousel from "./HomeQuotesCarousel";
import "./home-after-work.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wx-serif",
  display: "swap",
});

const aboutStats = [
  { value: "80+", label: "Projects delivered" },
  { value: "15+", label: "Years of experience" },
  { value: "150+", label: "Specialists" },
];

const steps = [
  {
    n: "01",
    title: "Discover",
    text: "Understand your goals, users, and business needs.",
    icon: "/images/process/discover.svg",
  },
  {
    n: "02",
    title: "Design",
    text: "Turn ideas into intuitive, scalable, and user-centric designs.",
    icon: "/images/process/design.svg",
  },
  {
    n: "03",
    title: "Build",
    text: "Develop a robust, secure, and high-performance solution.",
    icon: "/images/process/build.svg",
  },
  {
    n: "04",
    title: "Launch",
    text: "Test, refine, and go live with a smooth and reliable release.",
    icon: "/images/process/launch.svg",
  },
  {
    n: "05",
    title: "Support",
    text: "Keep it running, optimized, and ready for what's next.",
    icon: "/images/process/support.svg",
  },
];

const processTraits = [
  { title: "Collaborative & Transparent", icon: Users },
  { title: "Agile & Iterative", icon: Zap },
  { title: "Quality-First", icon: Layers },
  { title: "Long-Term Partnership", icon: RefreshCw },
];

const stackPaths = [
  {
    id: "existing",
    title: "Already have a stack?",
    text: "We join in and work with the tools your team already uses.",
    icon: Plug,
    tone: "light",
    action: "Your stack",
    actionStyle: "dashed",
  },
  {
    id: "fresh",
    title: "Starting fresh?",
    text: "We recommend tools that match your goals, budget and timeline.",
    icon: Lightbulb,
    tone: "dark",
    tags: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: "legacy",
    title: "Mixed or legacy?",
    text: "We connect new features to older systems, step by step.",
    icon: RefreshCw,
    tone: "light",
    tags: ["REST APIs", "GraphQL", "Docker"],
  },
];

const plans = [
  {
    id: "fixed",
    title: "Fixed price",
    text: "A defined scope, timeline and budget. You know the cost from day one.",
    badge: "Predictable budget",
    icon: Target,
  },
  {
    id: "retainer",
    title: "Monthly retainer",
    text: "Reserved hours every month for updates, fixes and steady improvements.",
    badge: "Steady support",
    icon: CalendarSync,
  },
  {
    id: "dedicated",
    title: "Dedicated team",
    text: "Your own engineers and designers, scaling up or down as priorities shift.",
    badge: "Most flexible",
    icon: Users,
    active: true,
  },
];

const teamPhoto = officePhotos.find((photo) => photo.id === "team") || officePhotos[0];

export default function HomeAfterWork() {
  return (
    <>
      <section
        className={`after after-why ${wxSerif.variable}`}
        id="about"
        aria-labelledby="why-title"
      >
        <div className="after-wrap after-why-grid">
          <div className="after-why-copy">
            <p className="after-pill">About Us</p>
            <h2 id="why-title">
              A product-focused tech team that builds
              <em> what matters.</em>
            </h2>
            <p className="after-lead">
              Webologyx Technologies is engineers, designers, and product thinkers
              who help businesses turn ideas into scalable, real-world digital
              products.
            </p>
            <dl className="after-why-stats">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="after-why-stat">
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="after-team">
            <div className="after-team-frame">
              <span className="after-team-accent after-team-accent-top" aria-hidden="true" />
              <img src={teamPhoto.src} alt={teamPhoto.alt} />
              <span className="after-team-accent after-team-accent-bottom" aria-hidden="true" />
            </div>
          </figure>
        </div>
      </section>

      <section
        className={`after after-process ${wxSerif.variable}`}
        id="how-we-work"
        aria-labelledby="process-title"
      >
        <div className="after-wrap">
          <header className="after-process-head">
            <p className="after-pill">How We Work</p>
            <h2 id="process-title">
              A clear, collaborative process from idea <em>to impact</em>
            </h2>
            <p className="after-lead">
              A proven, flexible approach that keeps you involved, informed, and
              confident at every step.
            </p>
          </header>

          <ol className="after-steps">
            {steps.map((step, index) => (
              <li key={step.n} className="after-step-item">
                <article className="after-step">
                  <span className="after-step-num">{step.n}</span>
                  <div className="after-step-icon">
                    <img src={step.icon} alt={`${step.title} icon`} width={88} height={88} />
                  </div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </article>
                {index < steps.length - 1 ? (
                  <span className="after-step-arrow" aria-hidden="true">
                    <ChevronRight size={15} strokeWidth={2.6} />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          <ul className="after-process-traits">
            {processTraits.map((trait) => {
              const Icon = trait.icon;
              return (
                <li key={trait.title}>
                  <span aria-hidden="true">
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                  {trait.title}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        className={`after after-stack ${wxSerif.variable}`}
        id="tech-stack"
        aria-labelledby="stack-title"
      >
        <div className="after-wrap after-stack-shell">
          <header className="after-stack-head">
            <p className="after-stack-pill">Our tech stack</p>
            <h2 id="stack-title">
              We adapt to <em>your setup</em>
            </h2>
            <p className="after-stack-lead">
              Whatever you&apos;re starting from, we work with the technology that
              suits you.
            </p>
          </header>

          <ul className="after-stack-paths">
            {stackPaths.map((card) => {
              const Icon = card.icon;
              return (
                <li
                  key={card.id}
                  className={`after-stack-path after-stack-path-${card.tone}`}
                >
                  <span className="after-stack-path-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2.2} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  {card.action ? (
                    <span
                      className={`after-stack-path-action is-${card.actionStyle || "solid"}`}
                    >
                      {card.action}
                    </span>
                  ) : null}
                  {card.tags ? (
                    <div className="after-stack-path-tags" aria-label={card.title}>
                      {card.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <aside className="after-stack-cta">
            <p>
              Whatever your stack, <em>we&apos;ll fit in.</em>
            </p>
            <Link href="#home-contact" className="after-stack-cta-btn">
              Start your project
              <span aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2.4} />
              </span>
            </Link>
          </aside>
        </div>
      </section>

      <section
        className={`after after-quotes ${wxSerif.variable}`}
        id="testimonials"
        aria-labelledby="quotes-title"
      >
        <div className="after-wrap">
          <header className="after-quotes-head">
            <p className="after-pill">Clients</p>
            <h2 id="quotes-title">
              Notes from <em>recent work</em>
            </h2>
          </header>
          <HomeQuotesCarousel />
        </div>
      </section>

      <section
        className={`after after-plans ${wxSerif.variable}`}
        id="engagement"
        aria-labelledby="plans-title"
      >
        <div className="after-wrap">
          <div className="after-plans-panel">
            <header className="after-plans-head">
              <p className="after-pill">Engagement</p>
              <h2 id="plans-title">
                From fixed scope to <em>fully flexible</em>
              </h2>
              <p className="after-plans-lead">
                Pick the point on the line that matches how your project works.
              </p>
            </header>

            <div className="after-plans-continuum" aria-hidden="true">
              <span>Fixed scope</span>
              <span className="after-plans-continuum-line">
                <ChevronRight size={14} strokeWidth={2.4} />
              </span>
              <span>Flexible scope</span>
            </div>

            <ul className="after-plan-track">
              {plans.map((plan) => {
                const Icon = plan.icon;
                return (
                  <li
                    key={plan.id}
                    className={`after-plan-point${plan.active ? " is-active" : ""}`}
                  >
                    <span className="after-plan-point-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.1} />
                    </span>
                    <strong>{plan.title}</strong>
                    <p>{plan.text}</p>
                    <span className="after-plan-point-badge">{plan.badge}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section
        className={`after after-contact ${wxSerif.variable}`}
        id="home-contact"
        aria-labelledby="contact-title"
      >
        <div className="after-wrap">
          <HomeAfterWorkForm />
        </div>
      </section>
    </>
  );
}
