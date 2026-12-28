# Arman Stone — Bilingual Architectural Stone Showcase

A large, portfolio-grade corporate website built with **Next.js, React, and TypeScript** for **Arman Stone**, a fictional architectural stone brand.

> **Honest portfolio note:** Arman Stone, its products, projects, and articles are fictional. This is sample work by Alireza Torabi, not client work.

![Arman Stone cover](docs/cover.svg)

## What was built

This is a multi-view corporate website, not a single landing-page demo:

- **Home** — premium hero, featured stones, brand story, application entry points, project and journal previews, and conversion CTA.
- **Collections** — 12 fictional stones with English/Persian search, application/color/finish filters, sorting, result count, loading skeleton, and empty state.
- **Product detail** — 12 statically generated detail pages with long description, applications, specification table, sample-basket action, and related stones.
- **Applications** — facade, interior, flooring, and outdoor guides that deep-link into filtered collections.
- **Projects** — six concept case studies with challenge, material solution, outcome, metrics, and linked materials.
- **Journal** — six articles with listing and statically generated article detail pages.
- **About** — brand principles, specification workflow, and concept timeline.
- **Contact / quote request** — validated lead form with project type, location, area, timeline, message, consent, selected samples, and confirmation reference.
- **Sample basket** — add/remove stones from cards and detail pages, persistent drawer, localStorage persistence, and handoff into the quote form.
- **Newsletter form** — validated footer subscription state.
- **Bilingual UX** — complete English/Persian interface and content with correct LTR/RTL mirroring across every view; language preference persists locally.
- **Visual system** — locally rendered SVG stone artwork, premium minimal architectural styling, responsive layouts, focus states, skip link, reduced-motion support, and micro-interactions.
- **SEO** — route metadata, dynamic metadata for product/project/article pages, and static generation for detail routes.

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS design system with logical properties for RTL/LTR
- Local SVG-generated stone visuals (no hotlinked photography)
- Node test runner for catalog/language logic

## Architecture

```text
app/                 Routes and SEO metadata
components/          App shell, reusable cards, page views, SVG stone art
lib/content.ts       Typed bilingual content/data layer
lib/catalog.ts       Pure search, filtering, sorting, basket, related-product logic
tests/               Unit tests for catalog and language behavior
docs/                Repository cover artwork
```

The content layer separates products, projects, articles, application guides, labels, and UI copy from presentation components. Catalog behavior is implemented as pure functions so it can be tested independently from React.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Verify

```bash
npm test
npm run typecheck
npm run build
```

Verified during creation:

- Unit tests: **7 passed**
- TypeScript: **passed**
- Production build: **passed**
- Static generation: **33 routes/pages**, including 12 product, 6 project, and 6 article detail pages

## LinkedIn title

**Bilingual Architectural Stone Corporate Website — Next.js Portfolio Sample**

## LinkedIn description

A multi-page bilingual corporate website built with Next.js, React, and TypeScript for Arman Stone, a fictional architectural stone brand. The project includes a 12-stone catalogue with English/Persian search, application/color/finish filters and sorting, detailed product specifications, a persistent sample-request basket, application guides, six concept project case studies, a six-article journal, About and quote-request views, validated lead and newsletter forms, loading/empty states, SEO metadata, and complete English LTR / Persian RTL switching across every view.

This is a portfolio sample: the brand, products, projects, and articles are fictional and illustrative, not client work.


## Continuous integration

GitHub Actions runs the test suite, TypeScript check, and production build on every push and pull request targeting `main`.

## Author

Built by [Alireza Torabi](https://www.linkedin.com/in/alireza-torabi-dev) as a portfolio project. The brand, products, people, and data are fictional.
