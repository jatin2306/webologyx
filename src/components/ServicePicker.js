"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import "./service-picker.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const services = [
  {
    icon: "ai",
    title: "AI solutions",
    subtitle: "Chatbots, agents, automation",
    description: "Assistants that answer, route, and act on your data.",
    chipA: "Chatbots",
    chipB: "Agents",
    statValue: "24/7",
    statLabel: "replies",
    href: "/work/capabilities/ai",
    image: "/images/services/ai.jpg",
    imageAlt: "Abstract AI graphic",
  },
  {
    icon: "code",
    title: "Custom software",
    subtitle: "Built around your workflow",
    description: "Tools shaped to the way your team already works.",
    chipA: "Workflows",
    chipB: "Modules",
    statValue: "1",
    statLabel: "team",
    href: "/work",
    image: "/images/services/software.jpg",
    imageAlt: "Code on a screen",
  },
  {
    icon: "web",
    title: "Web platforms",
    subtitle: "Fast, scalable, secure",
    description: "High-performance websites, portals and dashboards that scale with you.",
    chipA: "Dashboards",
    chipB: "Portals",
    statValue: "99.9%",
    statLabel: "uptime",
    href: "/work",
    image: "/images/services/web.jpg",
    imageAlt: "Analytics dashboard on a laptop",
  },
  {
    icon: "mobile",
    title: "Mobile apps",
    subtitle: "iOS and Android",
    description: "Native-feeling apps for the phones your customers use.",
    chipA: "iOS",
    chipB: "Android",
    statValue: "2",
    statLabel: "stores",
    href: "/work/capabilities/mobile",
    image: "/images/services/mobile.jpg",
    imageAlt: "Smartphone home screen",
  },
  {
    icon: "api",
    title: "API integration",
    subtitle: "Connect your stack",
    description: "Systems that share data without the manual handoff.",
    chipA: "REST",
    chipB: "Webhooks",
    statValue: "<100ms",
    statLabel: "sync",
    href: "/work",
    image: "/images/services/api.jpg",
    imageAlt: "Server racks wired together",
  },
];

const CYCLE = 8000;

function Icon({ name }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "ai") {
    return (
      <svg {...props}>
        <path d="M12 3.5 13.4 8 18 9.2 13.4 10.6 12 15l-1.4-4.4L6 9.2 10.6 8 12 3.5Z" />
        <path d="M6 15.5 6.7 17.6 8.8 18.3 6.7 19 6 21.1 5.3 19 3.2 18.3 5.3 17.6 6 15.5Z" />
      </svg>
    );
  }
  if (name === "code") {
    return (
      <svg {...props}>
        <path d="m8 8-4 4 4 4" />
        <path d="m16 8 4 4-4 4" />
        <path d="m13 5-2 14" />
      </svg>
    );
  }
  if (name === "web") {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.2 2.4 3.2 5.2 3.2 8s-1 5.6-3.2 8c-2.2-2.4-3.2-5.2-3.2-8s1-5.6 3.2-8Z" />
      </svg>
    );
  }
  if (name === "mobile") {
    return (
      <svg {...props}>
        <rect x="8" y="3" width="8" height="18" rx="2" />
        <path d="M11 18h2" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="6" cy="12" r="2.2" />
      <circle cx="18" cy="7" r="2.2" />
      <circle cx="18" cy="17" r="2.2" />
      <path d="M8 12h8M16.2 8.6 8.4 11.2M16.2 15.4 8.4 12.8" />
    </svg>
  );
}

function StageVisual({ icon }) {
  if (icon === "ai") {
    return (
      <div className="svc-chat" aria-hidden="true">
        <span>Can you draft the reply?</span>
        <span>Done. Sent to the client.</span>
        <span>Queued the follow-up for tomorrow.</span>
      </div>
    );
  }
  if (icon === "code") {
    return (
      <div className="svc-board" aria-hidden="true">
        <p>This week</p>
        <div><i /><span>Invoice module</span><em>Live</em></div>
        <div><i /><span>Approvals</span><em>Review</em></div>
        <div><i /><span>Morning report</span><em>Set</em></div>
      </div>
    );
  }
  if (icon === "web") {
    return (
      <div className="svc-metrics" aria-hidden="true">
        <div><strong>2.4k</strong><small>visits today</small></div>
        <div><strong>48</strong><small>live pages</small></div>
        <p>Dashboard and portal, both up.</p>
      </div>
    );
  }
  if (icon === "mobile") {
    return (
      <div className="svc-app" aria-hidden="true">
        <header><b /><b /><b /><small>9:41</small></header>
        <div><strong>Orders</strong><span>Shipped to the client</span></div>
        <div><strong>Messages</strong><span>New reply waiting</span></div>
        <div><strong>Pay</strong><span>Payment received</span></div>
      </div>
    );
  }
  return (
    <div className="svc-log" aria-hidden="true">
      <span><em>GET</em> /crm/contacts</span>
      <span><em>POST</em> /billing/sync</span>
      <span><em>HOOK</em> order.paid</span>
    </div>
  );
}

export default function ServicePicker() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motionOk, setMotionOk] = useState(true);
  const remainRef = useRef(CYCLE);
  const service = services[active];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setMotionOk(!media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    remainRef.current = CYCLE;
  }, [active]);

  useEffect(() => {
    if (!motionOk || paused) return undefined;
    const delay = remainRef.current;
    const started = Date.now();
    const timer = setTimeout(() => {
      remainRef.current = CYCLE;
      setActive((index) => (index + 1) % services.length);
    }, delay);
    return () => {
      remainRef.current = Math.max(0, delay - (Date.now() - started));
      clearTimeout(timer);
    };
  }, [active, paused, motionOk]);

  function select(index) {
    remainRef.current = CYCLE;
    setActive(index);
  }

  return (
    <section
      className={`svc ${wxSerif.variable}${paused ? " is-paused" : ""}${motionOk ? "" : " is-still"}`}
      aria-label="Services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="svc-wrap">
        <header className="svc-head">
          <p className="svc-pill">Our services</p>
          <h2>
            Pick a service, <em>see how we build it</em>
          </h2>
        </header>

        <div className="svc-grid">
          <div className="svc-tabs" role="tablist" aria-label="Services">
            {services.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  className={selected ? "svc-tab is-on" : "svc-tab"}
                  aria-selected={selected}
                  onMouseEnter={() => select(index)}
                  onClick={() => select(index)}
                >
                  <Icon name={item.icon} />
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </span>
                  {selected ? <i className="svc-progress" key={active} /> : null}
                </button>
              );
            })}
          </div>

          <div className="svc-stage" key={service.title}>
            <div className="svc-window">
              <img className="svc-shot" src={service.image} alt={service.imageAlt} />
              <div className="svc-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="svc-window-body">
                <StageVisual icon={service.icon} />
              </div>
            </div>

            <span className="svc-float svc-float-a">{service.chipA}</span>
            <span className="svc-float svc-float-b">{service.chipB}</span>
            <p className="svc-stat">
              <strong>{service.statValue}</strong>
              <small>{service.statLabel}</small>
            </p>

            <div className="svc-caption">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={service.href}>Explore service →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
