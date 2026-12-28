import type { Metadata } from "next";
import { AboutView } from "@/components/Views";
export const metadata: Metadata = { title: "About", description: "About the fictional Arman Stone material-library concept and its specification workflow." };
export default function AboutPage() { return <AboutView />; }
