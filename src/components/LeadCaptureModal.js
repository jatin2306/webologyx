"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ArrowRight, X } from "lucide-react";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import "./lead-capture-modal.css";

const wxSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wx-serif",
  display: "swap",
});

const STORAGE_KEY = "wx-lead-modal-dismissed";
const SCROLL_TRIGGER = 0.55;

const categories = ["SaaS Apps", "AI Solutions", "E-commerce", "IoT", "QA Testing"];

const stats = [
  { value: "100+", label: "In-house team" },
  { value: "24h", label: "Reply time" },
  { value: "Free", label: "Scoping call" },
];

export default function LeadCaptureModal() {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("SaaS Apps");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const shownRef = useRef(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      return;
    }

    // Delay lead UI so LCP/CLS are measured on the real page, not the modal.
    let enabled = false;
    const arm = window.setTimeout(() => {
      enabled = true;
    }, 4500);

    const onScroll = () => {
      if (!enabled || shownRef.current) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      if (progress >= SCROLL_TRIGGER || window.scrollY > 900) {
        shownRef.current = true;
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(arm);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    lockScroll();

    const onKey = (event) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeModal() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage failures
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please fill name, email, and a short note.");
      return;
    }
    setStatus("Thanks — we will reply within a day.");
    setName("");
    setEmail("");
    setMessage("");
  }

  if (!open) return null;

  return (
    <div className={`lead-modal ${wxSerif.variable}`} role="presentation">
      <button
        type="button"
        className="lead-modal-backdrop"
        aria-label="Close dialog"
        onClick={closeModal}
      />
      <div
        className="lead-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="lead-modal-inner">
          <aside className="lead-modal-promo">
            <p className="lead-modal-kicker">AI-first software company</p>
            <h2 id={titleId}>
              Whatever you need built,
              <br />
              <em>we ship it</em>
            </h2>
            <p className="lead-modal-copy">
              Custom software, AI and automation for growing businesses, delivered
              by one dedicated team.
            </p>
            <dl className="lead-modal-stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="lead-modal-form-wrap">
            <button
              type="button"
              className="lead-modal-close"
              aria-label="Close"
              onClick={closeModal}
            >
              <X size={16} strokeWidth={2.2} />
            </button>

            <h3>
              Tell us about your <em>project</em>
            </h3>
            <p className="lead-modal-form-lead">
              We&apos;ll come back with a plan, not a sales pitch.
            </p>

            <form className="lead-modal-form" onSubmit={onSubmit} noValidate>
              <label>
                <span className="sr-only">Full name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                <span className="sr-only">Work email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Work email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <div className="lead-modal-tags" role="group" aria-label="Project type">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={item === category ? "is-active" : undefined}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label>
                <span className="sr-only">What are you building?</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="What are you building?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>

              {status ? <p className="lead-modal-status">{status}</p> : null}

              <div className="lead-modal-actions">
                <button type="submit" className="lead-modal-btn">
                  Let&apos;s talk
                  <ArrowRight size={15} strokeWidth={2.2} />
                </button>
                <Link href="/book-a-call" className="lead-modal-btn" onClick={closeModal}>
                  Book a call
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
