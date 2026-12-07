import ContactForm from "@/components/ContactForm";
import { intentKeywords, locationKeywords, mergePageKeywords } from "@/data/seoCatalog";
import { brandAlternateNames, brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description: `Contact ${brandName} to hire developers or start web, mobile, SaaS, or AI work. Noida-based IT and software team — also found as Webologix / Webologics.`,
  path: "/contact-us",
  keywords: mergePageKeywords(
    [
      "contact Webologyx Technologies",
      "hire software developers",
      "start a software project",
      "contact IT company Noida",
      brandName,
      ...brandAlternateNames.slice(0, 8),
    ],
    intentKeywords.slice(0, 8),
    locationKeywords.slice(0, 6)
  ),
});

export default function ContactUsPage() {
  return <ContactForm />;
}
