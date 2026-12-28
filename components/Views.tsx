"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { filterProducts, relatedProducts, type CatalogFilters } from "@/lib/catalog";
import {
  applicationGuides, articles, copy, labels, products, projects,
  type Application, type ColorFamily, type Finish,
} from "@/lib/content";
import { useSite } from "./AppShell";
import { StoneArt } from "./StoneArt";
import { ArticleCard, CatalogSkeleton, EmptyState, ProductCard, ProjectCard, SectionHeading } from "./ui";

export function HomeView() {
  const { lang } = useSite(); const t = copy[lang];
  const featured = products.filter((product) => product.featured);
  return (
    <>
      <section className="hero">
        <div className="hero-copy reveal">
          <p className="eyebrow">{t.heroEyebrow}</p><h1>{t.heroTitle}</h1><p className="lead">{t.heroText}</p>
          <div className="hero-actions"><Link className="button primary" href="/collections">{t.explore}</Link><Link className="button secondary" href="/contact">{t.consult}</Link></div>
          <dl className="hero-stats">
            <div><dt>12</dt><dd>{t.results}</dd></div><div><dt>06</dt><dd>{t.nav.projects}</dd></div><div><dt>02</dt><dd>EN / FA · RTL</dd></div>
          </dl>
        </div>
        <div className="hero-art reveal" aria-hidden="true">
          <StoneArt palette={products[0].palette} variant={0} label="" className="hero-stone main" />
          <StoneArt palette={products[3].palette} variant={3} label="" className="hero-stone inset" />
          <div className="hero-caption"><strong>{products[0].name[lang]}</strong><span>{products[0].stone[lang]} · {labels.finishes[products[0].finish][lang]}</span></div>
        </div>
      </section>

      <section className="section">
        <div className="section-row"><SectionHeading eyebrow={t.featured} title={t.featured} text={t.featuredText} /><Link className="button secondary" href="/collections">{t.viewAll}</Link></div>
        <div className="grid cards-4">{featured.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </section>

      <section className="section split-section">
        <div><SectionHeading eyebrow={t.storyEyebrow} title={t.storyTitle} text={t.storyText} /><Link className="button secondary" href="/about">{t.nav.about}</Link></div>
        <div className="principle-list">{t.principles.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="section">
        <SectionHeading eyebrow={t.nav.applications} title={t.applicationsTitle} text={t.applicationsText} />
        <div className="grid cards-4">{(Object.keys(applicationGuides) as Application[]).map((application) => {
          const guide = applicationGuides[application];
          return <Link key={application} href={`/collections?application=${application}`} className="application-card reveal"><StoneArt palette={guide.palette} variant={guide.variant} label={guide.title[lang]} /><div><h3>{guide.title[lang]}</h3><p>{guide.text[lang]}</p></div></Link>;
        })}</div>
      </section>

      <section className="section"><div className="section-row"><SectionHeading eyebrow={t.nav.projects} title={t.projectsTitle} text={t.projectsText} /><Link className="button secondary" href="/projects">{t.nav.projects}</Link></div>
        <div className="grid cards-3">{projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>

      <section className="section"><div className="section-row"><SectionHeading eyebrow={t.nav.journal} title={t.journalTitle} /><Link className="button secondary" href="/journal">{t.nav.journal}</Link></div>
        <div className="grid cards-3">{articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} />)}</div></section>

      <section className="cta-band"><div><p className="eyebrow">{t.sample}</p><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><Link className="button light" href="/contact">{t.consult}</Link></section>
    </>
  );
}

export function CollectionsView() {
  const { lang } = useSite(); const t = copy[lang]; const searchParams = useSearchParams();
  const initialApplication = searchParams.get("application");
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<CatalogFilters>({
    query: "", application: (["facade", "interior", "flooring", "outdoor"].includes(initialApplication ?? "") ? initialApplication : "all") as CatalogFilters["application"],
    color: "all", finish: "all", sort: "featured",
  });
  useEffect(() => { const timer = window.setTimeout(() => setLoading(false), 420); return () => window.clearTimeout(timer); }, []);
  const results = useMemo(() => filterProducts(products, filters, lang), [filters, lang]);
  const update = <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <section className="page-section">
      <SectionHeading eyebrow={t.sample} title={t.collectionsTitle} text={t.collectionsText} />
      <div className="filter-panel" aria-label={t.collectionsTitle}>
        <label className="search-field"><span className="sr-only">{t.search}</span><input type="search" value={filters.query} onChange={(e) => update("query", e.target.value)} placeholder={t.search} /></label>
        <label><span>{t.applicationsLabel}</span><select value={filters.application} onChange={(e) => update("application", e.target.value as CatalogFilters["application"])}><option value="all">{t.allApplications}</option>{(Object.keys(labels.applications) as Application[]).map((key) => <option key={key} value={key}>{labels.applications[key][lang]}</option>)}</select></label>
        <label><span>{t.colour}</span><select value={filters.color} onChange={(e) => update("color", e.target.value as ColorFamily | "all")}><option value="all">{t.allColors}</option>{(Object.keys(labels.colors) as ColorFamily[]).map((key) => <option key={key} value={key}>{labels.colors[key][lang]}</option>)}</select></label>
        <label><span>{t.finish}</span><select value={filters.finish} onChange={(e) => update("finish", e.target.value as Finish | "all")}><option value="all">{t.allFinishes}</option>{(Object.keys(labels.finishes) as Finish[]).map((key) => <option key={key} value={key}>{labels.finishes[key][lang]}</option>)}</select></label>
        <label><span>{t.sort}</span><select value={filters.sort} onChange={(e) => update("sort", e.target.value as CatalogFilters["sort"])}><option value="featured">{t.sortFeatured}</option><option value="name">{t.sortName}</option><option value="stone">{t.sortStone}</option></select></label>
      </div>
      <div className="results-row" aria-live="polite"><strong>{loading ? "…" : results.length} {t.results}</strong><button type="button" className="text-button" onClick={() => setFilters({ query: "", application: "all", color: "all", finish: "all", sort: "featured" })}>{t.clearFilters}</button></div>
      {loading ? <CatalogSkeleton label={t.loading} /> : results.length ? <div className="grid cards-3">{results.map((product) => <ProductCard key={product.slug} product={product} />)}</div> : <EmptyState title={t.emptyTitle} text={t.emptyText} action={<button className="button secondary" type="button" onClick={() => setFilters({ query: "", application: "all", color: "all", finish: "all", sort: "featured" })}>{t.clearFilters}</button>} />}
    </section>
  );
}

