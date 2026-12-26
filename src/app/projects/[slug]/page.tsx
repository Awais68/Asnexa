import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { ProjectDetailTemplate } from "@/pf/components/project-detail-template";
import { SITE_URL } from "@/pf/lib/site-url";
import { PROJECT_SHARE_IMAGES } from "@/pf/data/project-share-images";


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

  // A local cover does not guarantee its generated card exists. The manifest
  // is refreshed by npm run og:projects; other projects use the company card.
  const shareImage = Object.hasOwn(PROJECT_SHARE_IMAGES, project.slug)
    ? PROJECT_SHARE_IMAGES[project.slug]
    : undefined;

  return buildPageMetadata({
    title: project.metaTitle ?? caseStudyTitle(project.title),
    description: project.seoDescription ?? project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    ...(shareImage ? { ogImage: `${SITE_URL}${shareImage}` } : {}),
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetailTemplate project={project} />;
}
