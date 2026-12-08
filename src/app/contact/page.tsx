import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import { ContactConsole } from "@/pf/components/sections/contact-console";
import { LocationMap } from "@/pf/components/sections/location-map";
import { Faq } from "@/pf/components/sections/faq";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us: Book a Free AI Consultation",
  description:
    "Book a free 30-minute consultation with AsNexa Technologies. We scope your AI agent, chatbot or automation and reply within 1 business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactConsole />
      <Faq path="/contact" />
      <LocationMap />
    </>
  );
}
