import { blogCategories } from "@/data/blogPosts";
import { blogFaqs } from "@/data/blogFaqs";
import { getBlogPosts } from "@/lib/blog";
import { brandAlternateNames, brandName, brandShort, siteUrl } from "@/data/site";

export { blogFaqs };

export const blogIndexPath = "/blog";
export const blogIndexUrl = `${siteUrl}${blogIndexPath}`;

export const blogMetaKeywords = [
  "Webologyx Technologies blogs",
  "Webologyx Technologies blog",
  "software development blog",
  "AI automation insights",
  "custom software articles",
  "mobile app product tips",
  "SEO for software companies",
  "product engineering blog",
  "IT services blog India",
  "software company Noida blog",
  brandName,
  brandShort,
  ...brandAlternateNames.slice(0, 8),
];

export function getBlogPostUrl(slug) {
  return `${siteUrl}/blog/${slug}`;
}

export function getBlogPostKeywords(post) {
  return [
    ...(post.keywords || []),
    ...(post.tags || []),
    post.categoryLabel,
    post.title,
    `${brandName} blog`,
    `${brandName} ${post.categoryLabel}`,
    brandName,
    ...brandAlternateNames.slice(0, 4),
  ];
}

export function buildBlogBreadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${items[items.length - 1].url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildBlogIndexJsonLd(posts = getBlogPosts()) {
  const itemList = {
    "@type": "ItemList",
    "@id": `${blogIndexUrl}#post-list`,
    name: `${brandName} blog articles`,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: getBlogPostUrl(post.slug),
      name: post.title,
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["CollectionPage", "Blog"],
        "@id": `${blogIndexUrl}#page`,
        url: blogIndexUrl,
        name: `Blogs | ${brandName}`,
        headline: "Blogs — Insights on software, AI and growth",
        description: `Practical articles from ${brandName} on software, AI, mobile, SEO, and product growth.`,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: {
          "@id": `${siteUrl}/#organization`,
        },
        publisher: { "@id": `${siteUrl}/#organization` },
        mainEntity: { "@id": `${blogIndexUrl}#post-list` },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${getBlogPostUrl(post.slug)}#article`,
          headline: post.title,
          url: getBlogPostUrl(post.slug),
          datePublished: post.date,
          description: post.excerpt,
        })),
        keywords: blogMetaKeywords.join(", "),
      },
      itemList,
      buildBlogBreadcrumbJsonLd([
        { name: "Home", url: `${siteUrl}/` },
        { name: "Blogs", url: blogIndexUrl },
      ]),
      {
        "@type": "ItemList",
        "@id": `${blogIndexUrl}#categories`,
        name: "Blog categories",
        itemListElement: blogCategories
          .filter((category) => category.id !== "all")
          .map((category, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: category.label,
          })),
      },
      {
        "@type": "FAQPage",
        "@id": `${blogIndexUrl}#faq`,
        mainEntity: blogFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildBlogArticleJsonLd(post) {
  const url = getBlogPostUrl(post.slug);
  const wordCount = (post.bodyMarkdown || post.body?.join(" ") || "")
    .split(/\s+/)
    .filter(Boolean).length;
  const imageUrl = post.featuredImage
    ? post.featuredImage.startsWith("http")
      ? post.featuredImage
      : `${siteUrl}${post.featuredImage}`
    : `${siteUrl}/images/logo-wordmark.png`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        headline: post.seoTitle || post.title,
        description: post.seoDescription || post.excerpt,
        datePublished: post.date,
        dateModified: post.dateModified || post.date,
        url,
        inLanguage: "en-IN",
        articleSection: post.categoryLabel,
        keywords: getBlogPostKeywords(post).join(", "),
        wordCount,
        timeRequired: `PT${post.readMins}M`,
        isAccessibleForFree: true,
        author: {
          "@type": "Person",
          name: post.author || brandName,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${siteUrl}/#organization`,
          name: brandName,
          url: `${siteUrl}/`,
          logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/images/logo-wordmark.png`,
            width: 560,
            height: 96,
          },
        },
        image: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        isPartOf: {
          "@type": "Blog",
          "@id": `${blogIndexUrl}#page`,
          name: `${brandName} Blogs`,
          url: blogIndexUrl,
        },
        about: [
          { "@type": "Thing", name: post.categoryLabel },
          { "@type": "Thing", name: "Software development" },
          { "@type": "Organization", name: brandName },
        ],
      },
      buildBlogBreadcrumbJsonLd([
        { name: "Home", url: `${siteUrl}/` },
        { name: "Blogs", url: blogIndexUrl },
        { name: post.title, url },
      ]),
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: `${post.seoTitle || post.title} | ${brandName}`,
        description: post.seoDescription || post.excerpt,
        isPartOf: { "@id": `${siteUrl}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
    ],
  };
}
