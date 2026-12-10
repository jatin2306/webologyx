import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { brandName } from "@/data/site";
import "./careers-page.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

function applyHref(job) {
  const subject = encodeURIComponent(`${job.title} application — ${brandName}`);
  return `mailto:${job.applyEmail}?subject=${subject}`;
}

export default function CareersJobContent({ job, related = [] }) {
  if (!job) return null;

  return (
    <div className={`careers-page careers-page--job ${wxSerif.variable}`}>
      <article className="careers-job-page">
        <div className="careers-wrap careers-wrap--narrow">
          <nav className="careers-job-nav" aria-label="Job navigation">
            <Link href="/careers" className="careers-job-back">
              <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
              Back to Careers
            </Link>
          </nav>

          <header className="careers-job-header">
            <p className="careers-job-tag">{job.departmentLabel}</p>
            <h1>{job.title}</h1>
            {job.excerpt ? (
              <p className="careers-job-lead">{job.excerpt}</p>
            ) : null}
            <div className="careers-job-facts">
              <span>{job.team}</span>
              <span aria-hidden="true">·</span>
              <span>{job.typeLabel}</span>
              {job.experience ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{job.experience}</span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{job.location}</span>
            </div>
            <div className="careers-hero-actions" style={{ marginTop: "1.25rem" }}>
              <a href={applyHref(job)} className="careers-btn careers-btn-primary">
                Apply now
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <Link href="/careers" className="careers-btn careers-btn-secondary">
                All openings
              </Link>
            </div>
          </header>

          <div
            className="careers-job-body"
            dangerouslySetInnerHTML={{ __html: job.bodyHtml }}
          />

          <aside className="careers-job-apply">
            <h2>Ready to apply?</h2>
            <p>
              Send your resume to {job.applyEmail}. Mention{" "}
              <strong>{job.title}</strong> in the subject so HR can route it
              quickly.
            </p>
            <div className="careers-job-apply-actions">
              <a href={applyHref(job)} className="careers-btn careers-btn-primary">
                Email {job.applyEmail}
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <Link href="/contact-us" className="careers-btn careers-btn-secondary">
                Contact us
              </Link>
            </div>
          </aside>

          {related.length > 0 ? (
            <section
              className="careers-related"
              aria-labelledby="careers-related-title"
            >
              <h2 id="careers-related-title">More openings</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/careers/${item.slug}`}>
                      <strong>{item.title}</strong>
                      <span>
                        {item.departmentLabel} · {item.typeLabel}
                        {item.experience ? ` · ${item.experience}` : ""}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
    </div>
  );
}
