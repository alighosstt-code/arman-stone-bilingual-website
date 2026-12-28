import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionsView } from "@/components/Views";
export const metadata: Metadata = { title: "Collections", description: "Search and filter twelve fictional architectural stones by application, colour, and finish." };
export default function CollectionsPage() { return <Suspense fallback={<section className="page-section"><p>Loading collections…</p></section>}><CollectionsView /></Suspense>; }
