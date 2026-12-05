import { getCaseStudySlugs } from "@/data/caseStudies";
import { getHomeSectionSlugs } from "@/data/homeSections";
import { portfolioFilters, portfolioServiceFilters } from "@/data/portfolioFilterConfig";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.8, changeFrequency: "monthly" },
  { path: "/work", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contact-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/book-a-call", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
  ...getHomeSectionSlugs().map((slug) => ({
    path: `/${slug}`,
    priority: 0.75,
    changeFrequency: "monthly",
  })),
  // Filtered work pages that canonicalize to themselves.
  ...portfolioFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({ path: `/work/${filter.id}`, priority: 0.5, changeFrequency: "monthly" })),
  ...portfolioServiceFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({
      path: `/work/capabilities/${filter.id}`,
      priority: 0.5,
      changeFrequency: "monthly",
    })),
  ...getCaseStudySlugs().map((slug) => ({
    path: `/work/case/${slug}`,
    priority: 0.7,
    changeFrequency: "monthly",
  })),
];

export default function sitemap() {
  const lastModified = new Date("2026-12-05");

  return routes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "/" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
