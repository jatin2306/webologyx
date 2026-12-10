import CareersPageContent from "@/components/CareersPageContent";
import { careersMetaKeywords } from "@/data/careersPage";
import {
  intentKeywords,
  locationKeywords,
  mergePageKeywords,
} from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers — Engineering Jobs in Noida",
  description: `Careers at ${brandName}: frontend, backend, mobile, AI, lead generation, SDR, and BD roles from our Noida HQ. Apply at hr@webologyx.com.`,
  path: "/careers",
  keywords: mergePageKeywords(
    careersMetaKeywords,
    [
      "careers Webologyx Technologies",
      "jobs at Webologyx Technologies",
      "software jobs Noida",
      "engineering careers Delhi NCR",
      brandName,
      ...brandAlternateNames.slice(0, 8),
    ],
    intentKeywords.slice(0, 6),
    locationKeywords.slice(0, 6)
  ),
});

export default function CareersPage() {
  return <CareersPageContent />;
}
