import type { Metadata } from "next";
import { ContactView } from "@/components/Views";
export const metadata: Metadata = { title: "Contact & Quote Request", description: "Request fictional stone samples or a structured architectural project quote in this portfolio demonstration." };
export default function ContactPage() { return <ContactView />; }
