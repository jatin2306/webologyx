import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import "../privacy-policy/privacy.css";

export const metadata = {
  ...buildPageMetadata({
    title: "Portfolio Has Moved",
    description: `The ${brandName} portfolio now lives at /work. Follow the link to browse our best projects.`,
    path: "/work",
    noIndex: true,
  }),
};

export default function PortfolioRedirectLayout({ children }) {
  return children;
}
