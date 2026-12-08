import type { Metadata } from "next";
import { company } from "@/content/site";
import { CTABand, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { Hero } from "@/components/sections/Hero";
import { Approach } from "@/components/sections/Approach";
import { Industries } from "@/components/sections/Industries";
import { Demo } from "@/components/sections/Demo";
import { Roi } from "@/components/sections/Roi";
import { Services } from "@/components/sections/Services";
import { Faq } from "@/components/sections/Faq";
import { StartProject } from "@/components/sections/StartProject";
import { Orbit } from "@/components/sections/Orbit";
import { Systems } from "@/components/sections/Systems";
import { Principle } from "@/components/sections/Principle";
import { Delivery } from "@/components/sections/Delivery";
import { Proof } from "@/components/sections/Proof";
import { ClientsSay } from "@/components/sections/ClientsSay";
import { Writing } from "@/components/sections/Writing";
import { orbitServices, orbitIndustries } from "@/content/orbit";
import { HashOpener } from "@/components/HashOpener";
import { homeCta, homeFaqs } from "@/content/pages/home";

const title = "AsNexa Technologies | Applied AI, Voice Agents & Automation Studio";

export const metadata: Metadata = {
  title: { absolute: title },
  description: company.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title, description: company.description },
};

function OrganizationJsonLd() {
  const origin = company.siteUrl;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: company.name,
        url: origin,
        logo: `${origin}/brand/asnexa-mark-256.png`,
        description: company.description,
        areaServed: "Worldwide",
        ...(company.sameAs.length ? { sameAs: company.sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: company.name,
        url: origin,
        inLanguage: "en",
        publisher: { "@id": `${origin}/#organization` },
      },
    ],
  };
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
      <FaqJsonLd items={homeFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <Orbit services={orbitServices} industries={orbitIndustries} />
            <Systems />
            <Approach />
            <Principle />
            <Delivery />
            <Services />
            <Industries />
            <Demo />
            <Roi />
            {/*
              The stack grid now lives at /platform/stack and the markets grid
              on /about. Both are reference material rather than argument, and
              the home page reads better without them.
            */}
            <ClientsSay />
            <Writing />
            <Proof />
            <Faq />
            <StartProject />
            <CTABand
              title={homeCta.title}
              accent={homeCta.accent}
              body={homeCta.body}
              primary={homeCta.primary}
              secondary={homeCta.secondary}
              footnote={homeCta.footnote}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
        <HashOpener />
      </div>
    </>
  );
}
