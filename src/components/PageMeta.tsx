import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { SITE_URL } from "../config/site";
import { getLang, t } from "../i18n";

/** Pages search engines may list. Everything else is the account. */
const PUBLIC: Record<string, (() => string | null) | undefined> = {
  "/": () => null,
  "/privacy": () => t("privacy.title"),
  "/login": () => t("home.cta.logIn"),
  "/signup": () => t("home.cta.start"),
};

/** First match wins. */
const ACCOUNT: [pattern: string, title: string][] = [
  ["/sites/:siteId/seo-audit", "layout.nav.seoDoctor"],
  ["/sites/:siteId/past-articles", "growth.past.title"],
  ["/sites/:siteId/page-product-seo", "layout.nav.productPageSeo"],
  ["/sites/:siteId/category-seo", "layout.nav.categorySeo"],
  ["/sites/:siteId/*", "layout.nav.automation"],
  ["/sites/dashboard", "layout.nav.automation"],
  ["/product-seo", "layout.nav.productSeo"],
  ["/dashboard", "layout.nav.contentSeo"],
  ["/subscription", "layout.nav.plans"],
  ["/support/*", "layout.nav.support"],
  ["/profile", "layout.nav.account"],
  ["/developer/api-docs", "developer.docs.title"],
  ["/developer/api-keys", "developer.keys.title"],
];

const put = (selector: string, tag: "meta" | "link", attrs: Record<string, string> | null) => {
  const found = document.head.querySelector(selector);
  if (!attrs) return found?.remove();
  const node = found ?? document.head.appendChild(document.createElement(tag));
  Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
};

/** Gives every page its own tab title, and keeps the account out of search results. */
const PageMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const open = PUBLIC[path];
    const key = ACCOUNT.find(([pattern]) => matchPath(pattern, path))?.[1];
    const name = open ? open() : key ? t(key) : null;
    document.title = name ? `${name} · Sevof` : t("common.appTitle");

    const lang = getLang();
    put('meta[name="robots"]', "meta", open ? null : { name: "robots", content: "noindex" });
    put('link[rel="canonical"]', "link", open ? { rel: "canonical", href: `${SITE_URL}${path}${lang === "en" ? "" : `?lang=${lang}`}` } : null);
    if (path === "/") put('meta[name="description"]', "meta", { name: "description", content: t("home.hero.body") });
  }, [pathname]);

  return null;
};

export default PageMeta;
