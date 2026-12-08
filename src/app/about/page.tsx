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
  title: "About Our Applied AI Studio",
  description:
    "AsNexa Technologies \u2014 an applied AI studio founded by Awais Niaz. Who we are, how we build AI agents and voice agents, and where our clients are.",
  path: "/about",
  // A company page, not a person's profile (og:type "profile" is for people).
  type: "website",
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
