import AboutPageContent from "@/components/AboutPageContent";
import {
  intentKeywords,
  locationKeywords,
  mergePageKeywords,
} from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Product Engineering Company",
  description: `About ${brandName}: IT and product engineering for web, mobile, SaaS, and AI. Noida HQ with New York and London presence — often searched as Webologix or Webologics.`,
  path: "/about-us",
  keywords: mergePageKeywords(
    [
      "about Webologyx Technologies",
      "Webologyx Technologies company",
      "software company Noida",
      "product engineering company",
      "custom software development team",
      "best IT services company",
      brandName,
      ...brandAlternateNames,
    ],
    intentKeywords.slice(0, 8),
    locationKeywords.slice(0, 6)
  ),
});

export default function AboutUsPage() {
  return <AboutPageContent />;
}
