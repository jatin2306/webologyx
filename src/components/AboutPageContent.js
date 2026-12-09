import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import LeadershipSpotlight from "./LeadershipSpotlight";
import { officePhotos } from "@/data/teamMembers";
import { founder } from "@/data/leadership";
import { allOffices, formatOfficeBlock } from "@/data/offices";
import {
  aboutStats,
  aboutStory,
  aboutChapters,
  aboutMission,
  aboutValues,
  aboutDomains,
  aboutEngagement,
  aboutCulture,
  aboutTimeline,
  aboutOfficeNotes,
  aboutOfficeCities,
  aboutFaqs,
} from "@/data/aboutPage";
import { buildFaqPageJsonLd } from "@/data/seoCatalog";
import { brandAlternateNames, brandName, brandShort, siteUrl } from "@/data/site";
import "./about-page.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

const photoById = Object.fromEntries(officePhotos.map((p) => [p.id, p]));
const heroPhoto = photoById.team || officePhotos[0];
const storyPhotos = ["corridor", "celebration", "standup"]
  .map((id) => photoById[id])
  .filter(Boolean);
const culturePhotos = ["standup", "review", "celebration", "corridor", "floor"]
  .map((id) => photoById[id])
  .filter(Boolean);
const orderedOffices = [...allOffices].sort(
  (a, b) => Number(b.id === "noida") - Number(a.id === "noida")
);

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${siteUrl}/about-us#page`,
      name: `About ${brandName}`,
      description: aboutStory.lead,
      url: `${siteUrl}/about-us`,
      mainEntity: {
        "@type": "Organization",
        name: brandName,
        alternateName: [brandShort, ...brandAlternateNames],
        url: `${siteUrl}/`,
        foundingDate: String(founder.startedYear),
        founder: { "@id": `${siteUrl}/about-us#founder` },
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/about-us#founder`,
      name: founder.name,
      jobTitle: founder.role,
      image: `${siteUrl}${founder.photo}`,
      worksFor: { "@id": `${siteUrl}/#organization` },
      description: founder.shortBio,
      url: `${siteUrl}${founder.href}`,
    },
    buildFaqPageJsonLd(aboutFaqs, `${siteUrl}/about-us`),
  ],
};

