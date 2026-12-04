import Link from "next/link";
import {
  SiAmazonwebservices,
  SiDocker,
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { officePhotos } from "@/data/teamMembers";
import testimonials from "@/data/testimonials.json";
import { contactEmail } from "@/data/site";
import HomeAfterWorkForm from "./HomeAfterWorkForm";
import "./home-after-work.css";

const reasons = [
  {
    title: "You talk to the builders",
    text: "The person on the call is on the project. There is no account layer between you and the work.",
  },
  {
    title: "Choices are written down",
    text: "Scope, risks, and what we will not build are agreed before the first sprint.",
  },
  {
    title: "The repo is yours",
    text: "Code, designs, and cloud accounts sit in your name from the first commit.",
  },
  {
    title: "A demo you can use",
    text: "Each sprint ends with something you can click, not a slide about progress.",
  },
];

const steps = [
  { n: "01", title: "Discover", text: "Interviews and constraints, then the smallest release that proves the idea." },
  { n: "02", title: "Design", text: "The path a person takes, drawn and agreed before engineering starts." },
  { n: "03", title: "Build", text: "Engineers work against those screens, with a review at the end of the sprint." },
  { n: "04", title: "Launch", text: "Production setup, checks, and a short note on how to run it." },
  { n: "05", title: "Support", text: "A named contact for the first month, then you decide what comes next." },
];

const stack = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Python", icon: SiPython },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "AWS", icon: SiAmazonwebservices },
  { name: "Docker", icon: SiDocker },
  { name: "Flutter", icon: SiFlutter },
  { name: "OpenAI", icon: SiOpenai },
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

const quotes = testimonials.slice(0, 3);
const teamPhoto = officePhotos.find((photo) => photo.id === "team") || officePhotos[0];

export default function HomeAfterWork() {
  return (
    <>
      <section className="after after-why" aria-labelledby="why-title">
        <div className="after-wrap after-why-grid">
          <div>
            <p className="after-pill">Why teams stay</p>
            <h2 id="why-title">No layer between you and the work</h2>
            <ul className="after-reasons">
              {reasons.map((reason) => (
                <li key={reason.title}>
                  <strong>{reason.title}</strong>
                  <p>{reason.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="after-team">
            <img src={teamPhoto.src} alt={teamPhoto.alt} />
            <figcaption>{teamPhoto.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="after after-process" aria-labelledby="process-title">
        <div className="after-wrap">
          <header className="after-head">
            <p className="after-pill">How we work</p>
            <h2 id="process-title">Discover through support</h2>
          </header>
          <ol className="after-steps">
            {steps.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="after after-stack" aria-labelledby="stack-title">
        <div className="after-wrap">
          <header className="after-head">
            <p className="after-pill">Stack</p>
            <h2 id="stack-title">What the builds run on</h2>
          </header>
          <ul className="after-logos">
            {stack.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <Icon aria-hidden="true" />
                  <span>{item.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="after after-quotes" id="testimonials" aria-labelledby="quotes-title">
        <div className="after-wrap">
          <header className="after-head">
            <p className="after-pill">Clients</p>
            <h2 id="quotes-title">Notes from recent work</h2>
          </header>
          <ul className="after-quote-grid">
            {quotes.map((quote) => (
              <li key={quote.name}>
                <p>&ldquo;{quote.text}&rdquo;</p>
                <div>
                  <span className="after-quote-mark" aria-hidden="true">
                    {quote.name.slice(0, 1)}
                  </span>
                  <span>
                    <strong>{quote.name}</strong>
                    {quote.designation}, {quote.company}
                  </span>
                </div>
              </li>
            ))}
          </ul>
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
