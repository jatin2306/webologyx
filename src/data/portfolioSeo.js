import {
  portfolioFilters,
  portfolioServiceFilters,
} from "@/data/portfolioFilterConfig";
import { portfolioProjects } from "@/data/portfolioProjects";
import { brandName } from "@/data/site";

function unique(list = []) {
  const seen = new Set();
  const out = [];
  for (const raw of list) {
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
}

function isFeaturedProject(project) {
  return project.featuredTier === "flagship" || project.featuredTier === "spotlight";
}

/** Industry labels from portfolio filters (excludes "All"). */
export function getPortfolioIndustryLabels() {
  return portfolioFilters.filter((f) => f.id !== "all").map((f) => f.label);
}

/** Capability labels from portfolio service filters. */
export function getPortfolioCapabilityLabels() {
  return portfolioServiceFilters.filter((f) => f.id !== "all").map((f) => f.label);
}

/** Unique project categories from the catalog. */
export function getPortfolioCategories() {
  return unique(portfolioProjects.map((p) => p.category).filter(Boolean));
}

/** Unique tags across projects. */
export function getPortfolioTags() {
  return unique(portfolioProjects.flatMap((p) => p.tags || []));
}

/** Featured / spotlight project names people may search for. */
export function getFeaturedProjectNames() {
  return unique(
    portfolioProjects.filter(isFeaturedProject).map((p) => p.title).filter(Boolean)
  );
}

/** All curated-looking project titles (full catalog names). */
export function getAllProjectNames() {
  return unique(portfolioProjects.map((p) => p.title).filter(Boolean));
}

/**
 * Search-style phrases from categories + industries
 * e.g. "Health Tech SaaS development", "healthcare software development company".
 */
export function getPortfolioCategoryKeywords() {
  const categories = getPortfolioCategories();
  const industries = getPortfolioIndustryLabels();
  const capabilities = getPortfolioCapabilityLabels();

  return unique([
    ...categories,
    ...categories.map((c) => `${c} development`),
    ...categories.map((c) => `${c} company`),
    ...industries,
    ...industries.map((label) => `${label} software development`),
    ...industries.map((label) => `${label} web development`),
    ...industries.map((label) => `${label} app development`),
    ...industries.map((label) => `${label} software development company`),
    ...capabilities,
    ...capabilities.map((label) => `${label} development`),
    ...getPortfolioTags().slice(0, 40),
  ]);
}

/**
 * Project-name discovery phrases for featured work
 * e.g. "MyClinicDesk", "MyClinicDesk case study", "First Rewards platform".
 */
export function getPortfolioProjectKeywords() {
  const featured = getFeaturedProjectNames();
  return unique([
    ...featured,
    ...featured.map((name) => `${name} case study`),
    ...featured.map((name) => `${name} ${brandName}`),
    ...featured.map((name) => `${name} development`),
    ...getAllProjectNames().slice(0, 60),
  ]);
}

/** Compact keyword set for page meta tags. */
export function getPortfolioMetaKeywords() {
  return unique([
    ...getFeaturedProjectNames(),
    ...getPortfolioCategories(),
    ...getPortfolioIndustryLabels(),
    ...getPortfolioCapabilityLabels(),
    ...getPortfolioTags().slice(0, 24),
    "software portfolio",
    "product case studies",
    "client projects",
  ]);
}

/** Broader topics for Organization knowsAbout / ItemList schema. */
export function getPortfolioDiscoveryTopics() {
  return unique([
    ...getPortfolioCategories(),
    ...getPortfolioIndustryLabels(),
    ...getPortfolioCapabilityLabels(),
    ...getFeaturedProjectNames(),
    ...getPortfolioTags().slice(0, 50),
  ]);
}

/** FAQ answers grounded in real portfolio categories + featured names. */
export function getPortfolioFaqs() {
  const industries = getPortfolioIndustryLabels().join(", ");
  const featured = getFeaturedProjectNames().slice(0, 10).join(", ");
  const categories = getPortfolioCategories().slice(0, 12).join(", ");

  return [
    {
      q: `Which project categories has ${brandName} shipped?`,
      a: `${brandName} has shipped products across categories such as ${categories}. Browse the full set on the work portfolio.`,
    },
    {
      q: `What industries does the ${brandName} portfolio cover?`,
      a: `Our portfolio spans ${industries}. Each industry page on /work lists related products and case studies.`,
    },
    {
      q: `Can I find projects like MyClinicDesk, First Rewards, or ShopWise on your site?`,
      a: `Yes. Featured products include ${featured}, and more. Open /work or /featured-work for live URLs and case-study detail.`,
    },
  ];
}

/** Keywords tailored to a single industry or capability filter page. */
export function getFilterPageKeywords({ filterId, label, kind = "industry" }) {
  if (!label && !filterId) return getPortfolioMetaKeywords();

  let projects = [];

  if (kind === "industry" && filterId) {
    projects = portfolioProjects.filter((p) => p.filterTags?.includes(filterId));
  } else if (kind === "capability" && filterId) {
    const capability = portfolioServiceFilters.find((f) => f.id === filterId);
    const matchTags = capability?.matchTags || [];
    projects = portfolioProjects.filter((p) => {
      const tags = [
        ...(p.filterTags || []),
        ...(p.tags || []).map((t) => String(t).toLowerCase()),
      ];
      return matchTags.some((t) =>
        tags.some((tag) => String(tag).toLowerCase().includes(t))
      );
    });
  }

  const names = unique(projects.map((p) => p.title).filter(Boolean)).slice(0, 24);
  const categories = unique(projects.map((p) => p.category).filter(Boolean));
  const tags = unique(projects.flatMap((p) => p.tags || [])).slice(0, 20);
  const title = label || filterId || "projects";

  return unique([
    title,
    `${title} projects`,
    `${title} software development`,
    `${title} case studies`,
    `${title} ${brandName}`,
    ...names,
    ...names.map((n) => `${n} case study`),
    ...names.map((n) => `${n} ${brandName}`),
    ...categories,
    ...categories.map((c) => `${c} development`),
    ...tags,
  ]);
}
