import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { ProjectDetailTemplate } from "@/pf/components/project-detail-template";
import { SITE_URL } from "@/pf/lib/site-url";


type Props = {
  params: Promise<{ slug: string }>;
};

// The root layout appends " | AsNexa Technologies" (22 chars); titles stay
// within 60, so the page part gets 38.
const TITLE_PART_MAX = 38;

/** "<title> — Case Study" when it fits, else the bare project title. */
function caseStudyTitle(title: string) {
  const withSuffix = `${title} — Case Study`;
  return withSuffix.length <= TITLE_PART_MAX ? withSuffix : title;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found", robots: { index: false } };

  const cover = project.images?.[0];
  // A local cover has a 1200×630 JPEG share card generated from it by
  // scripts/og-project-images.mts (npm run og:projects); the raw covers are
  // multi-megabyte 1920×900 PNGs. A remote cover (an 800px stock photo)
  // would misreport the declared 1200×630, so those pages keep the company card.
  const localCover = cover && !/^(https?:)?\/\//.test(cover);

  return buildPageMetadata({
    title: project.metaTitle ?? caseStudyTitle(project.title),
    description: project.seoDescription ?? project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    ...(localCover ? { ogImage: `${SITE_URL}/images/og/projects/${project.slug}.jpg` } : {}),
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetailTemplate project={project} />;
}
