import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy, getCaseStudySlugs } from "@/data/caseStudies";
import { portfolioProjects } from "@/data/portfolioProjects";
import { mergePageKeywords } from "@/data/seoCatalog";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return buildPageMetadata({
      title: "Case Study",
      description: `Project case studies from ${brandName}.`,
      path: "/work",
      noIndex: true,
    });
  }

  const portfolio = portfolioProjects.find((p) => p.id === study.slug || p.title === study.title);

  return buildPageMetadata({
    title: `${study.title} Case Study`,
    description: study.lead,
    path: `/work/case/${study.slug}`,
    image: study.image
      ? {
          url: study.image,
          alt: `${study.title} product screenshot`,
        }
      : undefined,
    keywords: mergePageKeywords([
      study.title,
      `${study.title} case study`,
      `${study.title} ${brandName}`,
      brandName,
      "case study",
      ...(study.tags || []),
      study.industry,
      portfolio?.category,
      ...(portfolio?.tags || []),
      ...(portfolio?.filterTags || []),
    ]),
    type: "article",
  });
}

export default async function CaseStudyRoute({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${study.title} Case Study`,
    description: study.lead,
    image: study.image || undefined,
    author: {
      "@type": "Organization",
      name: brandName,
    },
    publisher: {
      "@type": "Organization",
      name: brandName,
      logo: {
        "@type": "ImageObject",
        url: "https://www.webologyx.com/images/logo-wordmark.png",
      },
    },
    mainEntityOfPage: `https://www.webologyx.com/work/case/${study.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyPage study={study} />
    </>
  );
}

export const dynamicParams = false;