export default function AboutPageContent() {
  return (
    <div className={`about-page ${wxSerif.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* Hero */}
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
        </div>
        <div className="ap-hero-veil" aria-hidden="true" />
        <div className="ap-hero-frame">
          <div className="ap-hero-copy">
            <p id="ap-hero-brand" className="ap-hero-brand">
              Webologyx Technologies
            </p>
            <h1 className="ap-hero-title">
              The engineering partner that <em>ships what it promises</em>
            </h1>
            <p className="ap-hero-lead">
              Product squads for web, mobile, and AI — from Noida to New York
              and London.
            </p>
            <div className="ap-actions">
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
        </div>
      </section>

      {/* Proof */}
      <section className="ap-proof" aria-label="Company highlights">
        <ul className="ap-proof-list">
          {aboutStats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <em>{stat.detail}</em>
            </li>
          ))}
        </ul>
      </section>

      {/* Story */}
      <section className="ap-block ap-story" id="our-story" aria-labelledby="ap-story-title">
        <div className="ap-wrap ap-story-grid">
          <div className="ap-story-copy">
            <p className="ap-eyebrow">Our story</p>
            <p className="ap-quote">{aboutStory.manifesto}</p>
            <h2 id="ap-story-title">{aboutStory.heading}</h2>
            <p className="ap-lead">{aboutStory.lead}</p>
            <div className="ap-prose">
              {aboutStory.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="ap-story-side">
            <p className="ap-side-title">{aboutStory.asideTitle}</p>
            <ul>
              {aboutStory.asidePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="ap-story-shots" aria-hidden="true">
              {storyPhotos.map((photo) => (
                <div key={photo.id} className="ap-shot">
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 45vw, 200px"
                  />
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Promises */}
      <section className="ap-block ap-promises" aria-labelledby="ap-promises-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">How we work</p>
            <h2 id="ap-promises-title">
              Three promises we keep <em>on every build</em>
            </h2>
            <p className="ap-lead">
              Standards we use when estimating, reviewing architecture, and
              deciding what ships this sprint.
            </p>
          </header>
          <div className="ap-promise-grid">
            {aboutChapters.map((chapter) => {
              const photo = photoById[chapter.photoId];
              return (
                <article key={chapter.id} className="ap-promise">
                  <div className="ap-promise-photo">
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                      />
                    ) : null}
                    <span aria-hidden="true">{chapter.number}</span>
                  </div>
                  <p className="ap-promise-label">{chapter.kicker}</p>
                  <h3>
                    {chapter.title} <em>{chapter.titleEm}</em>
                  </h3>
                  <p>{chapter.text}</p>
                  <ul>
                    {chapter.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="ap-mission" aria-labelledby="ap-mission-title">
        <div className="ap-wrap ap-mission-grid">
          <div>
            <p className="ap-eyebrow ap-eyebrow-light">Mission</p>
            <h2 id="ap-mission-title">{aboutMission.statement}</h2>
          </div>
          <div>
            <p className="ap-eyebrow ap-eyebrow-light">Vision</p>
            <p className="ap-mission-vision">{aboutMission.vision}</p>
            <p className="ap-mission-note">{aboutMission.detail}</p>
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="ap-block ap-engage" aria-labelledby="ap-engage-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">Engagement</p>
            <h2 id="ap-engage-title">
              How an engagement <em>actually feels</em>
            </h2>
            <p className="ap-lead">{aboutEngagement.lead}</p>
          </header>
          <ol className="ap-steps">
            {aboutEngagement.steps.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Domains */}
      <section className="ap-block ap-domains" aria-labelledby="ap-domains-title">
        <div className="ap-wrap">
          <header className="ap-head ap-head-row">
            <div>
              <p className="ap-eyebrow">Where we go deep</p>
              <h2 id="ap-domains-title">
                Industries we know by <em>shipping inside them</em>
              </h2>
            </div>
            <Link href="/work" className="ap-link">
              Browse featured work
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden />
            </Link>
          </header>
          <ul className="ap-domain-list">
            {aboutDomains.map((domain) => (
              <li key={domain.name}>
                <div>
                  <strong>{domain.name}</strong>
                  <span>{domain.note}</span>
                </div>
                <p>{domain.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Culture */}
      <section className="ap-block ap-culture" aria-labelledby="ap-culture-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">Inside the studio</p>
            <h2 id="ap-culture-title">
              A studio that still looks like a <em>studio</em>
            </h2>
            <p className="ap-lead">{aboutCulture.lead}</p>
          </header>
        </div>
        <div className="ap-gallery" aria-label="Life at Webologyx Technologies">
          <div className="ap-gallery-track">
            {[...culturePhotos, ...culturePhotos].map((photo, i) => (
              <figure
                key={`${photo.id}-${i}`}
                aria-hidden={i >= culturePhotos.length ? true : undefined}
              >
                <Image
                  src={photo.src}
                  alt={i >= culturePhotos.length ? "" : photo.alt}
                  width={640}
                  height={420}
                  sizes="(max-width: 768px) 70vw, 320px"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="ap-block ap-values" aria-labelledby="ap-values-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">What we refuse to dilute</p>
            <h2 id="ap-values-title">
              Values that show up in <em>standups and PRs</em>
            </h2>
            <p className="ap-lead">
              If a value can’t survive a late Friday incident, it isn’t a value
              — it’s marketing.
            </p>
          </header>
          <div className="ap-value-grid">
            {aboutValues.map((value, i) => (
              <article key={value.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="ap-block ap-timeline" aria-labelledby="ap-timeline-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">The arc</p>
            <h2 id="ap-timeline-title">
              From a Noida studio to a <em>global rhythm</em>
            </h2>
          </header>
          <ol className="ap-timeline-list">
            {aboutTimeline.map((item) => (
              <li key={item.title}>
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* People */}
      <section className="ap-block ap-people" aria-labelledby="ap-people-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">People</p>
            <h2 id="ap-people-title">
              Founded by Neeraj Singh — still <em>close to the work</em>
            </h2>
            <p className="ap-lead">
              Since 2015, our Founder &amp; CEO has steered Webologyx
              Technologies through 12+ years of product engineering — strategy
              that still reaches architecture and the releases clients ship.
            </p>
          </header>
          <LeadershipSpotlight />
        </div>
      </section>

      {/* Offices */}
      <section className="ap-block ap-offices" aria-labelledby="ap-offices-title">
        <div className="ap-wrap">
          <header className="ap-head">
            <p className="ap-eyebrow">Presence</p>
            <h2 id="ap-offices-title">
              Close for workshops. Spread for <em>time zones</em>.
            </h2>
            <p className="ap-lead">
              Noida carries the engineering floor. New York and London keep
              stakeholders in the room.
            </p>
          </header>
          <div className="ap-office-grid">
            {orderedOffices.map((office) => (
              <article
                key={office.id}
                className={office.id === "noida" ? "is-hq" : undefined}
              >
                <h3>{aboutOfficeCities[office.id] || office.label}</h3>
                <p className="ap-office-tag">
                  {office.id === "noida" ? "Headquarters" : office.label}
                </p>
                <p className="ap-office-note">
                  {aboutOfficeNotes[office.id] || ""}
                </p>
                <p className="ap-office-addr">{formatOfficeBlock(office)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ap-block ap-faq" aria-labelledby="ap-faq-title">
        <div className="ap-wrap ap-faq-grid">
          <header className="ap-head">
            <p className="ap-eyebrow">FAQ</p>
            <h2 id="ap-faq-title">
              Straight answers before the <em>first call</em>
            </h2>
            <p className="ap-lead">
              Curious about how we work or whether we can embed with your team?
              Start here.
            </p>
          </header>
          <div className="ap-faq-list">
            {aboutFaqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="ap-close" aria-labelledby="ap-close-title">
        <div className="ap-wrap ap-close-inner">
          <p className="ap-eyebrow ap-eyebrow-light">Next step</p>
          <h2 id="ap-close-title">
            Bring us the problem you <em>can’t ignore</em>.
          </h2>
          <p className="ap-close-lead">
            Starting fresh, modernizing legacy, or scaling what already works —
            we’ll define the path and ship with a squad that stays accountable
            after launch.
          </p>
          <div className="ap-actions">
            <Link href="/book-a-call" className="ap-btn ap-btn-light">
              Book a 30-minute call
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden />
            </Link>
            <Link href="/contact-us" className="ap-btn ap-btn-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
