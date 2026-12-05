import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import LeadershipSpotlight from "./LeadershipSpotlight";
import { officePhotos } from "@/data/teamMembers";
import { allOffices, formatOfficeBlock } from "@/data/offices";
import {
  aboutStats,
  aboutStory,
  aboutChapters,
  aboutMission,
  aboutValues,
  aboutDomains,
  aboutTimeline,
  aboutFaqs,
} from "@/data/aboutPage";
import { brandName } from "@/data/site";
import "./about-page.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const heroPhoto = officePhotos.find((p) => p.id === "team") || officePhotos[0];
const galleryPhotos = officePhotos.filter((p) => p.id !== heroPhoto.id).slice(0, 4);

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${brandName}`,
  description: aboutStory.lead,
  mainEntity: {
    "@type": "Organization",
    name: brandName,
    url: "https://www.webologyx.com/",
  },
};

export default function AboutPageContent() {
  return (
    <div className={`about-page ${wxSerif.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* ── Hero: brand + one line + CTA + full-bleed image ── */}
      <section className="ap-hero" aria-labelledby="ap-hero-brand">
        <div className="ap-hero-media" aria-hidden="true">
          <Image
            src={heroPhoto.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ap-hero-img"
          />
          <div className="ap-hero-shade" />
        </div>
        <div className="ap-hero-inner">
          <p id="ap-hero-brand" className="ap-hero-brand">
            Webologyx
          </p>
          <h1 className="ap-hero-title">
            The engineering partner that{" "}
            <em>ships what it promises</em>
          </h1>
          <p className="ap-hero-lead">
            Product squads for web, mobile, and AI — from Noida to New York and
            London.
          </p>
          <div className="ap-hero-actions">
            <Link href="/book-a-call" className="ap-btn ap-btn-primary">
              Book a call
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden />
            </Link>
            <Link href="/work" className="ap-btn ap-btn-ghost">
              See the work
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden />
            </Link>
          </div>
        </div>
        <a href="#our-story" className="ap-hero-scroll" aria-label="Continue to our story">
          <span />
          Read on
        </a>
      </section>

      {/* ── Proof strip ── */}
      <section className="ap-proof" aria-label="Company highlights">
        <ul className="ap-proof-list">
          {aboutStats.map((stat) => (
            <li key={stat.label} className="ap-proof-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Story ── */}
      <section className="ap-section ap-story" id="our-story" aria-labelledby="ap-story-title">
        <div className="ap-shell">
          <p className="ap-kicker">Our story</p>
          <h2 id="ap-story-title" className="ap-display">
            {aboutStory.heading}
          </h2>
          <p className="ap-lead">{aboutStory.lead}</p>
          <div className="ap-story-columns">
            {aboutStory.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapters ── */}
      <section className="ap-section ap-chapters" aria-labelledby="ap-chapters-title">
        <div className="ap-shell">
          <p className="ap-kicker">How we work when no one is watching</p>
          <h2 id="ap-chapters-title" className="ap-display ap-display-sm">
            Three promises we keep <em>on every build</em>
          </h2>
          <ol className="ap-chapter-list">
            {aboutChapters.map((chapter) => (
              <li key={chapter.id} className="ap-chapter">
                <p className="ap-chapter-kicker">{chapter.kicker}</p>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Mission band ── */}
      <section className="ap-mission" aria-labelledby="ap-mission-title">
        <div className="ap-shell ap-mission-grid">
          <div>
            <p className="ap-kicker ap-kicker-on-dark">Mission</p>
            <h2 id="ap-mission-title" className="ap-mission-title">
              {aboutMission.mission}
            </h2>
          </div>
          <div>
            <p className="ap-kicker ap-kicker-on-dark">Vision</p>
            <p className="ap-mission-vision">{aboutMission.vision}</p>
          </div>
        </div>
      </section>

      {/* ── Domains ── */}
      <section className="ap-section ap-domains" aria-labelledby="ap-domains-title">
        <div className="ap-shell">
          <p className="ap-kicker">Where we go deep</p>
          <h2 id="ap-domains-title" className="ap-display ap-display-sm">
            Industries we know by <em>shipping inside them</em>
          </h2>
          <ul className="ap-domain-list">
            {aboutDomains.map((domain) => (
              <li key={domain.name}>
                <strong>{domain.name}</strong>
                <span>{domain.note}</span>
              </li>
            ))}
          </ul>
          <Link href="/work" className="ap-text-link">
            Browse featured work
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden />
          </Link>
        </div>
      </section>

      {/* ── Gallery atmosphere ── */}
      <section className="ap-gallery" aria-label="Life at Webologyx">
        <div className="ap-gallery-track">
          {[...galleryPhotos, ...galleryPhotos].map((photo, index) => (
            <figure
              key={`${photo.id}-${index}`}
              className="ap-gallery-item"
              aria-hidden={index >= galleryPhotos.length ? true : undefined}
            >
              <Image
                src={photo.src}
                alt={index >= galleryPhotos.length ? "" : photo.alt}
                width={720}
                height={480}
                sizes="(max-width: 768px) 80vw, 360px"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Values ── */}
      <section className="ap-section ap-values" aria-labelledby="ap-values-title">
        <div className="ap-shell">
          <p className="ap-kicker">What we refuse to dilute</p>
          <h2 id="ap-values-title" className="ap-display ap-display-sm">
            Values that show up in <em>standups and pull requests</em>
          </h2>
          <div className="ap-values-list">
            {aboutValues.map((value, index) => (
              <article key={value.title} className="ap-value">
                <span className="ap-value-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="ap-section ap-timeline" aria-labelledby="ap-timeline-title">
        <div className="ap-shell">
          <p className="ap-kicker">The arc</p>
          <h2 id="ap-timeline-title" className="ap-display ap-display-sm">
            From a Noida studio to a <em>global delivery rhythm</em>
          </h2>
          <ol className="ap-timeline-list">
            {aboutTimeline.map((item) => (
              <li key={item.title}>
                <span className="ap-timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="ap-section ap-people" aria-labelledby="ap-people-title">
        <div className="ap-shell">
          <p className="ap-kicker">People</p>
          <h2 id="ap-people-title" className="ap-display ap-display-sm">
            Leadership that still <em>touches the product</em>
          </h2>
          <div className="ap-leadership">
            <LeadershipSpotlight />
          </div>
        </div>
      </section>

      {/* ── Offices ── */}
      <section className="ap-section ap-offices" aria-labelledby="ap-offices-title">
        <div className="ap-shell">
          <p className="ap-kicker">Presence</p>
          <h2 id="ap-offices-title" className="ap-display ap-display-sm">
            Close enough for workshops. Spread enough for <em>time zones</em>.
          </h2>
          <div className="ap-office-list">
            {allOffices.map((office) => (
              <article key={office.id} className="ap-office">
                <h3>{office.label}</h3>
                <p>{formatOfficeBlock(office)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="ap-section ap-faq" aria-labelledby="ap-faq-title">
        <div className="ap-shell ap-faq-grid">
          <div>
            <p className="ap-kicker">FAQ</p>
            <h2 id="ap-faq-title" className="ap-display ap-display-sm">
              Straight answers before the first call
            </h2>
          </div>
          <div className="ap-faq-list">
            {aboutFaqs.map((item) => (
              <details key={item.q} className="ap-faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="ap-close" aria-labelledby="ap-close-title">
        <div className="ap-shell ap-close-inner">
          <p className="ap-kicker ap-kicker-on-dark">Next step</p>
          <h2 id="ap-close-title" className="ap-close-title">
            Bring us the problem you can’t ignore.
          </h2>
          <p className="ap-close-lead">
            Whether you are starting fresh, modernizing a legacy system, or
            scaling what already works — we’ll help you define the path and move
            toward production.
          </p>
          <div className="ap-hero-actions">
            <Link href="/book-a-call" className="ap-btn ap-btn-light">
              Book a 30-minute call
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden />
            </Link>
            <Link href="/contact-us" className="ap-btn ap-btn-ghost-light">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
