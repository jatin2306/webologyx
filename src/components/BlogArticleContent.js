import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { brandName } from "@/data/site";
import "./blog-page.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-wx-serif",
  display: "swap",
});

function hasUsableImage(src) {
  return Boolean(
    src &&
      typeof src === "string" &&
      src.trim() &&
      src !== "undefined" &&
      src !== "null" &&
      (src.startsWith("/") || /^https?:\/\//i.test(src))
  );
}

export default function BlogArticleContent({ post, related = [] }) {
  if (!post) return null;

  const showPhoto = hasUsableImage(post.featuredImage);

  return (
    <div className={`blog-page blog-page--article ${wxSerif.variable}`}>
      <article
        className="blog-article"
        itemScope
        itemType="https://schema.org/BlogPosting"
      >
        <meta itemProp="datePublished" content={post.date} />
        <meta itemProp="dateModified" content={post.dateModified || post.date} />
        <meta itemProp="headline" content={post.title} />
        <meta itemProp="description" content={post.excerpt} />
        <div className="blog-wrap blog-wrap--article">
          <nav className="blog-article-nav" aria-label="Article navigation">
            <Link href="/blog" className="blog-article-back">
              <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
              Back to Blogs
            </Link>
          </nav>

          <header className="blog-article-header">
            <p className="blog-article-tag">{post.categoryLabel}</p>
            <h1 itemProp="headline">{post.title}</h1>
            <p className="blog-article-lead" itemProp="description">
              {post.excerpt}
            </p>
            <div className="blog-article-meta">
              <span
                itemProp="author"
                itemScope
                itemType="https://schema.org/Person"
              >
                <span itemProp="name">{post.author || brandName}</span>
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date} itemProp="datePublished">
                {post.dateLabel}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readMins} min read</span>
            </div>
          </header>

          {showPhoto ? (
            <div className="blog-article-banner blog-article-banner--photo">
              <Image
                src={post.featuredImage}
                alt={`${post.title} — Webologyx Technologies blog`}
                fill
                sizes="(max-width: 860px) 100vw, 760px"
                className="blog-article-photo"
                priority
              />
            </div>
          ) : null}

          <div
            className="blog-article-body blog-prose"
            itemProp="articleBody"
            dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
          />

          <aside className="blog-article-cta">
            <p className="blog-article-cta-label">Next step</p>
            <h2>Building something similar?</h2>
            <p>
              Talk with the {brandName} team about scope, stack, and delivery —
              from Noida HQ with New York and London presence.
            </p>
            <div className="blog-article-cta-actions">
              <Link href="/book-a-call" className="blog-article-cta-primary">
                Book a 30-minute call
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </Link>
              <Link href="/contact-us" className="blog-article-cta-secondary">
                Contact us
              </Link>
            </div>
          </aside>

          {related.length > 0 ? (
            <section
              className="blog-related"
              aria-labelledby="blog-related-title"
            >
              <div className="blog-related-head">
                <h2 id="blog-related-title">More from Blogs</h2>
                <Link href="/blog">View all</Link>
              </div>
              <ul className="blog-related-list">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}`}>
                      <span className="blog-card-tag">{item.categoryLabel}</span>
                      <strong>{item.title}</strong>
                      <span className="blog-meta">
                        {item.dateLabel} · {item.readMins} min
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
