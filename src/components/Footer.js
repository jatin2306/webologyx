import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import BrandLockup from "./BrandLockup";
import CookieSettingsButton from "./CookieSettingsButton";
import { contactEmail } from "@/data/site";
import "./footer.css";

const serviceLinks = [
  { label: "Custom software development", href: "/services" },
  { label: "Website & web platforms", href: "/work/capabilities/enterprise" },
  { label: "Mobile app development", href: "/work/capabilities/mobile" },
  { label: "AI solutions", href: "/work/capabilities/ai" },
  { label: "E-commerce & rewards", href: "/work/capabilities/commerce" },
  { label: "SaaS product development", href: "/services" },
  { label: "Cloud & DevOps", href: "/services" },
  { label: "Hire developers", href: "/contact-us" },
];

const industryLinks = [
  { label: "Healthcare", href: "/work/healthcare" },
  { label: "Banking & finance", href: "/work/banking" },
  { label: "Retail & e-commerce", href: "/work/ecommerce" },
  { label: "Real estate", href: "/work/realestate" },
  { label: "Education", href: "/work/education" },
  { label: "Construction", href: "/work/construction" },
  { label: "Automotive", href: "/work/automotive" },
  { label: "Travel & tourism", href: "/work/travel" },
];

const companyLinks = [
  { label: "About us", href: "/about-us" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Our work", href: "/work" },
  { label: "Blogs", href: "/blog" },
  { label: "Clients", href: "/clients" },
  { label: "FAQ", href: "/faq" },
  { label: "Book a call", href: "/book-a-call" },
  { label: "Contact us", href: "/contact-us" },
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-shell">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <BrandLockup className="site-footer-logo" variant="light" />
            <p className="site-footer-tagline">
              IT services, custom software, web, mobile, AI and automation from Noida.
            </p>
            <div className="site-footer-contact">
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <a href="tel:+919205210930">+91 92052 10930</a>
            </div>
          </div>

          <nav className="site-footer-col" aria-label="Services">
            <h3 className="site-footer-col-heading">Services</h3>
            <ul className="site-footer-col-list">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer-col" aria-label="Industries">
            <h3 className="site-footer-col-heading">Industries</h3>
            <ul className="site-footer-col-list">
              {industryLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer-col" aria-label="Company">
            <h3 className="site-footer-col-heading">Company</h3>
            <ul className="site-footer-col-list">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer-bar">
          <p className="site-footer-bar-copy">
            {currentYear} Webologyx Technologies. All rights reserved.
          </p>
          <div className="site-footer-social" aria-label="Social media">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="site-footer-social-link"
              >
                <Icon size={15} aria-hidden="true" focusable="false" />
              </a>
            ))}
          </div>
          <nav className="site-footer-bar-legal" aria-label="Legal">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms-of-service">Terms</Link>
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
