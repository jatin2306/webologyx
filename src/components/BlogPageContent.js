"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight, Search } from "lucide-react";
import { blogCategories } from "@/data/blogPosts";
import { blogFaqs } from "@/data/blogFaqs";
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

function CoverArt({ cover, label, image, title, categoryLabel }) {
  if (hasUsableImage(image)) {
    return (
      <div className="blog-cover blog-cover--photo">
        <Image
          src={image}
          alt={title || ""}
          fill
          sizes="(max-width: 860px) 100vw, 50vw"
          className="blog-cover-photo"
        />
        {label ? <span className="blog-cover-time">{label}</span> : null}
      </div>
    );
  }

  return (
    <div
      className={`blog-cover blog-cover--${cover || "navy"}`}
      aria-hidden="true"
    >
      <span className="blog-cover-glow" />
      {categoryLabel ? (
        <span className="blog-cover-label">{categoryLabel}</span>
      ) : null}
      {label ? <span className="blog-cover-time">{label}</span> : null}
    </div>
  );
}

function NewsletterBar() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const onSubmit = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("ok");
    setEmail("");
  };

  return (
    <aside className="blog-news" aria-labelledby="blog-news-title">
      <div className="blog-news-copy">
        <h2 id="blog-news-title">Get new articles in your inbox</h2>
        <p>Short notes on software, AI, and shipping from {brandName}.</p>
      </div>
      <form className="blog-news-form" onSubmit={onSubmit} noValidate>
        <label className="sr-only" htmlFor="blog-news-email">
          Work email
        </label>
        <input
          id="blog-news-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-invalid={status === "error"}
        />
        <button type="submit">Subscribe</button>
      </form>
      {status === "ok" ? (
        <p className="blog-news-note" role="status">
          Thanks — we&apos;ll send practical notes from the {brandName} team.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="blog-news-note blog-news-note--error" role="alert">
          Enter a valid work email to subscribe.
        </p>
      ) : null}
    </aside>
  );
}

export default function BlogPageContent({ posts = [] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const featured = posts.find((post) => post.featured) || posts[0] || null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== "all" && post.category !== category) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q) ||
        (post.tags || []).some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [posts, query, category]);

  const showFeatured =
    featured &&
    filtered.some((post) => post.slug === featured.slug) &&
    (category === "all" || featured.category === category) &&
    !query.trim();

  const gridPosts = showFeatured
    ? filtered.filter((post) => post.slug !== featured.slug)
    : filtered;

  return (
    <div className={`blog-page ${wxSerif.variable}`}>
      <section className="blog-hero" aria-labelledby="blog-hero-title">
        <div className="blog-wrap">
          <p className="blog-eyebrow">Webologyx Technologies</p>
          <h1 id="blog-hero-title" className="blog-hero-title">
            Blogs
          </h1>
          <p className="blog-hero-sub">
            Insights on <em>software, AI and growth</em>
          </p>
          <p className="blog-hero-lead">
            Practical articles from the Webologyx Technologies team on software
            development, AI, mobile apps, and SEO — 12+ years shipping products.
          </p>

          <div className="blog-tools">
            <label className="blog-search">
              <Search size={18} strokeWidth={2} aria-hidden="true" />
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                placeholder="Search articles"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </label>

            <div
              className="blog-filters"
              role="tablist"
              aria-label="Article categories"
            >
              {blogCategories.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={active ? "is-active" : undefined}
                    onClick={() => setCategory(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="blog-list" aria-label="Articles">
        <div className="blog-wrap">
          {filtered.length === 0 ? (
            <p className="blog-empty">No articles match that search.</p>
          ) : null}

          {showFeatured ? (
            <article className="blog-featured">
              <Link
                href={`/blog/${featured.slug}`}
                className="blog-featured-media"
                tabIndex={-1}
                aria-hidden="true"
              >
                <CoverArt
                  cover={featured.cover}
                  image={featured.featuredImage}
                  title={featured.title}
                  categoryLabel={featured.categoryLabel}
                  label={`${featured.readMins} min`}
                />
              </Link>
              <div className="blog-featured-copy">
                <p className="blog-kicker">Featured</p>
                <h2>
                  <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>
                <p>{featured.excerpt}</p>
                <div className="blog-featured-foot">
                  <p className="blog-meta">
                    {featured.dateLabel} · {featured.readMins} min read
                  </p>
                  <Link href={`/blog/${featured.slug}`} className="blog-read-link">
                    Read article
                    <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ) : null}

          {gridPosts.length > 0 ? (
            <ul className="blog-grid">
              {gridPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="blog-card">
                    <div className="blog-card-media" aria-hidden="true">
                      <CoverArt
                        cover={post.cover}
                        image={post.featuredImage}
                        title={post.title}
                        categoryLabel={post.categoryLabel}
                      />
                    </div>
                    <div className="blog-card-body">
                      <p className="blog-card-tag">{post.categoryLabel}</p>
                      <h3>{post.title}</h3>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                      <p className="blog-meta">
                        {post.dateLabel} · {post.readMins} min
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          <NewsletterBar />

          <section className="blog-faq" aria-labelledby="blog-faq-title">
            <h2 id="blog-faq-title">Blogs FAQ</h2>
            <div className="blog-faq-list">
              {blogFaqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
