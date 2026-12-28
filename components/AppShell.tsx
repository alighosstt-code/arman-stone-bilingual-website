"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { directionForLanguage, toggleBasketItem } from "@/lib/catalog";
import { copy, products, type Lang } from "@/lib/content";
import { StoneArt } from "./StoneArt";

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  basket: string[];
  toggleBasket: (slug: string) => void;
  removeFromBasket: (slug: string) => void;
  clearBasket: () => void;
  openBasket: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside AppShell");
  return value;
}

const navItems = [
  ["home", "/"], ["collections", "/collections"], ["applications", "/applications"],
  ["projects", "/projects"], ["journal", "/journal"], ["about", "/about"], ["contact", "/contact"],
] as const;

function NewsletterForm() {
  const { lang } = useSite();
  const t = copy[lang];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  return (
    <form
      className="newsletter"
      onSubmit={(event) => {
        event.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus("error"); return; }
        setStatus("success"); setEmail("");
      }}
    >
      <div>
        <h3>{t.newsletterTitle}</h3>
        <p>{t.newsletterText}</p>
      </div>
      <div className="newsletter-row">
        <label className="sr-only" htmlFor="newsletter-email">{t.newsletterPlaceholder}</label>
        <input id="newsletter-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }} placeholder={t.newsletterPlaceholder} />
        <button type="submit">{t.subscribe}</button>
      </div>
      {status !== "idle" && <p className={status === "error" ? "form-error" : "form-success"} role="status">{status === "error" ? t.newsletterError : t.newsletterSuccess}</p>}
    </form>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<Lang>("en");
  const [basket, setBasket] = useState<string[]>([]);
  const [basketOpen, setBasketOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    const savedLang = window.localStorage.getItem("arman-lang");
    if (savedLang === "fa" || savedLang === "en") setLangState(savedLang);
    try {
      const savedBasket = JSON.parse(window.localStorage.getItem("arman-basket") ?? "[]") as unknown;
      if (Array.isArray(savedBasket)) setBasket(savedBasket.filter((item): item is string => typeof item === "string" && products.some((p) => p.slug === item)));
    } catch { /* ignore invalid demo storage */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "fa" ? "fa" : "en";
    document.documentElement.dir = directionForLanguage(lang);
    window.localStorage.setItem("arman-lang", lang);
  }, [lang]);

  useEffect(() => { window.localStorage.setItem("arman-basket", JSON.stringify(basket)); }, [basket]);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setBasketOpen(false); setMenuOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const value = useMemo<SiteContextValue>(() => ({
    lang, setLang, basket,
    toggleBasket: (slug) => setBasket((items) => toggleBasketItem(items, slug)),
    removeFromBasket: (slug) => setBasket((items) => items.filter((item) => item !== slug)),
    clearBasket: () => setBasket([]),
    openBasket: () => setBasketOpen(true),
  }), [basket, lang, setLang]);

  const basketProducts = basket.map((slug) => products.find((product) => product.slug === slug)).filter(Boolean);

  return (
    <SiteContext.Provider value={value}>
      <div className="site" dir={directionForLanguage(lang)} lang={lang}>
        <a className="skip-link" href="#main">{lang === "fa" ? "رفتن به محتوای اصلی" : "Skip to main content"}</a>
        <div className="sample-bar">{t.sample}</div>
        <header className="site-header">
          <Link href="/" className="brand" aria-label={t.brand}>
            <span className="brand-mark" aria-hidden="true">A</span>
            <span><strong>{t.brand}</strong><small>{t.brandSub}</small></span>
          </Link>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((open) => !open)}>
            {lang === "fa" ? "منو" : "Menu"}
          </button>
          <nav id="primary-nav" className={menuOpen ? "primary-nav open" : "primary-nav"} aria-label="Primary">
            {navItems.map(([key, href]) => (
              <Link key={key} href={href} className={pathname === href || (href !== "/" && pathname.startsWith(href)) ? "active" : undefined}>
                {t.nav[key]}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="language-toggle" role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === "en"} className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
              <button type="button" aria-pressed={lang === "fa"} className={lang === "fa" ? "active" : ""} onClick={() => setLang("fa")}>فا</button>
            </div>
            <button className="basket-button" type="button" onClick={() => setBasketOpen(true)} aria-label={`${t.basket}: ${basket.length}`}>
              <span aria-hidden="true">◫</span><span className="basket-label">{t.basket}</span><strong>{basket.length}</strong>
            </button>
          </div>
        </header>

        <main id="main">{children}</main>

        <footer className="site-footer">
          <div className="footer-grid">
            <div>
              <p className="footer-brand">{t.brand}</p>
              <p>{t.footer}</p>
            </div>
            <nav aria-label="Footer">
              {navItems.map(([key, href]) => <Link key={key} href={href}>{t.nav[key]}</Link>)}
            </nav>
            <NewsletterForm />
          </div>
        </footer>

        {basketOpen && (
          <div className="drawer-backdrop" role="presentation" onMouseDown={() => setBasketOpen(false)}>
            <aside className="basket-drawer" role="dialog" aria-modal="true" aria-label={t.basket} onMouseDown={(event) => event.stopPropagation()}>
              <div className="drawer-head">
                <div><p className="eyebrow">{t.sample}</p><h2>{t.basket}</h2></div>
                <button type="button" className="icon-button" onClick={() => setBasketOpen(false)} aria-label={t.close}>×</button>
              </div>
              <p className="muted">{t.basketHint}</p>
              {basketProducts.length === 0 ? <div className="empty-state"><h3>{t.basketEmpty}</h3><Link className="button secondary" href="/collections" onClick={() => setBasketOpen(false)}>{t.explore}</Link></div> : (
                <>
                  <ul className="basket-list">
                    {basketProducts.map((product) => product && (
                      <li key={product.slug}>
                        <StoneArt palette={product.palette} variant={product.variant} label={product.name[lang]} className="basket-thumb" />
                        <div><strong>{product.name[lang]}</strong><span>{product.stone[lang]} · {product.tone[lang]}</span></div>
                        <button type="button" onClick={() => value.removeFromBasket(product.slug)}>{t.remove}</button>
                      </li>
                    ))}
                  </ul>
                  <Link className="button primary full" href="/contact" onClick={() => setBasketOpen(false)}>{t.requestSamples}</Link>
                </>
              )}
            </aside>
          </div>
        )}
      </div>
    </SiteContext.Provider>
  );
}
