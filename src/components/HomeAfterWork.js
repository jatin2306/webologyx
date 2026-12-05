import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import {
  Braces,
  ChevronRight,
  Cloud,
  Database,
  Layers,
  RefreshCw,
  ServerCog,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import {
  SiAmazonwebservices,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiReact,
  SiStripe,
  SiTailwindcss,
} from "react-icons/si";
import { officePhotos } from "@/data/teamMembers";
import { contactEmail } from "@/data/site";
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

const stackCards = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Braces,
    tone: "wave",
    tools: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#111111" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: ServerCog,
    tone: "cubes",
    tools: [
      { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
      { name: "Express", icon: SiExpress, color: "#111111" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: Database,
    tone: "discs",
    tools: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: Cloud,
    tone: "orbs",
    tools: [
      { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
    ],
  },
  {
    id: "ai",
    title: "AI & Integrations",
    icon: Sparkles,
    tone: "ribbon",
    wide: true,
    tools: [
      { name: "OpenAI", icon: SiOpenai, color: "#10A37F" },
      { name: "AWS Bedrock", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
    ],
  },
];

const plans = [
  {
    title: "Fixed price",
    text: "A defined release, a written scope, and one number. Best when you know what the first version must do.",
  },
  {
    title: "Dedicated team",
    text: "Designers and engineers who stay on your product. Best when the roadmap will keep moving.",
  },
  {
    title: "Retainer",
    text: "A monthly block for improvements, support, and small launches after the product is live.",
  },
];

const faqs = [
  {
    q: "When do we see a number?",
    a: "After a short workshop. You get a figure, what it covers, and which changes would move it, before anyone starts building.",
  },
  {
    q: "When can we try it?",
    a: "Most first releases are ready to try in 6 to 12 weeks. The plan names the week you can use it yourself.",
  },
  {
    q: "How is ownership handed over?",
    a: "The contract assigns the work to you. Repositories and cloud accounts are opened in your name, not transferred later.",
  },
  {
    q: "Who handles bugs after go-live?",
    a: "Fixes found in the first 30 days are included. Later changes are scoped on their own, or you take the product in-house.",
  },
];

const teamPhoto = officePhotos.find((photo) => photo.id === "team") || officePhotos[0];

export default function HomeAfterWork() {
  return (
    <>
      <section
        className={`after after-why ${wxSerif.variable}`}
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
              We are engineers, designers, and product thinkers who help
              businesses turn ideas into scalable, real-world digital products.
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
        aria-labelledby="stack-title"
      >
        <div className="after-wrap after-stack-layout">
          <div className="after-stack-intro">
            <p className="after-stack-pill">Our Tech Stack</p>
            <h2 id="stack-title">
              The tools behind scalable, high-quality <em>products.</em>
            </h2>
            <p className="after-stack-lead">
              A modern, reliable and efficient technology stack, chosen to solve
              real business problems.
            </p>
            <figure className="after-stack-visual">
              <img
                src="/images/stack/tech-stack-laptop.jpg"
                alt="Laptop showing code used in Webologyx product engineering"
                width={900}
                height={700}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <ul className="after-stack-grid">
            {stackCards.map((card) => {
              const Icon = card.icon;
              return (
                <li
                  key={card.id}
                  className={`after-stack-card after-stack-card-${card.tone}${
                    card.wide ? " is-wide" : ""
                  }`}
                >
                  <div className="after-stack-card-top">
                    <span className="after-stack-card-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2.1} />
                    </span>
                    <h3>{card.title}</h3>
                  </div>
                  <div className="after-stack-tools" aria-label={`${card.title} technologies`}>
                    {card.tools.map((tool) => {
                      const ToolIcon = tool.icon;
                      return (
                        <span key={tool.name} className="after-stack-tool" title={tool.name}>
                          <span className="after-stack-tool-ico" style={{ color: tool.color }}>
                            <ToolIcon aria-hidden="true" />
                          </span>
                          <span className="after-stack-tool-name">{tool.name}</span>
                        </span>
                      );
                    })}
                  </div>
                  <span className="after-stack-card-deco" aria-hidden="true" />
                </li>
              );
            })}
          </ul>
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

      <section className="after after-plans" aria-labelledby="plans-title">
        <div className="after-wrap">
          <header className="after-head">
            <p className="after-pill">Engagement</p>
            <h2 id="plans-title">Pick how the work is sold</h2>
          </header>
          <ul className="after-plan-grid">
            {plans.map((plan) => (
              <li key={plan.title}>
                <strong>{plan.title}</strong>
                <p>{plan.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="after after-faq" aria-labelledby="faq-title">
        <div className="after-wrap after-faq-grid">
          <header>
            <p className="after-pill">Questions</p>
            <h2 id="faq-title">Before you write</h2>
          </header>
          <div>
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="after after-cta" aria-labelledby="cta-title">
        <div className="after-wrap">
          <h2 id="cta-title">Have an idea? Let&apos;s build it</h2>
          <Link href="#home-contact">Start a project</Link>
        </div>
      </section>

      <section className="after after-contact" id="home-contact" aria-labelledby="contact-title">
        <div className="after-wrap">
          <h2 id="contact-title" className="after-sr">
            Contact {contactEmail}
          </h2>
          <HomeAfterWorkForm />
        </div>
      </section>
    </>
  );
}
