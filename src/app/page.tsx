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
import { FounderBlock } from "@/components/sections/FounderBlock";
import { Writing } from "@/components/sections/Writing";
import { orbitServices, orbitIndustries } from "@/content/orbit";
import { HashOpener } from "@/components/HashOpener";
import { homeCta, homeFaqs } from "@/content/pages/home";
import { JsonLd } from "@/pf/components/JsonLd";

const title = "AsNexa Technologies | Applied AI, Voice Agents & Automation";
const description = company.metaDescription;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  // A page's openGraph / twitter replace the layout's objects wholesale, so
  // the shared fields are restated rather than silently dropped.
  openGraph: { type: "website", url: "/", siteName: company.name, locale: "en_US", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function Home() {
  return (
    <>
      <JsonLd page="home" />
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
            <ClientsSay />
            <Proof />
            <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
              <FounderBlock />
            </section>
            <Principle />
            <Delivery />
            <Services />
            <Industries />
            <Demo />
            <Roi />
            <Writing />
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
