import { brandName } from "@/data/site";
import "../privacy-policy/privacy.css";

export const metadata = {
  title: "About Us Has Moved",
  description: `The ${brandName} about page now lives at /about-us. Follow the link to read about our team and how we build software.`,
  alternates: { canonical: "/about-us" },
};

export default function AboutRedirectLayout({ children }) {
  return children;
}
