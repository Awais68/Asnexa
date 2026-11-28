import { Header } from "@/components/Header";
import { HashOpener } from "@/components/HashOpener";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Demo } from "@/components/sections/Demo";
import { Industries } from "@/components/sections/Industries";
import { Approach } from "@/components/sections/Approach";
import { Technology } from "@/components/sections/Technology";
import { Markets } from "@/components/sections/Markets";
import { Roi } from "@/components/sections/Roi";
import { Faq } from "@/components/sections/Faq";
import { StartProject } from "@/components/sections/StartProject";
import { Footer } from "@/components/sections/Footer";
import { company } from "@/content/site";

/** Organization structured data: verified fields only, nothing invented. */
function OrganizationJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    areaServed: "Worldwide",
  };
  if (company.siteUrl) {
    data.url = company.siteUrl;
    data.logo = `${company.siteUrl}/brand/asnexa-mark-256.png`;
  }
  if (company.sameAs.length) data.sameAs = company.sameAs;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Approach />
        <Industries />
        <Demo />
        <Roi />
        <Services />
        <Technology />
        <Markets />
        <Faq />
        <StartProject />
      </main>
      <Footer />
      <HashOpener />
    </>
  );
}
