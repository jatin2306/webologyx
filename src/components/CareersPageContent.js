import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import {
  careerRoles,
  careersBenefits,
  careersFaqs,
  careersHero,
  careersHiringEmail,
  careersWhy,
} from "@/data/careersPage";
import { buildFaqPageJsonLd } from "@/data/seoCatalog";
import {
  brandName,
  buildOrganizationSchema,
  organizationRef,
  siteUrl,
} from "@/data/site";
import "./careers-page.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const careersUrl = `${siteUrl}/careers`;
const datePosted = "2026-12-10";

function buildJobPostingJsonLd(role) {
  const description = [
    role.summary,
    "",
    "Responsibilities:",
    ...role.responsibilities.map((item) => `• ${item}`),
    "",
    "Requirements:",
    ...role.requirements.map((item) => `• ${item}`),
  ].join("\n");

  return {
    "@type": "JobPosting",
    "@id": `${careersUrl}#${role.id}`,
    title: role.title,
    description,
    datePosted,
    validThrough: "2027-06-10",
    employmentType: role.type,
    hiringOrganization: buildOrganizationSchema(),
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    applicantLocationRequirements: {
      "@type": "Country",
      name: "IN",
    },
    jobLocationType: "TELECOMMUTE",
    url: `${careersUrl}#${role.id}`,
    directApply: false,
    identifier: {
      "@type": "PropertyValue",
      name: brandName,
      value: role.id,
    },
  };
}

const careersJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${careersUrl}#page`,
      url: careersUrl,
      name: `Careers | ${brandName}`,
      description: careersHero.lead,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: organizationRef(),
      mainEntity: { "@id": `${careersUrl}#roles` },
    },
    {
      "@type": "ItemList",
      "@id": `${careersUrl}#roles`,
      name: `Open roles at ${brandName}`,
      numberOfItems: careerRoles.length,
      itemListElement: careerRoles.map((role, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${careersUrl}#${role.id}`,
        name: role.title,
        item: { "@id": `${careersUrl}#${role.id}` },
      })),
    },
    ...careerRoles.map(buildJobPostingJsonLd),
    buildFaqPageJsonLd(careersFaqs, careersUrl),
  ],
};

function applyHref(roleTitle) {
  const subject = encodeURIComponent(`${roleTitle} application — ${brandName}`);
  return `mailto:${careersHiringEmail}?subject=${subject}`;
}

export default function CareersPageContent() {
  return (
    <div className={`careers-page ${wxSerif.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careersJsonLd) }}
      />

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

      <section
        className="careers-section"
        aria-labelledby="careers-why-title"
      >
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
            Practical support for engineers who want to grow while shipping.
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
            Full-time openings with Webologyx Technologies. Do not see a perfect
            match? Send an open application anyway.
          </p>

          <div className="careers-roles">
            {careerRoles.map((role) => (
              <article
                key={role.id}
                id={role.id}
                className="careers-role"
              >
                <div className="careers-role-top">
                  <div>
                    <h3>{role.title}</h3>
                    <p className="careers-role-meta">
                      {role.team} · {role.typeLabel} · {role.experience} ·{" "}
                      {role.location}
                    </p>
                  </div>
                  <a
                    href={applyHref(role.title)}
                    className="careers-btn careers-btn-primary"
                  >
                    Apply
                    <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
                <p className="careers-role-summary">{role.summary}</p>
                <div className="careers-role-cols">
                  <div>
                    <h4>You will</h4>
                    <ul>
                      {role.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>You bring</h4>
                    <ul>
                      {role.requirements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="careers-role-apply">
                  <a
                    href={applyHref(role.title)}
                    className="careers-btn careers-btn-primary"
                  >
                    Email your application
                    <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                  <Link
                    href="/contact-us"
                    className="careers-btn careers-btn-secondary"
                  >
                    Contact the team
                  </Link>
                </div>
              </article>
            ))}
          </div>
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
            Tell us what you build and what you want next. Webologyx Technologies
            reviews open applications for strong engineers year-round.
          </p>
          <div className="careers-cta-actions">
            <a
              href={`mailto:${careersHiringEmail}?subject=${encodeURIComponent(
                `Open application — ${brandName}`
              )}`}
              className="careers-btn careers-btn-primary"
            >
              Send your resume to {careersHiringEmail}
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
