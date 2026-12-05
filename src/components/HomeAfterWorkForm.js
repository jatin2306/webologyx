"use client";

import { useState } from "react";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { contactEmail } from "@/data/site";

const needs = ["Web platform", "Mobile app", "AI solution", "CRM", "Other"];
const budgets = ["Under $10k", "$10k–$25k", "$25k–$50k", "$50k+"];
const avatars = [
  { letter: "A", color: "#5b8def" },
  { letter: "B", color: "#3ccf91" },
  { letter: "C", color: "#f0b429" },
];

const initial = { name: "", email: "", need: "Web platform", budget: "", message: "" };

export default function HomeAfterWorkForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status) setStatus("");
  }

  function selectNeed(need) {
    setForm((current) => ({ ...current, need }));
    if (status) setStatus("");
  }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Add your name, email, and a short note.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("Enter a valid email address.");
      return;
    }
    setStatus("Thanks. We will reply within one business day.");
    setForm(initial);
  }

  return (
    <div className="after-contact-layout">
      <div className="after-contact-copy">
        <p className="after-pill">Contact us</p>
        <h2 id="contact-title">
          Have an idea? <em>Let&apos;s build it</em>
        </h2>
        <p className="after-contact-lead">
          Tell us what you need and we&apos;ll reply with clear next steps.
        </p>

        <ul className="after-contact-channels">
          <li>
            <span className="after-contact-channel-icon" aria-hidden="true">
              <Mail size={16} strokeWidth={2.2} />
            </span>
            <span>
              <small>Email</small>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </span>
          </li>
          <li>
            <span className="after-contact-channel-icon" aria-hidden="true">
              <Phone size={16} strokeWidth={2.2} />
            </span>
            <span>
              <small>Call</small>
              <a href="tel:+919205210930">+91 92052 10930</a>
            </span>
          </li>
          <li>
            <span className="after-contact-channel-icon" aria-hidden="true">
              <MessageCircle size={16} strokeWidth={2.2} />
            </span>
            <span>
              <small>WhatsApp</small>
              <a
                href="https://wa.me/919205210930"
                target="_blank"
                rel="noreferrer"
              >
                Chat with us
              </a>
            </span>
          </li>
        </ul>

        <div className="after-contact-reply">
          <div className="after-contact-avatars" aria-hidden="true">
            {avatars.map((avatar) => (
              <span key={avatar.letter} style={{ background: avatar.color }}>
                {avatar.letter}
              </span>
            ))}
          </div>
          <p>
            <span className="after-contact-dot" aria-hidden="true" />
            We usually reply within 24 hours
          </p>
        </div>
      </div>

      <form className="after-contact-form" onSubmit={submit} noValidate>
        <div className="after-contact-form-row">
          <label className="after-sr" htmlFor="home-contact-name">
            Your name
          </label>
          <input
            id="home-contact-name"
            name="name"
            value={form.name}
            onChange={update}
            autoComplete="name"
            placeholder="Your name"
            required
          />
          <label className="after-sr" htmlFor="home-contact-email">
            Work email
          </label>
          <input
            id="home-contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            autoComplete="email"
            placeholder="Work email"
            required
          />
        </div>

        <fieldset className="after-contact-needs">
          <legend>What do you need?</legend>
          <div className="after-contact-need-list">
            {needs.map((need) => (
              <button
                key={need}
                type="button"
                className={`after-contact-need${form.need === need ? " is-active" : ""}`}
                onClick={() => selectNeed(need)}
                aria-pressed={form.need === need}
              >
                {need}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="after-sr" htmlFor="home-contact-budget">
          Budget range
        </label>
        <select
          id="home-contact-budget"
          name="budget"
          value={form.budget}
          onChange={update}
        >
          <option value="">Budget range</option>
          {budgets.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>

        <label className="after-sr" htmlFor="home-contact-message">
          Project details
        </label>
        <textarea
          id="home-contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={update}
          placeholder="Tell us a little about your project"
          required
        />

        {status ? <p className="after-contact-status">{status}</p> : null}

        <button type="submit" className="after-contact-submit">
          Send message
          <span aria-hidden="true">
            <ArrowRight size={16} strokeWidth={2.4} />
          </span>
        </button>
        <p className="after-contact-privacy">No spam. Your details stay private.</p>
      </form>
    </div>
  );
}
