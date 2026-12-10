import { getCaseStudySlugs } from "@/data/caseStudies";
import { getHomeSectionSlugs } from "@/data/homeSections";
import { portfolioFilters, portfolioServiceFilters } from "@/data/portfolioFilterConfig";
import { getBlogPosts, getBlogSlugs } from "@/lib/blog";
import { getJobSlugs, getJobs } from "@/lib/jobs";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

const defaultLastModified = new Date("2026-12-09");
const blogPosts = getBlogPosts();
const careerJobs = getJobs();

const blogDateBySlug = Object.fromEntries(
  blogPosts.map((post) => [
    post.slug,
    new Date(post.dateModified || post.date || defaultLastModified),
  ])
);

const jobDateBySlug = Object.fromEntries(
  careerJobs.map((job) => [
    job.slug,
    new Date(job.dateModified || job.date || defaultLastModified),
  ])
);

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.8, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.75, changeFrequency: "weekly" },
  ...getJobSlugs().map((slug) => ({
    path: `/careers/${slug}`,
    priority: 0.7,
    changeFrequency: "weekly",
    lastModified: jobDateBySlug[slug] || defaultLastModified,
  })),
  { path: "/work", priority: 0.8, changeFrequency: "weekly" },
  {
    path: "/blog",
    priority: 0.8,
    changeFrequency: "weekly",
    lastModified: defaultLastModified,
  },
  { path: "/contact-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/book-a-call", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
  ...getHomeSectionSlugs().map((slug) => ({
    path: `/${slug}`,
    priority: 0.75,
    changeFrequency: "monthly",
  })),
  ...getBlogSlugs().map((slug) => ({
    path: `/blog/${slug}`,
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: blogDateBySlug[slug] || defaultLastModified,
  })),
  ...portfolioFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({
      path: `/work/${filter.id}`,
      priority: 0.5,
      changeFrequency: "monthly",
    })),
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
  return routes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "/" : route.path}`,
    lastModified: route.lastModified || defaultLastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
