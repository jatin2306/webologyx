import ContactForm from "@/components/ContactForm";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description: `Contact ${brandName} about your project. Share your goals and the team will reply with a plan for web, mobile, and custom software.`,
  path: "/contact-us",
  keywords: [
    "contact Webologyx Technologies",
    "hire software developers",
    "start a software project",
    brandName,
  ],
});

export default function ContactUsPage() {
  return <ContactForm />;
}
