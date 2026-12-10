import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import { externalPosts } from "@/pf/data/blog-external";
import { breadcrumbNode, collectionPageNode, graph } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { GlassNav, SiteFooter, SvgDefs } from "@/components/kit";
import { MotionRoot } from "@/components/enterprise/MotionRoot";
import "@/components/blog/blog.css";
import { BlogHero } from "@/components/blog/BlogHero";
import { FollowBand, Latest, Topics } from "@/components/blog/BlogSections";

const description =
  "Articles from AsNexa Technologies on AI agents, workflow automation, n8n, Next.js SaaS, and shipping autonomous systems to production. Published on Medium.";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog: Notes on Building AI Agents",
  description,
  path: "/blog",
});

// The posts live on Medium, so the list items point there.
const jsonLd = graph(
  collectionPageNode({
    path: "/blog",
    name: "Blog | AsNexa Technologies",
    description,
    items: externalPosts.map((p) => ({ name: p.title, url: p.href })),
  }),
  breadcrumbNode([
    ["Home", "/"],
    ["Blog", "/blog"],
  ])
);

/**
 * The articles live on Medium, so this page is an index rather than a reader.
 * It shows what exists: the latest article as a feature, any older ones as a
 * list, the subjects the writing covers, and how to follow. The in-repo
 * `blogPosts` draft set stays behind `BLOG_ENABLED` in data/site.ts.
 */
export default function BlogPage() {
  return (
    <>
      <LdScript data={jsonLd} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionRoot>
          <main id="main" tabIndex={-1} className="outline-none">
            <BlogHero />
            <Latest />
            <Topics />
            <FollowBand />
          </main>
        </MotionRoot>
        <SiteFooter />
      </div>
    </>
  );
}
