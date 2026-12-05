import AboutPageContent from "@/components/AboutPageContent";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Company Overview",
  description: `About ${brandName} — a product engineering company in Noida with delivery in the USA and the UK. Mission, team, and how we build software.`,
  path: "/about-us",
  keywords: [
    "about Webologyx",
    "software company Noida",
    "product engineering team",
    brandName,
  ],
});

export default function AboutUsPage() {
  return <AboutPageContent />;
}
