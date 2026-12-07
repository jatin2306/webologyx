import PortfolioPageContent from "@/components/PortfolioPageContent";
import { portfolioFilters, portfolioServiceFilters } from "@/data/portfolioFilterConfig";
import {
  getFilterPageKeywords,
  getPortfolioCapabilityLabels,
  getPortfolioCategoryKeywords,
  getPortfolioMetaKeywords,
  getPortfolioProjectKeywords,
} from "@/data/portfolioSeo";
import { mergePageKeywords } from "@/data/seoCatalog";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const industries = portfolioFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({ segments: [filter.id] }));
  const capabilities = portfolioServiceFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({ segments: ["capabilities", filter.id] }));

  return [
    { segments: [] },
    { segments: ["industries"] },
    { segments: ["capabilities"] },
    { segments: ["services"] },
    ...industries,
    ...capabilities,
  ];
}

const baseMeta = {
  title: "Our Best Projects",
  description: `${brandName} project portfolio: web, mobile, and enterprise platforms across healthcare, fintech, e-commerce, real estate, automotive, education, and more — with named products and categories from live client work.`,
  path: "/work",
  keywords: mergePageKeywords(
    getPortfolioMetaKeywords(),
    getPortfolioProjectKeywords().slice(0, 40),
    getPortfolioCategoryKeywords().slice(0, 40),
    ["software case studies", "product portfolio", "custom software projects"]
  ),
};

/** Unique title, description, and canonical for each /work URL. */
function metaForSegments(segments) {
  const parts = Array.isArray(segments) ? segments.filter(Boolean) : [];
  const [first, second] = parts;

  if (parts.length === 0) return baseMeta;

  if (first === "industries" && !second) {
    return {
      title: "Projects by Industry",
      description: `Browse ${brandName} projects by industry, including banking, healthcare, e-commerce, real estate, education, automotive, and more.`,
      path: "/work",
      keywords: mergePageKeywords(
        getPortfolioCategoryKeywords(),
        ["projects by industry", "industry software portfolio"]
      ),
    };
  }

  if (first === "capabilities" && !second) {
    return {
      title: "Projects by Capability",
      description: `Browse ${brandName} projects by capability: enterprise platforms, e-commerce, AI and automation, and mobile products.`,
      path: "/work",
      keywords: mergePageKeywords(
        getPortfolioCapabilityLabels(),
        getPortfolioCapabilityLabels().map((label) => `${label} projects`),
        ["projects by capability", "software capability portfolio"]
      ),
    };
  }

  if (first === "services" && !second) {
    return {
      title: "Projects by Service",
      description: `See the services behind ${brandName} client projects, from enterprise platforms to mobile apps and AI automation.`,
      path: "/work",
      keywords: mergePageKeywords(
        getPortfolioCapabilityLabels(),
        getPortfolioCapabilityLabels().map((label) => `${label} projects`),
        ["projects by service", "software service portfolio"]
      ),
    };
  }

  if (first === "capabilities" && second) {
    const filter = portfolioServiceFilters.find((item) => item.id === second);
    if (filter) {
      return {
        title: `${filter.label} Projects`,
        description: `${filter.label} case studies from ${brandName}: real client products we designed, built, and shipped — including named projects in this category.`,
        path: `/work/capabilities/${filter.id}`,
        keywords: getFilterPageKeywords({
          filterId: filter.id,
          label: filter.label,
          kind: "capability",
        }),
      };
    }
  }

  if (!second) {
    const filter = portfolioFilters.find((item) => item.id === first && item.id !== "all");
    if (filter) {
      return {
        title: `${filter.label} Projects`,
        description: `${filter.label} projects by ${brandName}: web, mobile, and custom software built for ${filter.label.toLowerCase()} teams, listed by project name and category.`,
        path: `/work/${filter.id}`,
        keywords: getFilterPageKeywords({
          filterId: filter.id,
          label: filter.label,
          kind: "industry",
        }),
      };
    }
  }

  return baseMeta;
}

export async function generateMetadata({ params }) {
  const { segments } = await params;
  const meta = metaForSegments(segments);

  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: meta.path,
    keywords: mergePageKeywords(
      [brandName, meta.title, "software case studies", "product portfolio"],
      meta.keywords
    ),
  });
}

export default async function WorkPage({ params }) {
  const { segments } = await params;
  return <PortfolioPageContent segments={segments} />;
}
