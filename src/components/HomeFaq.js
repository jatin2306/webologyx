import { buildFaqPageJsonLd, siteFaqs } from "@/data/seoCatalog";
import { siteUrl } from "@/data/site";
import "./home-faq.css";

export default function HomeFaq() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    ...buildFaqPageJsonLd(siteFaqs, `${siteUrl}/`),
  };

  return (
    <section className="home-faq" id="faq" aria-labelledby="home-faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="home-faq-shell">
        <header className="home-faq-head">
          <p className="home-faq-eyebrow">FAQ</p>
          <h2 id="home-faq-title">Common questions about our IT and software services</h2>
          <p className="home-faq-lead">
            From brand name spellings to web, mobile, AI, and how to hire a team —
            quick answers before you reach out.
          </p>
        </header>
        <div className="home-faq-list">
          {siteFaqs.map((item) => (
            <details key={item.q} className="home-faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
