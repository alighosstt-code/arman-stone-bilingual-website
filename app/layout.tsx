import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Arman Stone — Bilingual Architectural Stone Showcase", template: "%s | Arman Stone" },
  description: "A bilingual English/Persian Next.js portfolio sample for a fictional architectural stone brand: collections, applications, projects, journal, sample basket, and quote requests.",
  keywords: ["Next.js", "React", "TypeScript", "bilingual website", "RTL", "architectural stone", "portfolio sample"],
  openGraph: { title: "Arman Stone — Bilingual Architectural Stone Showcase", description: "Portfolio sample with a fictional brand and products. Built with Next.js and TypeScript.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body><AppShell>{children}</AppShell></body></html>;
}
