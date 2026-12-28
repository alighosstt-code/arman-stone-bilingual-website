"use client";

import Link from "next/link";
import { copy, labels, type Article, type Product, type Project } from "@/lib/content";
import { useSite } from "./AppShell";
import { StoneArt } from "./StoneArt";

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { lang, basket, toggleBasket } = useSite();
  const t = copy[lang];
  const added = basket.includes(product.slug);
  return (
    <article className="product-card reveal">
      <Link href={`/collections/${product.slug}`} className="card-media" aria-label={`${t.viewDetails}: ${product.name[lang]}`}>
        <StoneArt palette={product.palette} variant={product.variant} label={product.name[lang]} />
        <span className="media-badge">{labels.finishes[product.finish][lang]}</span>
      </Link>
      <div className="card-body">
        <p className="card-kicker">{product.stone[lang]} · {product.tone[lang]}</p>
        <h3><Link href={`/collections/${product.slug}`}>{product.name[lang]}</Link></h3>
        <p>{product.description[lang]}</p>
        <ul className="tag-list" aria-label={t.applicationsLabel}>
          {product.applications.map((application) => <li key={application}>{labels.applications[application][lang]}</li>)}
        </ul>
        <div className="card-actions">
          <Link className="text-link" href={`/collections/${product.slug}`}>{t.viewDetails} <span aria-hidden="true">↗</span></Link>
          <button type="button" className={added ? "sample-button added" : "sample-button"} aria-pressed={added} onClick={() => toggleBasket(product.slug)}>
            {added ? `✓ ${t.added}` : `+ ${t.addSample}`}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { lang } = useSite();
  const t = copy[lang];
  return (
    <article className="project-card reveal">
      <Link href={`/projects/${project.slug}`} className="card-media tall" aria-label={`${t.caseStudy}: ${project.title[lang]}`}>
        <StoneArt palette={project.palette} variant={project.variant} label={project.title[lang]} />
        <span className="media-badge">{project.year}</span>
      </Link>
      <div className="card-body">
        <p className="card-kicker">{project.sector[lang]} · {project.location[lang]}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title[lang]}</Link></h3>
        <p>{project.summary[lang]}</p>
        <Link className="text-link" href={`/projects/${project.slug}`}>{t.caseStudy} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  const { lang } = useSite();
  const t = copy[lang];
  return (
    <article className="article-card reveal">
      <Link href={`/journal/${article.slug}`} className="card-media" aria-label={`${t.readMore}: ${article.title[lang]}`}>
        <StoneArt palette={article.palette} variant={article.variant} label={article.title[lang]} />
      </Link>
      <div className="card-body">
        <p className="card-kicker">{article.category[lang]} · {article.minutes} {t.minRead}</p>
        <h3><Link href={`/journal/${article.slug}`}>{article.title[lang]}</Link></h3>
        <p>{article.excerpt[lang]}</p>
        <Link className="text-link" href={`/journal/${article.slug}`}>{t.readMore} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return <div className="empty-state reveal" role="status"><span aria-hidden="true">◇</span><h3>{title}</h3><p>{text}</p>{action}</div>;
}

export function CatalogSkeleton({ label }: { label: string }) {
  return (
    <div className="skeleton-grid" role="status" aria-label={label}>
      {Array.from({ length: 6 }).map((_, index) => <div className="skeleton-card" key={index}><span /><i /><i className="short" /></div>)}
    </div>
  );
}
