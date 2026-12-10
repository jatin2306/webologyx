"use client";

import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import NavContactMegaForm from "./NavContactMegaForm";
import { founder } from "@/data/leadership";
import { contactEmail } from "@/data/site";
import {
  Sparkles,
  Globe,
  Smartphone,
  Code2,
  Bot,
  Zap,
  Wand2,
  Cpu,
  ArrowUpRight,
  BarChart3,
  Users,
  Building2,
  Landmark,
  HardHat,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Server,
  Palette,
  BookOpen,
  Briefcase,
  Phone,
  Mail,
} from "lucide-react";
import "./nav-mega-bento.css";

const serviceItems = [
  {
    label: "Custom software",
    desc: "Tailored to your workflow",
    href: "/#services",
    icon: Code2,
  },
  {
    label: "Web platforms",
    desc: "Fast, scalable web apps",
    href: "/#services",
    icon: Globe,
  },
  {
    label: "Mobile apps",
    desc: "iOS and Android",
    href: "/#services",
    icon: Smartphone,
  },
  {
    label: "AI solutions",
    desc: "Chatbots, agents, automation",
    href: "/#services",
    icon: Sparkles,
  },
  {
    label: "Data platforms",
    desc: "Dashboards and analytics",
    href: "/#services",
    icon: BarChart3,
  },
  {
    label: "CRM systems",
    desc: "Leads to revenue",
    href: "/#services",
    icon: Users,
  },
];

const aiItems = [
  {
    label: "AI Chatbots",
    desc: "24/7 intelligent customer support",
    href: "/contact-us",
    icon: Bot,
  },
  {
    label: "Process Automation",
    desc: "Streamline workflows with AI",
    href: "/contact-us",
    icon: Zap,
  },
  {
    label: "Generative AI Apps",
    desc: "Custom GPT-powered products",
    href: "/contact-us",
    icon: Wand2,
  },
  {
    label: "ML Integration",
    desc: "Embed intelligence in your stack",
    href: "/contact-us",
    icon: Cpu,
  },
];

const menus = {
  services: {
    href: "/#services",
    icon: Sparkles,
    title: "Services",
    line: "FinFlow cut reporting time by 42%.",
    explore: "Explore all →",
    items: serviceItems,
  },
  ai: {
    href: "/work/capabilities/ai",
    icon: Sparkles,
    title: "AI solutions",
    line: "Assistants that answer, route, and act.",
    explore: "Explore all →",
    items: aiItems,
  },
  industries: {
    href: "/#industries",
    icon: Building2,
    title: "Industries",
    line: "Products built for the sectors we know.",
    explore: "Explore all →",
    items: [
      { label: "Healthcare", desc: "Clinics, care, and health platforms", href: "/work/healthcare", icon: HeartPulse },
      { label: "Real estate", desc: "Property, leasing, and investment tools", href: "/work/realestate", icon: Building2 },
      { label: "Construction", desc: "Jobsite, progress, and field platforms", href: "/work/construction", icon: HardHat },
      { label: "Banking & finance", desc: "Payments, rewards, and fintech", href: "/work/banking", icon: Landmark },
      { label: "Retail & commerce", desc: "Stores, rewards, and commerce", href: "/work/ecommerce", icon: ShoppingBag },
      { label: "Education", desc: "Learning products and platforms", href: "/work/education", icon: GraduationCap },
    ],
  },
  hire: {
    href: "/contact-us",
    icon: Users,
    title: "Hire developers",
    line: "A dedicated team, ready to ship with you.",
    explore: "Explore all →",
    items: [
      { label: "Dedicated teams", desc: "A squad matched to your roadmap", href: "/contact-us", icon: Users },
      { label: "Frontend developers", desc: "React and modern web interfaces", href: "/contact-us", icon: Code2 },
      { label: "Backend developers", desc: "APIs, data, and platform services", href: "/contact-us", icon: Server },
      { label: "Mobile developers", desc: "iOS, Android, and cross-platform", href: "/contact-us", icon: Smartphone },
      { label: "AI engineers", desc: "Automation and product intelligence", href: "/contact-us", icon: Sparkles },
      { label: "UI/UX designers", desc: "Product design from flow to UI", href: "/contact-us", icon: Palette },
    ],
  },
  about: {
    href: "/about-us",
    icon: Building2,
    title: "About us",
    line: "One team, from Noida to your product.",
    explore: "Explore all →",
    founderFeature: true,
    items: [
      { label: "Our story", desc: "How Webologyx Technologies builds", href: "/about-us#our-story", icon: BookOpen },
      { label: "Leadership", desc: `${founder.name}, Founder & CEO`, href: founder.href, icon: Users },
      { label: "Careers", desc: "Open engineering roles in Noida", href: "/careers", icon: Briefcase },
      { label: "Blogs", desc: "Software, AI, and growth insights", href: "/blog", icon: BookOpen },
      { label: "Book a call", desc: "Talk through your roadmap", href: "/book-a-call", icon: Phone },
      { label: "Contact", desc: "Start a project with the team", href: "/contact-us", icon: Mail },
      { label: "Our work", desc: "Products we have already shipped", href: "/work", icon: Globe },
    ],
  },
};