export function ProductDetailView({ slug }: { slug: string }) {
  const { lang, basket, toggleBasket, openBasket } = useSite(); const t = copy[lang];
  const product = products.find((item) => item.slug === slug);
  if (!product) return <section className="page-section"><EmptyState title={t.emptyTitle} text={t.emptyText} action={<Link className="button secondary" href="/collections">{t.backCollections}</Link>} /></section>;
  const added = basket.includes(product.slug);
  const specs = [
    [t.stoneType, product.stone[lang]], [t.colour, labels.colors[product.color][lang]], [t.finish, labels.finishes[product.finish][lang]],
    [t.origin, product.origin[lang]], [t.formats, product.formats[lang]], [t.thickness, product.thickness[lang]],
    [t.absorption, product.absorption], [t.slip, product.slip[lang]], [t.maintenance, product.maintenance[lang]],
  ];
  return (
    <>
      <section className="detail-hero">
        <div className="detail-media"><StoneArt palette={product.palette} variant={product.variant} label={product.name[lang]} /></div>
        <div className="detail-copy">
          <Link className="back-link" href="/collections">← {t.backCollections}</Link>
          <p className="eyebrow">{product.stone[lang]} · {product.tone[lang]}</p><h1>{product.name[lang]}</h1>
          <p className="lead">{product.longDescription[lang]}</p>
          <ul className="tag-list large">{product.applications.map((application) => <li key={application}>{labels.applications[application][lang]}</li>)}</ul>
          <div className="hero-actions">
            <button type="button" className="button primary" aria-pressed={added} onClick={() => toggleBasket(product.slug)}>{added ? `✓ ${t.added}` : `+ ${t.addSample}`}</button>
            <button type="button" className="button secondary" onClick={openBasket}>{t.basket} ({basket.length})</button>
          </div>
          <p className="sample-note">{t.sample}</p>
        </div>
      </section>
      <section className="section split-section">
        <SectionHeading eyebrow={t.specifications} title={t.specifications} />
        <dl className="spec-table">{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section className="section"><SectionHeading eyebrow={t.related} title={t.related} /><div className="grid cards-3">{relatedProducts(products, product).map((item) => <ProductCard key={item.slug} product={item} />)}</div></section>
    </>
  );
}

export function ApplicationsView() {
  const { lang } = useSite(); const t = copy[lang];
  return <section className="page-section"><SectionHeading eyebrow={t.nav.applications} title={t.applicationsTitle} text={t.applicationsText} />
    <div className="application-list">{(Object.keys(applicationGuides) as Application[]).map((application, index) => {
      const guide = applicationGuides[application]; const count = products.filter((p) => p.applications.includes(application)).length;
      return <article key={application} className="application-row reveal"><StoneArt palette={guide.palette} variant={guide.variant} label={guide.title[lang]} /><div><p className="eyebrow">0{index + 1} · {count} {t.results}</p><h2>{guide.title[lang]}</h2><p>{guide.text[lang]}</p><Link className="button secondary" href={`/collections?application=${application}`}>{t.explore}</Link></div></article>;
    })}</div></section>;
}

export function ProjectsView() {
  const { lang } = useSite(); const t = copy[lang];
  return <section className="page-section"><SectionHeading eyebrow={t.caseStudy} title={t.projectsTitle} text={t.projectsText} /><div className="grid cards-3">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>;
}

export function ProjectDetailView({ slug }: { slug: string }) {
  const { lang } = useSite(); const t = copy[lang]; const project = projects.find((item) => item.slug === slug);
  if (!project) return <section className="page-section"><EmptyState title={t.emptyTitle} text={t.emptyText} action={<Link className="button secondary" href="/projects">{t.backProjects}</Link>} /></section>;
  const materials = project.stoneSlugs.map((stoneSlug) => products.find((product) => product.slug === stoneSlug)).filter(Boolean);
  return <>
    <section className="detail-hero"><div className="detail-media"><StoneArt palette={project.palette} variant={project.variant} label={project.title[lang]} /></div>
      <div className="detail-copy"><Link className="back-link" href="/projects">← {t.backProjects}</Link><p className="eyebrow">{t.caseStudy} · {project.year}</p><h1>{project.title[lang]}</h1><p className="lead">{project.summary[lang]}</p><p className="muted">{project.sector[lang]} · {project.location[lang]}</p>
      <dl className="metric-row">{project.metrics.map((metric) => <div key={metric.label.en}><dt>{metric.value}</dt><dd>{metric.label[lang]}</dd></div>)}</dl></div></section>
    <section className="section case-grid">
      {[[t.challenge, project.challenge[lang]], [t.solution, project.solution[lang]], [t.outcome, project.outcome[lang]]].map(([title, text]) => <article key={title}><h2>{title}</h2><p>{text}</p></article>)}
    </section>
    <section className="section"><SectionHeading eyebrow={t.materials} title={t.materials} /><div className="grid cards-3">{materials.map((product) => product && <ProductCard key={product.slug} product={product} />)}</div></section>
  </>;
}

export function JournalView() {
  const { lang } = useSite(); const t = copy[lang];
  return <section className="page-section"><SectionHeading eyebrow={t.nav.journal} title={t.journalTitle} /><div className="grid cards-3">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div></section>;
}

export function ArticleDetailView({ slug }: { slug: string }) {
  const { lang } = useSite(); const t = copy[lang]; const article = articles.find((item) => item.slug === slug);
  if (!article) return <section className="page-section"><EmptyState title={t.emptyTitle} text={t.emptyText} action={<Link className="button secondary" href="/journal">{t.backJournal}</Link>} /></section>;
  return <article className="article-detail">
    <Link className="back-link" href="/journal">← {t.backJournal}</Link>
    <p className="eyebrow">{article.category[lang]} · {article.date[lang]} · {article.minutes} {t.minRead}</p>
    <h1>{article.title[lang]}</h1><p className="lead">{article.excerpt[lang]}</p>
    <StoneArt palette={article.palette} variant={article.variant} label={article.title[lang]} className="article-hero" />
    <div className="article-body">{article.body.map((paragraph, index) => <p key={index}>{paragraph[lang]}</p>)}</div>
  </article>;
}

export function AboutView() {
  const { lang } = useSite(); const t = copy[lang];
  return <>
    <section className="page-section narrow"><SectionHeading eyebrow={t.nav.about} title={t.aboutTitle} text={t.aboutText} />
      <div className="principle-list">{t.principles.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section className="section"><SectionHeading eyebrow={t.processTitle} title={t.processTitle} /><div className="grid cards-4">{t.process.map(([title, text], index) => <article className="process-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="section split-section"><SectionHeading eyebrow={t.timelineTitle} title={t.timelineTitle} /><ol className="timeline">{t.timeline.map(([year, text]) => <li key={year}><strong>{year}</strong><p>{text}</p></li>)}</ol></section>
  </>;
}

interface LeadForm { name: string; email: string; company: string; type: string; location: string; area: string; timeline: string; message: string; consent: boolean; }
const initialLead: LeadForm = { name: "", email: "", company: "", type: "", location: "", area: "", timeline: "", message: "", consent: false };

export function ContactView() {
  const { lang, basket, clearBasket } = useSite(); const t = copy[lang];
  const [form, setForm] = useState<LeadForm>(initialLead);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadForm, string>>>({});
  const [reference, setReference] = useState<string | null>(null);
  const selected = basket.map((slug) => products.find((product) => product.slug === slug)).filter(Boolean);
  const set = <K extends keyof LeadForm>(key: K, value: LeadForm[K]) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<keyof LeadForm, string>> = {};
    if (!form.name.trim()) next.name = t.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t.errors.email;
    if (!form.type) next.type = t.errors.type;
    if (!form.area || Number(form.area) <= 0) next.area = t.errors.area;
    if (!form.timeline) next.timeline = t.errors.timeline;
    if (form.message.trim().length < 20) next.message = t.errors.message;
    if (!form.consent) next.consent = t.errors.consent;
    setErrors(next);
    if (Object.keys(next).length) return;
    setReference(`ARMAN-${Date.now().toString(36).toUpperCase()}`);
    clearBasket();
  };

  if (reference) return <section className="page-section narrow"><div className="success-panel" role="status"><span aria-hidden="true">✓</span><h1>{t.successTitle}</h1><p>{t.successText}</p><p><strong>{t.reference}:</strong> {reference}</p><button className="button secondary" type="button" onClick={() => { setForm(initialLead); setReference(null); }}>{t.sendAnother}</button></div></section>;

  const fieldError = (key: keyof LeadForm) => errors[key] ? <span className="field-error" id={`${key}-error`}>{errors[key]}</span> : null;
  return <section className="page-section contact-layout">
    <div><SectionHeading eyebrow={t.nav.contact} title={t.contactTitle} text={t.contactText} />
      <div className="selected-samples"><h2>{t.selectedSamples} ({selected.length})</h2>{selected.length ? <ul>{selected.map((product) => product && <li key={product.slug}><StoneArt palette={product.palette} variant={product.variant} label={product.name[lang]} className="basket-thumb" /><span><strong>{product.name[lang]}</strong><small>{product.stone[lang]}</small></span></li>)}</ul> : <p className="muted">{t.noSamples}</p>}<Link className="text-link" href="/collections">{t.explore} ↗</Link></div>
    </div>
    <form className="lead-form" onSubmit={submit} noValidate>
      <label>{t.fields.name}<input value={form.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} autoComplete="name" />{fieldError("name")}</label>
      <label>{t.fields.email}<input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} autoComplete="email" placeholder="you@company.com" />{fieldError("email")}</label>
      <label>{t.fields.company}<input value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" /></label>
      <label>{t.fields.type}<select value={form.type} onChange={(e) => set("type", e.target.value)} aria-invalid={Boolean(errors.type)} aria-describedby={errors.type ? "type-error" : undefined}>{t.fields.types.map((type, index) => <option key={type} value={index === 0 ? "" : type}>{type}</option>)}</select>{fieldError("type")}</label>
      <label>{t.fields.location}<input value={form.location} onChange={(e) => set("location", e.target.value)} /></label>
      <label>{t.fields.area}<input type="number" min="1" inputMode="decimal" value={form.area} onChange={(e) => set("area", e.target.value)} aria-invalid={Boolean(errors.area)} aria-describedby={errors.area ? "area-error" : undefined} />{fieldError("area")}</label>
      <label>{t.fields.timeline}<select value={form.timeline} onChange={(e) => set("timeline", e.target.value)} aria-invalid={Boolean(errors.timeline)} aria-describedby={errors.timeline ? "timeline-error" : undefined}>{t.fields.timelines.map((timeline, index) => <option key={timeline} value={index === 0 ? "" : timeline}>{timeline}</option>)}</select>{fieldError("timeline")}</label>
      <label className="full-field">{t.fields.message}<textarea rows={6} value={form.message} onChange={(e) => set("message", e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />{fieldError("message")}</label>
      <label className="checkbox-field full-field"><input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} /><span>{t.fields.consent}</span>{fieldError("consent")}</label>
      <button className="button primary full-field" type="submit">{t.fields.submit}</button>
    </form>
  </section>;
}
