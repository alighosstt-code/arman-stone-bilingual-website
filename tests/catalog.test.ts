import assert from "node:assert/strict";
import test from "node:test";
import { directionForLanguage, filterProducts, normalizeSearch, relatedProducts, toggleBasketItem } from "../lib/catalog.ts";
import { products } from "../lib/content.ts";

const base = { query: "", application: "all", color: "all", finish: "all", sort: "featured" } as const;

test("filters by application, colour, and finish together", () => {
  const result = filterProducts(products, { ...base, application: "facade", color: "ivory", finish: "honed" }, "en");
  assert.deepEqual(result.map((product) => product.slug), ["ivory-vein", "bone-limestone"]);
});

test("searches English and Persian product content", () => {
  assert.equal(filterProducts(products, { ...base, query: "travertine" }, "en").length, 2);
  assert.equal(filterProducts(products, { ...base, query: "تراورتن" }, "fa").length, 2);
});

test("normalizes Arabic-script variants for Persian search", () => {
  assert.equal(normalizeSearch("سنگ آهكي"), "سنگ آهکی");
  assert.ok(filterProducts(products, { ...base, query: "آهكي" }, "fa").length >= 2);
});

test("sorts by localized name without mutating the catalogue", () => {
  const before = products.map((product) => product.slug);
  const result = filterProducts(products, { ...base, sort: "name" }, "en");
  assert.equal(result[0].name.en, "Amber Court");
  assert.deepEqual(products.map((product) => product.slug), before);
});

test("basket toggling is immutable", () => {
  const start = ["ivory-vein"];
  assert.deepEqual(toggleBasketItem(start, "pearl-mist"), ["ivory-vein", "pearl-mist"]);
  assert.deepEqual(toggleBasketItem(start, "ivory-vein"), []);
  assert.deepEqual(start, ["ivory-vein"]);
});

test("language direction mapping is explicit", () => {
  assert.equal(directionForLanguage("en"), "ltr");
  assert.equal(directionForLanguage("fa"), "rtl");
});

test("related products exclude the current stone", () => {
  const current = products[0];
  const related = relatedProducts(products, current);
  assert.equal(related.length, 3);
  assert.ok(related.every((product) => product.slug !== current.slug));
});
