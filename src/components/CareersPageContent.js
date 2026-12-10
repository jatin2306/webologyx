"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import {
  careersBenefits,
  careersFaqs,
  careersHero,
  careersHiringEmail,
  careersWhy,
} from "@/data/careersPage";
import { brandName } from "@/data/site";
import "./careers-page.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const departmentFilters = [
  { id: "all", label: "All roles" },
  { id: "engineering", label: "Engineering" },
  { id: "growth", label: "Growth" },
  { id: "sales", label: "Sales" },
];

export default function CareersPageContent({ jobs = [] }) {
  const [department, setDepartment] = useState("all");

  const filtered = useMemo(() => {
    if (department === "all") return jobs;
    return jobs.filter((job) => job.department === department);
  }, [jobs, department]);

  return (
    <div className={`careers-page ${wxSerif.variable}`}>
      <header className="careers-hero">
        <div className="careers-wrap">
          <p className="careers-eyebrow">{careersHero.eyebrow}</p>
          <h1>
            {careersHero.title} <em>{careersHero.titleEm}</em>
          </h1>
          <p className="careers-hero-lead">{careersHero.lead}</p>
          <div className="careers-hero-actions">
            <a href="#open-roles" className="careers-btn careers-btn-primary">
              View open roles
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <Link href="/about-us" className="careers-btn careers-btn-secondary">
              About the company
            </Link>
          </div>
        </div>
      </header>

      <section className="careers-section" aria-labelledby="careers-why-title">
        <div className="careers-wrap">
          <h2 id="careers-why-title">Why Webologyx Technologies</h2>
          <p className="careers-section-lead">
            We hire people who care about craft and ownership — then give them
            real products and clients to prove it.
          </p>
          <ul className="careers-why-grid">
            {careersWhy.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="careers-section"
        aria-labelledby="careers-benefits-title"
      >
        <div className="careers-wrap">
          <h2 id="careers-benefits-title">What you can expect</h2>
          <p className="careers-section-lead">
            Practical support for people who want to grow while shipping.
          </p>
          <ul className="careers-benefits">
            {careersBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="open-roles"
        className="careers-section"
        aria-labelledby="careers-roles-title"
      >
        <div className="careers-wrap">
          <h2 id="careers-roles-title">Open roles</h2>
          <p className="careers-section-lead">
            Full-time openings with Webologyx Technologies. Pick a role for the
            full description and how to apply.
          </p>

          <div
            className="careers-filters"
            role="tablist"
            aria-label="Filter by department"
          >
            {departmentFilters.map((item) => {
              const active = department === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "is-active" : undefined}
                  onClick={() => setDepartment(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <p className="careers-empty">No open roles in this department right now.</p>
          ) : (
            <ul className="careers-job-list">
              {filtered.map((job) => (
                <li key={job.slug}>
                  <Link
                    href={`/careers/${job.slug}`}
                    className="careers-job-link"
                  >
                    <div>
                      <h3 className="careers-job-title">{job.title}</h3>
                      <p className="careers-job-meta">
                        {job.team} · {job.typeLabel}
                        {job.experience ? ` · ${job.experience}` : ""} ·{" "}
                        {job.location}
                      </p>
                      {job.excerpt ? (
                        <p className="careers-job-excerpt">{job.excerpt}</p>
                      ) : null}
                    </div>
                    <div className="careers-job-aside">
                      <span className="careers-job-badge">
                        {job.departmentLabel}
                      </span>
                      <span className="careers-job-cta">
                        View role
                        <ArrowUpRight
                          size={15}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section
        className="careers-section careers-faq"
        aria-labelledby="careers-faq-title"
      >
        <div className="careers-wrap">
          <h2 id="careers-faq-title">Hiring FAQ</h2>
          <div className="careers-faq-list">
            {careersFaqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="careers-wrap">
        <aside className="careers-cta" aria-labelledby="careers-cta-title">
          <h2 id="careers-cta-title">Do not see your role?</h2>
          <p>
            Tell us what you build and what you want next. {brandName} reviews
            open applications year-round.
          </p>
          <div className="careers-cta-actions">
            <a
              href={`mailto:${careersHiringEmail}?subject=${encodeURIComponent(
                `Open application — ${brandName}`
              )}`}
              className="careers-btn careers-btn-primary"
            >
              Email {careersHiringEmail}
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <Link href="/about-us" className="careers-btn careers-btn-secondary">
              Learn about us
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
