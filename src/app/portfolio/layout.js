import { brandName } from "@/data/site";
import "../privacy-policy/privacy.css";

export const metadata = {
  title: "Portfolio Has Moved",
  description: `The ${brandName} portfolio now lives at /work. Follow the link to browse our best projects.`,
  alternates: { canonical: "/work" },
};

export default function PortfolioRedirectLayout({ children }) {
  return children;
}
