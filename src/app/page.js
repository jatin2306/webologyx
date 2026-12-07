import HomePageContent from "@/components/HomePageContent";
import {
  getFeaturedProjectNames,
  getPortfolioCategories,
  getPortfolioIndustryLabels,
} from "@/data/portfolioSeo";
import { intentKeywords, locationKeywords, mergePageKeywords } from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

const homeTitle = `${brandName} | Technology & Software Development Company`;

const base = buildPageMetadata({
  title: "Technology & Software Development Company",
  description:
    "Webologyx Technologies is an IT and software development company for custom software, websites, mobile apps, SaaS, and AI — serving startups and enterprises from Noida, India (also searched as Webologix / Webologics).",
  path: "/",
  keywords: mergePageKeywords(
    [brandName, ...brandAlternateNames],
    intentKeywords,
    locationKeywords,
    getFeaturedProjectNames(),
    getPortfolioCategories(),
    getPortfolioIndustryLabels(),
    [
      "custom software development",
      "web development company India",
      "mobile app development",
      "AI solutions",
      "SaaS development",
      "fintech software development",
      "healthcare SaaS",
      "product case studies",
    ]
  ),
});

export const metadata = {
  ...base,
  // Brand first so the browser tab does not truncate to "Technology…".
  title: {
    absolute: homeTitle,
  },
  openGraph: {
    ...base.openGraph,
    title: homeTitle,
  },
  twitter: {
    ...base.twitter,
    title: homeTitle,
  },
};

export default function Home() {
  return <HomePageContent />;
}
