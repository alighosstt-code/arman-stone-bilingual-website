import type { Metadata } from "next";
import { JournalView } from "@/components/Views";
export const metadata: Metadata = { title: "Journal", description: "Specification, design, care, and bilingual catalogue insights for architects and builders." };
export default function JournalPage() { return <JournalView />; }
