import { getCoreSeoKeywords, mergePageKeywords } from "@/data/seoCatalog";
import { brandName, siteUrl } from "@/data/site";

export const defaultOgImage = {
  url: "/images/logo-wordmark.png",
  width: 560,
  height: 96,
  alt: `${brandName} logo`,
};

/**
 * Shared page metadata for App Router routes.
 * Ensures title, description, canonical, Open Graph, and Twitter tags stay complete.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  image,
  keywords,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${siteUrl}${canonicalPath === "/" ? "/" : canonicalPath}`;
  const ogImage = image
    ? {
        url: image.url || image,
        width: image.width || 1200,
        height: image.height || 630,
        alt: image.alt || title,
      }
    : defaultOgImage;

  const absoluteImage =
    typeof ogImage.url === "string" && ogImage.url.startsWith("http")
      ? ogImage.url
      : `${siteUrl}${ogImage.url.startsWith("/") ? "" : "/"}${ogImage.url}`;

  const openGraph = {
    type,
    locale: "en_IN",
    url,
    siteName: brandName,
    title: `${title} | ${brandName}`,
    description,
    images: [ogImage],
  };

  if (type === "article") {
    if (publishedTime) openGraph.publishedTime = publishedTime;
    if (modifiedTime || publishedTime) {
      openGraph.modifiedTime = modifiedTime || publishedTime;
    }
    if (authors?.length) openGraph.authors = authors;
    if (section) openGraph.section = section;
    if (tags?.length) openGraph.tags = tags;
  }

  return {
    title,
    description,
    keywords: mergePageKeywords(keywords, getCoreSeoKeywords()),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${brandName}`,
      description,
      images: [absoluteImage],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    ...(type === "article" && publishedTime
      ? {
          other: {
            "article:published_time": publishedTime,
            "article:modified_time": modifiedTime || publishedTime,
            ...(section ? { "article:section": section } : {}),
          },
        }
      : {}),
  };
}
