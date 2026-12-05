import BookCallPageContent from "@/components/BookCallPageContent";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book a Call — Discuss Your Project",
  description: `Book a 30-minute call with ${brandName}. Discuss scope, timelines, and how a dedicated team can build your product.`,
  path: "/book-a-call",
  keywords: [
    "book a call Webologyx Technologies",
    "software consultation",
    "product discovery call",
    brandName,
  ],
});

export default function BookCallPage() {
  return <BookCallPageContent />;
}
