"use client";

import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { contactEmail } from "@/data/site";

const projectTypes = ["Web platform", "Mobile app", "AI product", "Dedicated team", "Not sure yet"];
const budgets = ["Under $10k", "$10k–$25k", "$25k–$50k", "$50k+"];

const initial = { name: "", email: "", projectType: "", budget: "", message: "" };

export default function HomeAfterWorkForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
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
    <div className="after-contact-grid">
      <div>
        <p className="after-pill">Write to us</p>
        <h2>Send a short brief</h2>
        <p className="after-lead">Name, email, the product type, and a budget range.</p>
        <ul className="after-contact-channels">
          <li>
            <Mail size={16} aria-hidden="true" />
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </li>
          <li>
            <Phone size={16} aria-hidden="true" />
            <a href="tel:+919205210930">+91 92052 10930</a>
          </li>
        </ul>
      </div>

      <form className="after-form" onSubmit={submit} noValidate>
        <label>
          Name
          <input name="name" value={form.name} onChange={update} autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required />
        </label>
        <label>
          Project type
          <select name="projectType" value={form.projectType} onChange={update}>
            <option value="">Select a type</option>
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>
          Budget
          <select name="budget" value={form.budget} onChange={update}>
            <option value="">Select a range</option>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>
        <label className="after-form-wide">
          Message
          <textarea name="message" rows={4} value={form.message} onChange={update} required />
        </label>
        {status ? <p className="after-form-status">{status}</p> : null}
        <button type="submit">Send message</button>
      </form>
    </div>
  );
}
