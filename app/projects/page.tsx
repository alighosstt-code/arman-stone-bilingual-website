import type { Metadata } from "next";
import { ProjectsView } from "@/components/Views";
export const metadata: Metadata = { title: "Projects", description: "Concept architectural stone case studies with materials, challenges, solutions, and outcomes." };
export default function ProjectsPage() { return <ProjectsView />; }
