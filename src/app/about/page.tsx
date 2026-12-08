import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import { PageHeader } from "@/pf/components/page-header";
import { GradientText } from "@/pf/components/gradient-text";
import { AboutBio } from "@/pf/components/sections/about-bio";
import { CapabilityStack } from "@/pf/components/sections/capability-stack";
import { ComparisonTable } from "@/pf/components/sections/comparison-table";
import { Experience } from "@/pf/components/sections/experience";
import { Certifications } from "@/pf/components/sections/certifications";
import { Testimonials } from "@/pf/components/sections/testimonials";
import { SkillsGrid } from "@/pf/components/sections/skills-grid";
import { WhereWeWork } from "@/pf/components/sections/where-we-work";
import { JsonLd } from "@/pf/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "AsNexa Technologies is an agent company: Forward Deployed Engineers, Digital FTEs, voice agents and RAG systems, plus the web and mobile products they run inside.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd page="about" />
      <PageHeader
        eyebrow="About"
        title={
          <>
            About <GradientText>AsNexa Technologies</GradientText>
          </>
        }
        description="An agent company. We embed engineers who ship autonomous systems, and build the products those systems run inside — founded and led by Awais Niaz."
      />
      <AboutBio />
      <CapabilityStack />
      <ComparisonTable />
      <Experience />
      <Certifications />
      <Testimonials />
      <SkillsGrid />
      {/* Moved off the home page: where clients are, and how the remote work runs. */}
      <WhereWeWork />
    </>
  );
}
