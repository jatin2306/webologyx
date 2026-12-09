import AboutPageContent from "@/components/AboutPageContent";
import {
  intentKeywords,
  locationKeywords,
  mergePageKeywords,
} from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Founded by Neeraj Singh in 2015",
  description: `About ${brandName}: founded by Neeraj Singh in 2015. 12+ years of product engineering for web, mobile, SaaS, and AI from Noida — with New York and London presence.`,
  path: "/about-us",
  keywords: mergePageKeywords(
    [
      "about Webologyx Technologies",
      "Neeraj Singh Webologyx",
      "Webologyx Technologies founder",
      "Webologyx Technologies CEO",
      "Webologyx Technologies company",
      "software company Noida",
      "product engineering company",
      "custom software development team",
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
