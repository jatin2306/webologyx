import Link from "next/link";
import SiteContainer from "./SiteContainer";
import BrandLockup from "./BrandLockup";
import { allOffices, primaryOffice } from "@/data/offices";
import { contactEmail } from "@/data/site";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import CookieSettingsButton from "./CookieSettingsButton";
import "./footer.css";

const serviceLinks = [
  { label: "Web platforms", href: "/work" },
  { label: "Mobile apps", href: "/work/capabilities/mobile" },
  { label: "AI solutions", href: "/work/capabilities/ai" },
  { label: "Start a project", href: "/#home-contact" },
];

const industryLinks = [
  { label: "Healthcare", href: "/work/healthcare" },
  { label: "Retail", href: "/work/ecommerce" },
  { label: "Banking", href: "/work/banking" },
  { label: "Education", href: "/work/education" },
  { label: "Real estate", href: "/work/realestate" },
];

const companyLinks = [
  { label: "About", href: "/about-us" },
  { label: "Work", href: "/work" },
  { label: "Clients", href: "/#testimonials" },
  { label: "Book a call", href: "/book-a-call" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/webologyx",
    icon: FaLinkedinIn,
    label: "LinkedIn",
  },
  {
    href: "https://www.instagram.com/webologyx/",
    icon: FaInstagram,
    label: "Instagram",
  },
  {
    href: "https://facebook.com",
    icon: FaFacebookF,
    label: "Facebook",
  },
  {
    href: "https://wa.me/919205210930",
    icon: FaWhatsapp,
    label: "WhatsApp",
  },
];

function officeRegionTitle(office) {
  if (office.id === primaryOffice.id) return "India";
  return office.label.replace(" — Head office", "");
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <SiteContainer className="site-footer-shell">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <BrandLockup className="site-footer-logo" />
            <p className="site-footer-tagline">
              Studios in Noida, New York, and London.
            </p>
            <div className="site-footer-contact">
              <a href="tel:+919205210930">+91 92052 10930</a>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <div className="site-footer-social" aria-label="Social media">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="site-footer-social-link"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <nav className="site-footer-nav" aria-label="Footer">
            <div className="site-footer-col">
              <h3 className="site-footer-col-heading">Services</h3>
              <ul className="site-footer-col-list">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer-col">
              <h3 className="site-footer-col-heading">Industries</h3>
              <ul className="site-footer-col-list">
                {industryLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer-col">
              <h3 className="site-footer-col-heading">Company</h3>
              <ul className="site-footer-col-list">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <section className="site-footer-offices" aria-labelledby="footer-offices-title">
          <h2 id="footer-offices-title" className="site-footer-offices-label">
            Offices
          </h2>
          <ul className="site-footer-offices-list">
            {allOffices.map((office) => {
              const isHq = office.id === primaryOffice.id;
              return (
                <li key={office.id}>
                  <p className="site-footer-office-region">
                    {officeRegionTitle(office)}
                    {isHq ? <span> HQ</span> : null}
                  </p>
                  <p className="site-footer-office-address">
                    {office.line1}, {office.line2}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="site-footer-bar">
          <p className="site-footer-bar-copy">
            © {currentYear} Webologyx. All rights reserved.
          </p>
          <nav className="site-footer-bar-legal" aria-label="Legal">
            <Link href="/privacy-policy">Privacy</Link>
            <CookieSettingsButton />
            <Link href="/terms-of-service">Terms</Link>
          </nav>
        </div>
      </SiteContainer>
    </footer>
  );
}
