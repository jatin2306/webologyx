import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { Sparkles, Code2, Smartphone } from "lucide-react";
import "./service-picker.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const tags = [
  { label: "Web platforms", tone: "light" },
  { label: "Dashboards", tone: "soft" },
  { label: "Mobile apps", tone: "light" },
  { label: "AI solutions", tone: "solid" },
  { label: "Branding", tone: "soft" },
  { label: "CRM systems", tone: "light" },
  { label: "Chatbots", tone: "solid" },
  { label: "API integration", tone: "light" },
  { label: "Maintenance", tone: "soft" },
  { label: "Cloud and DevOps", tone: "solid" },
  { label: "QA testing", tone: "light" },
];

const cards = [
  {
    key: "ai",
    title: "AI solutions",
    description: "Agents and automation inside your business.",
    href: "/work/capabilities/ai",
    tone: "blue",
    icon: Sparkles,
  },
  {
    key: "code",
    title: "Custom software",
    description: "Systems built around how you work.",
    href: "/work",
    tone: "white",
    icon: Code2,
  },
  {
    key: "apps",
    title: "Web and mobile",
    description: "Products people enjoy using.",
    href: "/work/capabilities/mobile",
    tone: "white",
    icon: Smartphone,
  },
];

function CardVisual({ type }) {
  if (type === "ai") {
    return (
      <div className="svc-viz svc-viz-ai" aria-hidden="true">
        <span>Draft replies to new leads.</span>
        <span>Done, 12 sent.</span>
      </div>
    );
  }
  if (type === "code") {
    return (
      <div className="svc-viz svc-viz-code" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    );
  }
  return (
    <div className="svc-viz svc-viz-apps" aria-hidden="true">
      <div className="svc-viz-dash">
        <b />
        <b />
        <b />
      </div>
      <div className="svc-viz-phone">
        <i />
      </div>
    </div>
  );
}

export default function ServicePicker() {
  return (
    <section className={`svc ${wxSerif.variable}`} aria-label="Services">
      <div className="svc-shell">
        <header className="svc-head">
          <p className="svc-pill">Our services</p>
          <h2>
            Whatever you need built, <em>we ship it</em>
          </h2>
          <p className="svc-sub">
            From first idea to AI-powered product, one team covers every layer of your stack.
          </p>
        </header>

        <div className="svc-tags" aria-hidden="true">
          {tags.map((tag) => (
            <span key={tag.label} className={`svc-tag svc-tag-${tag.tone}`}>
              {tag.label}
            </span>
          ))}
        </div>

        <div className="svc-cards">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.key}
                href={card.href}
                className={`svc-card svc-card-${card.tone}`}
              >
                <span className="svc-card-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2.1} />
                </span>
                <strong>{card.title}</strong>
                <p>{card.description}</p>
                <CardVisual type={card.key} />
              </Link>
            );
          })}
        </div>

        <div className="svc-actions">
          <Link href="/#services" className="svc-btn">
            View all services
          </Link>
          <Link href="/contact-us" className="svc-btn">
            Talk to an expert
          </Link>
        </div>
      </div>
    </section>
  );
}
