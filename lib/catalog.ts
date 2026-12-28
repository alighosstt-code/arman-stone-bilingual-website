import type { Application, ColorFamily, Finish, Lang, Product } from "./content.ts";
import { labels } from "./content.ts";

export type SortMode = "featured" | "name" | "stone";
export interface CatalogFilters {
  query: string;
  application: Application | "all";
  color: ColorFamily | "all";
  finish: Finish | "all";
  sort: SortMode;
}

/** Normalizes English/Persian search input, including Arabic-script variants. */
export function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ًٌٍَُِّْ]/g, "")
    .replace(/‌/g, " ")
    .trim();
}

function productSearchText(product: Product, lang: Lang): string {
  return normalizeSearch([
    product.name.en, product.name.fa, product.stone.en, product.stone.fa,
    product.tone.en, product.tone.fa, labels.colors[product.color][lang],
    labels.finishes[product.finish][lang],
    ...product.applications.flatMap((application) => [labels.applications[application].en, labels.applications[application].fa]),
  ].join(" "));
}

export function filterProducts(products: Product[], filters: CatalogFilters, lang: Lang): Product[] {
  const query = normalizeSearch(filters.query);
  const filtered = products.filter((product) => {
    if (filters.application !== "all" && !product.applications.includes(filters.application)) return false;
    if (filters.color !== "all" && product.color !== filters.color) return false;
    if (filters.finish !== "all" && product.finish !== filters.finish) return false;
    return !query || productSearchText(product, lang).includes(query);
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "name") return a.name[lang].localeCompare(b.name[lang], lang);
    if (filters.sort === "stone") return a.stone[lang].localeCompare(b.stone[lang], lang) || a.name[lang].localeCompare(b.name[lang], lang);
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name[lang].localeCompare(b.name[lang], lang);
  });
}

export function toggleBasketItem(items: string[], slug: string): string[] {
  return items.includes(slug) ? items.filter((item) => item !== slug) : [...items, slug];
}

export function directionForLanguage(lang: Lang): "ltr" | "rtl" {
  return lang === "fa" ? "rtl" : "ltr";
}

export function relatedProducts(products: Product[], current: Product, limit = 3): Product[] {
  return products
    .filter((product) => product.slug !== current.slug)
    .map((product) => ({
      product,
      score: product.applications.filter((application) => current.applications.includes(application)).length * 2
        + Number(product.color === current.color) + Number(product.finish === current.finish),
    }))
    .sort((a, b) => b.score - a.score || a.product.name.en.localeCompare(b.product.name.en))
    .slice(0, limit)
    .map(({ product }) => product);
}
