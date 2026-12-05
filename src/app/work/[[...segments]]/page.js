import PortfolioPageContent from "@/components/PortfolioPageContent";
import { portfolioFilters, portfolioServiceFilters } from "@/data/portfolioFilterConfig";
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
  description: `${brandName} project portfolio: web, mobile, and enterprise platforms for fintech, commerce, health, real estate, and AI.`,
  path: "/work",
};

/** Unique title, description, and canonical for each /work URL. */
function metaForSegments(segments) {
  const parts = Array.isArray(segments) ? segments.filter(Boolean) : [];
  const [first, second] = parts;

  if (parts.length === 0) return baseMeta;

  if (first === "industries" && !second) {
    return {
      title: "Projects by Industry",
      description: `Browse ${brandName} projects by industry, including banking, healthcare, e-commerce, real estate, education, and more.`,
      path: "/work",
    };
  }

  if (first === "capabilities" && !second) {
    return {
      title: "Projects by Capability",
      description: `Browse ${brandName} projects by capability: enterprise platforms, e-commerce, AI and automation, and mobile products.`,
      path: "/work",
    };
  }

  if (first === "services" && !second) {
    return {
      title: "Projects by Service",
      description: `See the services behind ${brandName} client projects, from enterprise platforms to mobile apps and AI automation.`,
      path: "/work",
    };
  }

  if (first === "capabilities" && second) {
    const filter = portfolioServiceFilters.find((item) => item.id === second);
    if (filter) {
      return {
        title: `${filter.label} Projects`,
        description: `${filter.label} case studies from ${brandName}: real client products we designed, built, and shipped.`,
        path: `/work/capabilities/${filter.id}`,
      };
    }
  }

  if (!second) {
    const filter = portfolioFilters.find((item) => item.id === first && item.id !== "all");
    if (filter) {
      return {
        title: `${filter.label} Projects`,
        description: `${filter.label} projects by ${brandName}: web, mobile, and custom software built for ${filter.label.toLowerCase()} teams.`,
        path: `/work/${filter.id}`,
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
    keywords: [
      brandName,
      meta.title,
      "software case studies",
      "product portfolio",
      "custom software projects",
    ],
  });
}

export default async function WorkPage({ params }) {
  const { segments } = await params;
  return <PortfolioPageContent segments={segments} />;
}
