// Used only by scripts/prerender.mjs after a build: the public pages as HTML, in English.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import I18nRoot from "./i18n/I18nRoot";
import { t } from "./i18n";

export const PAGES: Record<string, { title: () => string; description: () => string }> = {
  "/": { title: () => t("common.appTitle"), description: () => t("home.hero.body") },
  "/privacy": { title: () => t("privacy.title") + " · Sevof", description: () => t("privacy.intro") },
};

/** The same tree as main.tsx, so React can take the finished page over instead of drawing it again. */
export const render = (path: string) => ({
  title: PAGES[path].title(),
  description: PAGES[path].description(),
  html: renderToString(
    <StrictMode>
      <I18nRoot>
        <App Router={({ children }) => <StaticRouter location={path}>{children}</StaticRouter>} />
      </I18nRoot>
    </StrictMode>,
  ),
});
