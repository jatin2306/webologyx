import { notFound } from "next/navigation";
import HomePageContent from "@/components/HomePageContent";
import ScrollToSection from "@/components/ScrollToSection";
import {
  getHomeSection,
  getHomeSectionSlugs,
} from "@/data/homeSections";
import { brandName, siteUrl } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getHomeSectionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const section = getHomeSection(slug);
  if (!section) return {};

  return buildPageMetadata({
    title: section.title,
    description: section.description,
    path: `/${section.slug}`,
    keywords: section.keywords,
  });
}

export default async function HomeSectionPage({ params }) {
  const { slug } = await params;
  const section = getHomeSection(slug);
  if (!section) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${section.title} | ${brandName}`,
    description: section.description,
    url: `${siteUrl}/${section.slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: brandName,
      url: siteUrl,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/logo-wordmark.png`,
    },
    about: section.points.map((point) => ({
      "@type": "Thing",
      name: point,
    })),
    mainEntity: {
      "@type": "ItemList",
      name: section.title,
      description: section.summary,
      itemListElement: section.points.map((point, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: point,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ScrollToSection sectionId={section.id} />
      <HomePageContent />
    </>
  );
}
