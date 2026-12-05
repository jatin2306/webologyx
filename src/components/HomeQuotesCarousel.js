"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import testimonials from "@/data/testimonials.json";

function pageSizeForWidth(width) {
  if (width < 700) return 1;
  if (width < 980) return 2;
  return 3;
}

export default function HomeQuotesCarousel() {
  const [pageSize, setPageSize] = useState(3);
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(testimonials.length / pageSize));

  useEffect(() => {
    const sync = () => {
      const next = pageSizeForWidth(window.innerWidth);
      setPageSize((prev) => (prev === next ? prev : next));
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    setPage(0);
  }, [pageSize]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [totalPages]);

  const start = page * pageSize;
  const visible = testimonials.slice(start, start + pageSize);

  return (
    <div className="after-quote-carousel">
      <div className="after-quote-bento" data-count={visible.length} key={`${page}-${pageSize}`}>
        {visible.map((quote, index) => (
          <article
            key={`${quote.name}-${page}`}
            className={`after-quote-card${index === 0 ? " is-featured" : ""}`}
          >
            {index === 0 ? (
              <span className="after-quote-glyph" aria-hidden="true">
                &ldquo;
              </span>
            ) : null}
            <span className="after-quote-tag">{quote.category}</span>
            <p>{quote.text}</p>
            <div className="after-quote-person">
              <span className="after-quote-mark" aria-hidden="true">
                {quote.name.slice(0, 1)}
              </span>
              <span>
                <strong>{quote.name}</strong>
                {quote.designation}, {quote.company}
              </span>
            </div>
          </article>
        ))}

        <aside className="after-quote-cta">
          <p>
            Want results like these? <em>Let&apos;s talk.</em>
          </p>
          <Link href="#home-contact" className="after-quote-cta-btn">
            Start your project
            <span aria-hidden="true">
              <ArrowRight size={14} strokeWidth={2.4} />
            </span>
          </Link>
        </aside>
      </div>

      <div className="after-quote-nav" role="group" aria-label="Testimonials carousel">
        <button
          type="button"
          className="after-quote-nav-btn"
          aria-label="Previous testimonials"
          onClick={() => setPage((prev) => (prev - 1 + totalPages) % totalPages)}
        >
          <ArrowLeft size={16} strokeWidth={2.4} />
        </button>

        <div className="after-quote-dots">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`after-quote-dot${i === page ? " is-active" : ""}`}
              aria-label={`Go to testimonials page ${i + 1}`}
              aria-current={i === page ? "true" : undefined}
              onClick={() => setPage(i)}
            />
          ))}
        </div>

        <button
          type="button"
          className="after-quote-nav-btn"
          aria-label="Next testimonials"
          onClick={() => setPage((prev) => (prev + 1) % totalPages)}
        >
          <ArrowRight size={16} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}
