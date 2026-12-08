import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import { ContactConsole } from "@/pf/components/sections/contact-console";
import { LocationMap } from "@/pf/components/sections/location-map";
import { Faq } from "@/pf/components/sections/faq";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Book a free consultation with Awais Niaz, a Full-Stack & Agentic AI Engineer serving clients worldwide: AI agents, Digital FTEs, and Next.js SaaS builds, scoped spec-first.",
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
