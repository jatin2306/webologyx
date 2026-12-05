import AboutPageContent from "@/components/AboutPageContent";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Product Engineering Company",
  description: `About ${brandName}: the product engineering company that ships what it promises. Noida HQ with New York and London presence — story, craft, leadership, and how we build web, mobile, and AI products.`,
  path: "/about-us",
  keywords: [
    "about Webologyx Technologies",
    "Webologyx Technologies company",
    "software company Noida",
    "product engineering company",
    "custom software development team",
    brandName,
  ],
});

export default function AboutUsPage() {
  return <AboutPageContent />;
}
