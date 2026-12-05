import AboutPageContent from "@/components/AboutPageContent";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Product Engineering Company",
  description: `Meet ${brandName}: a product engineering company in Noida with US and UK presence. Story, mission, values, leadership, and how we ship web, mobile, and AI products.`,
  path: "/about-us",
  keywords: [
    "about Webologyx",
    "software company Noida",
    "product engineering company",
    "custom software development team",
    "Webologyx Technologies about",
    brandName,
  ],
});

export default function AboutUsPage() {
  return <AboutPageContent />;
}
