import type { Metadata } from "next";
import { ProjectDetailView } from "@/components/Views";
import { projects } from "@/lib/content";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title.en, description: project.summary.en } : { title: "Project not found" };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; return <ProjectDetailView slug={slug} />;
}
