import Hero from "@/components/Hero";
import TrustedByBar from "@/components/TrustedByBar";
import ServicePicker from "@/components/ServicePicker";
import FeaturedWork from "@/components/FeaturedWork";
import HomeAfterWork from "@/components/HomeAfterWork";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Technology & Software Development Company",
  description:
    "WebologyX builds custom software, web platforms, mobile apps, and AI solutions for growing businesses. Product engineering from Noida with delivery worldwide.",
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
  ],
});

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedByBar />
      <ServicePicker />
      <FeaturedWork />
      <HomeAfterWork />
    </>
  );
}
