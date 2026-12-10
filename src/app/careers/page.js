import CareersPageContent from "@/components/CareersPageContent";
import { careersMetaKeywords } from "@/data/careersPage";
import { buildCareersIndexJsonLd } from "@/data/careersSeo";
import {
  intentKeywords,
  locationKeywords,
  mergePageKeywords,
} from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { getClientJobs, getJobs } from "@/lib/jobs";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  const jobs = getJobs();
  return buildPageMetadata({
    title: "Careers — Engineering & Growth Jobs in Noida",
    description: `Careers at ${brandName}: frontend, backend, mobile, AI, lead generation, SDR, and BD roles from our Noida HQ. Apply at hr@webologyx.com.`,
    path: "/careers",
    keywords: mergePageKeywords(
      careersMetaKeywords,
      jobs.flatMap((job) => [job.title, ...(job.keywords || []).slice(0, 2)]),
      [
        "careers Webologyx Technologies",
        "jobs at Webologyx Technologies",
        brandName,
        ...brandAlternateNames.slice(0, 8),
      ],
      intentKeywords.slice(0, 6),
      locationKeywords.slice(0, 6)
    ),
  });
}

export default function CareersPage() {
  const jobs = getJobs();
  const jsonLd = buildCareersIndexJsonLd(jobs);
  const clientJobs = getClientJobs();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CareersPageContent jobs={clientJobs} />
    </>
  );
}
