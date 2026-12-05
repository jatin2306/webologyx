"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import { ArrowRight, Mail, Sparkles, ChevronDown } from "lucide-react";
import NavMegaPanel from "./NavMegaPanel";
import ContactForm from "./ContactForm";
import BrandLockup from "./BrandLockup";
import { contactEmail } from "@/data/site";
import "./site-header.css";

const navLinks = [
  { id: "ai", label: "AI Solutions", href: "/services", isAi: true, mega: "ai" },
  { id: "services", label: "Services", href: "/services", mega: "services" },
  { id: "industries", label: "Industries", href: "/work", mega: "industries" },
  { id: "hire", label: "Hire Developers", href: "/contact-us", mega: "hire" },
  { id: "portfolio", label: "Our Work", href: "/work", isRoute: true },
  { id: "about", label: "About Us", href: "/about-us", isRoute: true, mega: "about" },
];

const sectionIds = [
  "home",
  "services",
  "featured-work",
  "about",
  "how-we-work",
  "tech-stack",
  "testimonials",
  "engagement",
  "home-contact",
];
const CONTACT_DISMISS_KEY = "webologyx-landing-contact-dismissed";

function contactAlreadyDismissed() {
  try {
    return window.localStorage.getItem(CONTACT_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [megaMenu, setMegaMenu] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const updateActiveSection = useCallback(() => {
    const offset = 100;
    let current = pathname === "/work" || pathname.startsWith("/work/") ? "" : "home";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) current = id;
    }
    if (current) setActiveSection(current);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 8;
      setScrolled(isScrolled);
      document.documentElement.classList.toggle("dp-promo-hidden", isScrolled);
      updateActiveSection();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("dp-promo-hidden");
    };
  }, [updateActiveSection]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || megaMenu || contactOpen ? "hidden" : "";
    document.documentElement.style.overflow = contactOpen ? "hidden" : "";
    document.documentElement.classList.toggle("dp-nav-mega-open", Boolean(megaMenu));
  }, [mobileOpen, megaMenu, contactOpen]);

  const closeContact = useCallback(() => {
    try {
      window.localStorage.setItem(CONTACT_DISMISS_KEY, "1");
    } catch {
      /* storage unavailable — closing still sticks for this visit */
    }
    setContactOpen(false);
  }, []);

  useEffect(() => {
    const onContactPage = pathname === "/contact-us";
    if (onContactPage || contactAlreadyDismissed()) {
      setContactOpen(false);
      return;
    }
    setMobileOpen(false);
    setMegaMenu(null);
    setContactOpen(true);
  }, [pathname]);

  useEffect(() => {
    if (!contactOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeContact();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [contactOpen, closeContact]);

  useEffect(() => {
    setMobileOpen(false);
    setMegaMenu(null);
  }, [pathname]);

  const closeMegaMenu = useCallback(() => setMegaMenu(null), []);

  const headerClass = [
    "site-header",
    scrolled ? "site-header--scrolled" : "",
    megaMenu ? "site-header--mega-open" : "",
    contactOpen ? "site-header--contact-lock" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const linkActive = (link) => {
    if (link.isRoute) {
      if (link.href === "/work") return pathname === "/work" || pathname.startsWith("/work/");
      return pathname === link.href;
    }
    const section = link.href.replace("/#", "").replace("#", "");
    return activeSection === section;
  };

  const handleMegaLink = (e, megaKey) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      closeMegaMenu();
      return;
    }
    if (megaMenu !== megaKey) {
      e.preventDefault();
      setMegaMenu(megaKey);
      return;
    }
    closeMegaMenu();
  };

  const renderDesktopLink = (link) => {
    const active = linkActive(link);
    const open = megaMenu === link.mega;
    const className = [
      "site-header-link",
      link.isAi ? "site-header-link--ai" : "",
      active ? "site-header-link--active" : "",
      open ? "site-header-link--open" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const onEnter = () => {
      if (link.mega) setMegaMenu(link.mega);
      else closeMegaMenu();
    };

    const content = (
      <>
        {link.isAi && (
          <Sparkles size={15} strokeWidth={2.25} className="site-header-ai-icon" aria-hidden />
        )}
        {link.label}
        {link.mega && (
          <ChevronDown size={14} strokeWidth={2.5} className="site-header-chevron" aria-hidden />
        )}
      </>
    );

    const linkEl = link.isRoute && !link.mega ? (
      <Link
        key={link.id}
        href={link.href}
        className={className}
        onMouseEnter={closeMegaMenu}
        onClick={closeMegaMenu}
      >
        {content}
      </Link>
    ) : (
      <a
        key={link.id}
        href={link.href}
        className={className}
        onMouseEnter={onEnter}
        onClick={(e) => link.mega && handleMegaLink(e, link.mega)}
        aria-expanded={link.mega ? open : undefined}
        aria-haspopup={link.mega ? "true" : undefined}
      >
        {content}
      </a>
    );

    if (link.isAi) {
      return (
        <span key={link.id} className="site-header-ai-border">
          {linkEl}
        </span>
      );
    }

    return linkEl;
  };

  return (
    <>
      <header className={headerClass} onMouseLeave={closeMegaMenu}>
        <div className="site-header-promo" aria-label="Contact and booking">
          <div className="site-wrap">
            <div className="site-header-promo-inner">
              <a href={`mailto:${contactEmail}`} className="site-header-promo-email">
                <Mail size={14} strokeWidth={2.2} aria-hidden="true" />
                <span>{contactEmail}</span>
              </a>
              <p className="site-header-promo-cta">
                Free scoping call for new projects.{" "}
                <Link href="/book-a-call">Book now</Link>
              </p>
            </div>
          </div>
        </div>

        <div className="site-header-bar">
          <div className="site-wrap">
            <div className="site-container relative">
              <div className="site-container-inner site-header-inner">
                <BrandLockup
                  onMouseEnter={closeMegaMenu}
                  onClick={closeMegaMenu}
                />

                <nav className="site-header-nav" aria-label="Primary">
                  {navLinks.map(renderDesktopLink)}
                </nav>

                <div className="site-header-mobile-row lg:contents">
                  <div className="site-header-actions">
                    <Link
                      href="/contact-us"
                      className="site-header-btn-gradient"
                      onMouseEnter={closeMegaMenu}
                      onClick={closeMegaMenu}
                      aria-current={pathname === "/contact-us" ? "page" : undefined}
                    >
                      Let&apos;s talk
                      <span className="site-header-btn-orb" aria-hidden>
                        <ArrowRight size={14} strokeWidth={2.4} />
                      </span>
                    </Link>
                  </div>

                  <button
                    type="button"
                    className="site-header-mobile-toggle"
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    onClick={() => setMobileOpen(!mobileOpen)}
                  >
                    {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
                  </button>
                </div>
              </div>

              <NavMegaPanel type={megaMenu} onClose={closeMegaMenu} />
            </div>
          </div>
        </div>
      </header>

      <div className="dp-nav-spacer" aria-hidden="true" />

      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ top: "var(--dp-nav-total-h)" }}
      >
        <div
          className="absolute inset-0 bg-[var(--color-text)]/20 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-[320px] bg-white shadow-2xl transform transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-hidden={!mobileOpen}
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
            <span className="font-display text-lg font-bold text-[var(--color-text)]">Menu</span>
            <button type="button" className="site-header-mobile-toggle site-header-mobile-toggle--drawer" onClick={() => setMobileOpen(false)}>
              <FaTimes size={18} />
            </button>
          </div>

          <nav className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = linkActive(link);
              const baseClass = `site-header-mobile-link block w-full rounded-lg px-4 py-3 text-left text-[0.9375rem] font-medium ${
                active ? "site-header-mobile-link--active" : ""
              }`;
              const aiClass = `site-header-link site-header-link--ai flex items-center gap-2 rounded-full px-4 py-2.5 ${
                active ? "text-[var(--color-primary)]" : ""
              }`;

              if (link.isRoute) {
                return (
                  <Link key={link.id} href={link.href} className={baseClass} onClick={() => setMobileOpen(false)}>
                    {link.label}
                  </Link>
                );
              }

              const mobileLink = (
                <a
                  key={link.id}
                  href={link.href}
                  className={link.isAi ? aiClass : baseClass}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.isAi && (
                    <Sparkles size={15} strokeWidth={2.25} className="site-header-ai-icon shrink-0" aria-hidden />
                  )}
                  {link.label}
                </a>
              );

              if (link.isAi) {
                return (
                  <span key={link.id} className="site-header-ai-border site-header-ai-border--mobile">
                    {mobileLink}
                  </span>
                );
              }

              return mobileLink;
            })}
          </nav>

          <div className="px-6 pb-8 pt-4 flex flex-col gap-3 border-t border-[var(--color-border)]">
            <Link
              href="/book-a-call"
              className="site-header-btn-outline w-full text-center"
              onClick={() => setMobileOpen(false)}
            >
              Book a Call
            </Link>
            <Link
              href="/contact-us"
              className="site-header-btn-gradient w-full justify-center"
              onClick={() => setMobileOpen(false)}
            >
              Start a Project
              <span className="site-header-btn-orb" aria-hidden>
                <ArrowRight size={14} strokeWidth={2.4} />
              </span>
            </Link>
          </div>
        </aside>
      </div>
      {contactOpen
        ? createPortal(
            <div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
              <button
                type="button"
                className="contact-modal-backdrop"
                aria-label="Close contact form"
                onClick={closeContact}
              />
              <div className="contact-modal-dialog">
                <button
                  type="button"
                  className="contact-modal-close"
                  aria-label="Close"
                  onClick={closeContact}
                >
                  <FaTimes size={14} />
                </button>
                <ContactForm embedded />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
