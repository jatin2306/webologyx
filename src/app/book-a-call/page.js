import BookCallPageContent from "@/components/BookCallPageContent";
import { intentKeywords, mergePageKeywords } from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book a Call — Discuss Your Project",
  description: `Book a 30-minute call with ${brandName} to discuss custom software, web, mobile, SaaS, or AI projects — and the right way to hire a dedicated team.`,
  path: "/book-a-call",
  keywords: mergePageKeywords(
    [
      "book a call Webologyx Technologies",
      "software consultation",
      "product discovery call",
      "hire dedicated development team",
      brandName,
      ...brandAlternateNames.slice(0, 6),
    ],
    intentKeywords.slice(0, 10)
  ),
});

export default function BookCallPage() {
  return <BookCallPageContent />;
}
