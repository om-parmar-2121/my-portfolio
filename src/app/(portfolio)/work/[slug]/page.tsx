import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { CaseStudy } from "@/features/work/CaseStudy";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: requestedSlug } = await params;
  const project = projectsData.find(({ slug }) => slug === requestedSlug);
  return project ? pageMetadata("/work/" + project.slug, project.title, project.tagline) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug: requestedSlug } = await params;
  const project = projectsData.find(({ slug }) => slug === requestedSlug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
