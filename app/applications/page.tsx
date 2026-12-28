import type { Metadata } from "next";
import { ApplicationsView } from "@/components/Views";
export const metadata: Metadata = { title: "Applications", description: "Architectural stone applications for facades, interiors, flooring, and outdoor spaces." };
export default function ApplicationsPage() { return <ApplicationsView />; }