function AboutFounderCard({ onClose }) {
  return (
    <aside className="nav-about-ceo" aria-label={`${founder.name}, ${founder.role}`}>
      <p className="nav-about-ceo-label">Founder &amp; CEO</p>
      <a href={founder.href} className="nav-about-ceo-link" onClick={onClose}>
        <div className="nav-about-ceo-photo">
          <Image
            src={founder.photo}
            alt={founder.photoAlt}
            fill
            sizes="200px"
            className="nav-about-ceo-img"
            priority
          />
        </div>
        <div className="nav-about-ceo-meta">
          <strong className="nav-about-ceo-name">{founder.name}</strong>
          <span className="nav-about-ceo-role">{founder.role}</span>
          <p className="nav-about-ceo-copy">
            Started {founder.company} in {founder.startedYear} ·{" "}
            {founder.yearsLeading} years leading product engineering.
          </p>
          <span className="nav-about-ceo-cta">
            Meet leadership
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </a>
    </aside>
  );
}

function BentoMenu({ menu, onClose }) {
  const Icon = menu.icon;
  const isAbout = Boolean(menu.founderFeature);

  if (isAbout) {
    return (
      <div className="nav-bento nav-bento--about">
        <a href={menu.href} className="nav-about-intro" onClick={onClose}>
          <span className="nav-bento-spark" aria-hidden="true">
            <Icon size={18} strokeWidth={2.2} />
          </span>
          <strong>{menu.title}</strong>
          <p>{menu.line}</p>
          <span className="nav-bento-explore">{menu.explore}</span>
        </a>
        <div className="nav-bento-grid nav-bento-grid--about">
          {menu.items.map((item) => (
            <a key={item.label} href={item.href} className="nav-bento-item" onClick={onClose}>
              <span className="nav-bento-icon" aria-hidden="true">
                <item.icon size={18} strokeWidth={2} />
              </span>
              <span>
                <span className="nav-bento-label">{item.label}</span>
                <span className="nav-bento-desc">{item.desc}</span>
              </span>
            </a>
          ))}
        </div>
        <AboutFounderCard onClose={onClose} />
      </div>
    );
  }

  return (
    <div className="nav-bento">
      <a href={menu.href} className="nav-bento-feature" onClick={onClose}>
        <span className="nav-bento-spark" aria-hidden="true">
          <Icon size={18} strokeWidth={2.2} />
        </span>
        <strong>{menu.title}</strong>
        <p>{menu.line}</p>
        <span className="nav-bento-explore">{menu.explore}</span>
      </a>
      <div className="nav-bento-grid">
        {menu.items.map((item) => (
          <a key={item.label} href={item.href} className="nav-bento-item" onClick={onClose}>
            <span className="nav-bento-icon" aria-hidden="true">
              <item.icon size={18} strokeWidth={2} />
            </span>
            <span>
              <span className="nav-bento-label">{item.label}</span>
              <span className="nav-bento-desc">{item.desc}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function NavMegaPanel({ type, onClose }) {
  const menu = menus[type];
  const isOpen = Boolean(menu) || type === "contact";

  return (
    <div
      className={`nav-mega-drop ${isOpen ? "nav-mega-drop-open" : ""}`}
      aria-hidden={!isOpen}
      onMouseEnter={(e) => e.stopPropagation()}
    >
      {isOpen && (
        <div className={`nav-mega-panel ${type === "contact" ? "nav-mega-panel--contact" : "nav-mega-panel--bento"}`}>
          <div className="nav-mega-panel-inner site-container-inner">
        {menu && <BentoMenu menu={menu} onClose={onClose} />}

        {type === "contact" && (
          <div className="nav-mega-contact-shell">
            <div className="nav-mega-intro nav-mega-contact-intro">
              <p className="nav-mega-eyebrow">Start your project</p>
              <h3 className="nav-mega-title nav-mega-contact-title-sm">
                Let&apos;s build what&apos;s next
              </h3>
              <p className="nav-mega-desc">
                Share your goals — we reply within one business day.
              </p>
              <div className="nav-mega-contact-trust nav-mega-contact-trust--intro" aria-label="Why reach out">
                <span>24h response</span>
                <span>Free consultation</span>
              </div>
              <div className="nav-mega-contact-intro-links">
                <a href="tel:+919205210930" className="nav-mega-contact-quick-link">
                  +91 92052 10930
                </a>
                <a href={`mailto:${contactEmail}`} className="nav-mega-contact-quick-link">
                  {contactEmail}
                </a>
              </div>
              <a href="/contact-us" className="nav-mega-intro-cta group" onClick={onClose}>
                <span>View full contact page</span>
                <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="nav-mega-contact-form-col">
              <NavContactMegaForm fieldsOnly onNavigate={onClose} />
            </div>

            <aside className="nav-mega-contact-cto-card" aria-label={`${founder.name}, ${founder.role}`}>
              <p className="nav-mega-contact-cto-label">{founder.role}</p>
              <div className="nav-mega-contact-cto-frame">
                <Image
                  src={founder.photo}
                  alt={founder.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 28vw, 220px"
                  className="nav-mega-contact-cto-photo"
                  priority
                />
                <div className="nav-mega-contact-cto-shade" aria-hidden="true" />
                <span className="nav-mega-contact-cto-badge">{founder.name}</span>
              </div>
              <p className="nav-mega-contact-cto-copy">
                Founded Webologyx Technologies in {founder.startedYear} · {founder.yearsLeading} years
                leading product engineering.
              </p>
              <a href={founder.href} className="nav-mega-contact-cto-cta" onClick={onClose}>
                Meet the founder
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </aside>
          </div>
        )}
          </div>
        </div>
      )}
    </div>
  );
}
