import { notFound } from "next/navigation";
import CareersJobContent from "@/components/CareersJobContent";
import {
  buildJobPageJsonLd,
  getJobKeywords,
} from "@/data/careersSeo";
import {
  getJob,
  getJobSlugs,
  getRelatedJobs,
  toClientJob,
} from "@/lib/jobs";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getJobSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return {};

  return buildPageMetadata({
    title: job.seoTitle || `${job.title} — Careers`,
    description: job.seoDescription || job.excerpt,
    path: `/careers/${job.slug}`,
    keywords: getJobKeywords(job),
    type: "article",
    publishedTime: job.date,
    modifiedTime: job.dateModified || job.date,
    authors: [brandName],
    section: job.departmentLabel,
    tags: [job.title, job.departmentLabel, job.team, ...(job.keywords || [])],
  });
}

export default async function CareersJobPage({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const related = getRelatedJobs(job, 3).map(toClientJob);
  const jsonLd = buildJobPageJsonLd(job, related);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CareersJobContent job={toClientJob(job)} related={related} />
    </>
  );
}
