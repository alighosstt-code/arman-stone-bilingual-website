import type { Metadata } from "next";
import { ArticleDetailView } from "@/components/Views";
import { articles } from "@/lib/content";

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title.en, description: article.excerpt.en } : { title: "Article not found" };
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; return <ArticleDetailView slug={slug} />;
}
