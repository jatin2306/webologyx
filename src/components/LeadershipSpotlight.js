"use client";

import Image from "next/image";
import { ArrowUpRight, Building2, CalendarDays, Compass } from "lucide-react";
import { founder } from "@/data/leadership";
import "./leadership-spotlight.css";

const highlightIcons = [Building2, CalendarDays, Compass];

export default function LeadershipSpotlight() {
  return (
    <article
      id="leadership"
      className="leadership-spotlight"
      aria-labelledby="leadership-spotlight-title"
    >
      <div className="leadership-spotlight-glow" aria-hidden="true" />

      <div className="leadership-spotlight-visual">
        <div className="leadership-spotlight-frame">
          <Image
            src={founder.photo}
            alt={founder.photoAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="leadership-spotlight-photo"
            priority={false}
          />
          <div className="leadership-spotlight-photo-shade" aria-hidden="true" />
        </div>
        <span className="leadership-spotlight-badge">{founder.role}</span>
        <span className="leadership-spotlight-tag">{founder.company}</span>
      </div>

      <div className="leadership-spotlight-copy">
        <span className="leadership-spotlight-eyebrow">Founder &amp; CEO</span>
        <h3 id="leadership-spotlight-title" className="leadership-spotlight-title">
          {founder.name}{" "}
          <span className="leadership-spotlight-title-accent">
            — leading since {founder.startedYear}
          </span>
        </h3>
        <p className="leadership-spotlight-quote">{founder.quote}</p>

        <ul className="leadership-spotlight-list">
          {founder.highlights.map((text, index) => {
            const Icon = highlightIcons[index] || Compass;
            return (
              <li key={text}>
                <span className="leadership-spotlight-list-icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={2.25} />
                </span>
                {text}
              </li>
            );
          })}
        </ul>

        <a href="/contact-us" className="leadership-spotlight-cta">
          Talk with our leadership team
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
