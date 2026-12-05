import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import "../privacy-policy/privacy.css";

export const metadata = {
  ...buildPageMetadata({
    title: "About Us Has Moved",
    description: `The ${brandName} about page now lives at /about-us. Follow the link to read about our team and how we build software.`,
    path: "/about-us",
    noIndex: true,
  }),
};

export default function AboutRedirectLayout({ children }) {
  return children;
}
