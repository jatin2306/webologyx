import Link from "next/link";
import { Cloud, Code2, Smartphone, Sparkles } from "lucide-react";
import "./service-picker.css";

const cards = [
  {
    key: "web",
    title: "Web platforms",
    description: "Scalable sites and web apps.",
    href: "/work",
    icon: Code2,
  },
  {
    key: "mobile",
    title: "Mobile apps",
    description: "iOS and Android apps.",
    href: "/work/capabilities/mobile",
    icon: Smartphone,
  },
  {
    key: "ai",
    title: "AI solutions",
    description: "Automation and LLM features.",
    href: "/work/capabilities/ai",
    icon: Sparkles,
  },
  {
    key: "cloud",
    title: "Cloud and DevOps",
    description: "CI/CD, hosting, monitoring.",
    href: "/contact-us",
    icon: Cloud,
  },
];

const stats = [
  { value: "15+", label: "Years of experience" },
  { value: "80", label: "Projects delivered" },
  { value: "150+", label: "Specialists" },
  { value: "15+", label: "Industries served" },
];

export default function ServicePicker() {
  return (
    <section className="svc" id="services" aria-label="Services">
      <div className="svc-shell">
        <header className="svc-head">
          <p className="svc-pill">IT &amp; software services</p>
          <h2>Web, mobile, AI, and cloud — built end to end</h2>
          <p className="svc-sub">
            Custom software, website development, mobile apps, SaaS, UI/UX, and
            DevOps from one product engineering team.
          </p>
        </header>

        <div className="svc-cards">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.key} href={card.href} className="svc-card">
                <span className="svc-card-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2.1} />
                </span>
                <strong>{card.title}</strong>
                <p>{card.description}</p>
              </Link>
            );
          })}
        </div>

        <div className="svc-stats">
          {stats.map((stat) => (
            <p key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
