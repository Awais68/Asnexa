import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { absoluteProjectImageSrc } from "@/pf/lib/utils";
import { ProjectDetailTemplate } from "@/pf/components/project-detail-template";
import { SITE_URL } from "@/pf/lib/site-url";


type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found", robots: { index: false } };

  const cover = project.images?.[0];

  return buildPageMetadata({
    title: project.metaTitle ?? `${project.title} — Case Study`,
    description: project.seoDescription ?? project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    ...(cover
      ? { ogImage: absoluteProjectImageSrc(cover, SITE_URL) }
      : {}),
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetailTemplate project={project} />;
}
