import HomePageContent from "@/components/HomePageContent";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

const homeTitle = `${brandName} | Technology & Software Development Company`;

const base = buildPageMetadata({
  title: "Technology & Software Development Company",
  description:
    "Webologyx Technologies builds custom software, web platforms, mobile apps, and AI solutions for growing businesses — with featured work across fintech, healthcare, and commerce.",
  path: "/",
  keywords: [
    brandName,
    "WebologyX",
    "software development company",
    "custom software development",
    "web development company India",
    "mobile app development",
    "AI solutions",
    "SaaS development",
    "fintech software development",
    "healthcare SaaS",
    "product case studies",
  ],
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
