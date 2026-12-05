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

const tilts = [-2.2, 1.6, -1.4, 2, -1.8, 1.2];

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
    <div className="after-notes-carousel">
      <div className="after-notes-board" data-count={visible.length} key={`${page}-${pageSize}`}>
        {visible.map((quote, index) => (
          <article
            key={`${quote.name}-${page}`}
            className="after-note"
            style={{ "--note-tilt": `${tilts[(start + index) % tilts.length]}deg` }}
          >
            <span className="after-note-tape" aria-hidden="true" />
            <p className="after-note-cat">{quote.category}</p>
            <p className="after-note-text">{quote.text}</p>
            <div className="after-note-person">
              <strong>{quote.name}</strong>
              <span>
                {quote.designation}, {quote.company}
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="after-notes-cta">
        Want results like these?{" "}
        <Link href="#home-contact">
          Let&apos;s talk <span aria-hidden="true">→</span>
        </Link>
      </p>

      <div className="after-notes-nav" role="group" aria-label="Testimonials carousel">
        <button
          type="button"
          className="after-notes-nav-btn"
          aria-label="Previous testimonials"
          onClick={() => setPage((prev) => (prev - 1 + totalPages) % totalPages)}
        >
          <ArrowLeft size={16} strokeWidth={2.4} />
        </button>

        <div className="after-notes-dots">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`after-notes-dot${i === page ? " is-active" : ""}`}
              aria-label={`Go to testimonials page ${i + 1}`}
              aria-current={i === page ? "true" : undefined}
              onClick={() => setPage(i)}
            />
          ))}
        </div>

        <button
          type="button"
          className="after-notes-nav-btn"
          aria-label="Next testimonials"
          onClick={() => setPage((prev) => (prev + 1) % totalPages)}
        >
          <ArrowRight size={16} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}
