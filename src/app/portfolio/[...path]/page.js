import { portfolioFilters, portfolioServiceFilters } from "@/data/portfolioFilterConfig";
import { buildPageMetadata } from "@/lib/seo";
import PortfolioPathRedirect from "./redirect-client";

export function generateStaticParams() {
  const industries = portfolioFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({ path: [filter.id] }));
  const capabilities = portfolioServiceFilters
    .filter((filter) => filter.id !== "all")
    .map((filter) => ({ path: ["capabilities", filter.id] }));

  return [
    { path: ["industries"] },
    { path: ["capabilities"] },
    { path: ["services"] },
    ...industries,
    ...capabilities,
  ];
}

export async function generateMetadata({ params }) {
  const { path } = await params;
  const target = `/work/${path.join("/")}`;

  return buildPageMetadata({
    title: `Portfolio Moved: ${path.join(" / ")}`,
    description: `This portfolio page now lives at ${target}. Follow the link to see these projects.`,
    path: target,
    noIndex: true,
  });
}

export default function PortfolioPathPage() {
  return <PortfolioPathRedirect />;
}
