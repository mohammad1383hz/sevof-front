# Sevof — front (React panel)

Sevof is the global edition of the seobot/Youtix SEO agent: users add their website, Sevof analyzes it,
finds keyword and content opportunities, writes SEO articles and product articles, publishes them to
WordPress or Shopify, and refreshes them with Google Search Console data.

- This repo: `E:\backup\front-univeciry\seobot-national` (branched from the Iranian front `E:\backup\front-univeciry\seobot` at commit `456c788`).
- Backend: `D:\seobot-national` (Laravel; read its `CLAUDE.md` for API flows).
- When seobot gains a feature, port it here with a three-way merge (base `456c788`, or the last merged seobot commit),
  then move every user-facing string into the locales. Never copy changes back into seobot.

## Stack
React 19 + TypeScript + Vite 7 + Tailwind 3 + react-router 7. HTTP via axios in `src/services/api.ts`
(`request()` returns `ApiResponse<T>` = `{ success, data, message, status }`).

Scripts: `npm run dev`, `npm run build` (`tsc -b`, `vite build`, then `scripts/prerender.mjs`), `npm run lint`, `npm run i18n:check`.

Env (`.env`): `VITE_API_BASE_URL`, `VITE_UPLOADS_URL`, `VITE_GOOGLE_CLIENT_ID` (Sevof's own Google OAuth client),
`VITE_WP_PLUGIN_PAGE_URL` (WordPress.org page of the Sevof plugin, once published),
`VITE_SITE_URL` (the public address, used in canonical links, `robots.txt`, `sitemap.xml` and share tags; default `https://app.sevof.com`, see `src/config/site.ts`).

Loading and search engines:
- Every page except `HomePage` and `PrivacyPage` is loaded with `lazy()` in `App.tsx`. Keep it that way: the landing page must not download the account.
- The build writes finished English HTML for `/` and `/privacy` (`src/prerender.tsx`); `main.tsx` hydrates it only for an English visitor on that page.
  Anything that depends on the browser (date, theme, storage) must be filled in after mounting there, or hydration fails.
- Titles, canonical and `noindex` per route: `components/PageMeta.tsx`. Add a line there for every new route. `public/og.png` is the picture shown when the site is shared.

## Internationalization (8 languages)
`src/i18n/` — en (source), de, fr, es, pt, it, tr, ar (RTL). Language comes from `?lang=`, the saved choice,
the visitor's country, then English. Switching language re-mounts the app; signed-in state is kept outside it (`App.tsx`), so a sign-in in another tab never redirects at that moment.

- Use `t("namespace.key", vars)` for text, `tx(key, { part: <jsx/> })` when a sentence contains links/markup,
  `tMaybe(key, fallback)` for API-provided enums. Numbers/dates: `formatNumber`, `formatDate`, `formatRelative`, `getLocale()`.
- **Never** put user-visible text at module level as a plain string — it would freeze in the first language.
  Use getters (`get label() { return t(...) }`) or functions (see `refreshLabels.ts`, `chatModels.tsx`).
- Every key must exist in all 8 locales; non-English files are typed `typeof en`, so `tsc` fails on missing keys.
  Run `npm run i18n:check` after adding keys. Plurals are `{ one, other }` objects.
- Namespaces: home (the public landing page), privacy, common, auth, layout, billing, dashboard, support, developer, analyze, article, product, pps, landing,
  growth (Search Console results, article refreshes, past articles, referral, image export, Shopify banner texts).
- Use logical Tailwind classes (`ms-/me-/ps-/pe-/start-/end-`, `text-start`) so Arabic RTL works.
- The API docs page (`ApiDocsPage.tsx`) is intentionally English in every language (developer content); only its header is translated.

## Colors, modes and type
- `src/theme/palette.js` is the only place colors are defined, each role as a `[light, dark]` pair. `tailwind.config.js` turns it into
  classes and into `--rgb-*` / `--color-*` variables. Tailwind's default hues are removed, so `bg-blue-500` does nothing.
- The mode is `data-theme="light|dark"` on `<html>`, set before first paint in `index.html` and managed by `src/theme/theme.ts`
  (light, dark or device). The choice is kept in the browser and on the account (`PATCH /auth/profile`). Roles switch on their own, so
  don't write `dark:` variants. `theme-dark` / `theme-light` pin one part of a page to a mode.
- Roles: `signal` (orange) = the page's main action, switched on, picked, progress, new/unread, the logo, always with `text-on-signal`
  (icon tiles and highlights: `bg-signal-soft text-signal-text`); `action` = every other button, including "New chat" and buttons repeated in a list;
  `accent` (teal) = links, `bg-accent-soft` = quiet tags; `moss` = live, published, healthy; `amber` = needs attention; `brick` = failed or destructive;
  `canvas / surface / sunken / frame / line / ink / ink-soft / muted` = everything else.
- Never `bg-white` or `text-white` for interface surfaces: use `bg-surface`, `text-on-action`, `text-on-accent`.
- Dark panels inside a page are `bg-night theme-dark`; inside them use the normal roles.
- No gradients, glows, emoji icons, uppercase tracking or weights above 600 (except `.display` headlines). Icons are lucide, 1.5 stroke.
- Screen titles use `.page-title` on the one `<h1>` of the screen; big headlines use `.display`.
- Account text is `text-sm` (14px); `text-xs` (13px) is for captions, counts and pills. Nothing below 12px. Anything clickable is at least 24px in both directions.
- Ask "are you sure?" with `useConfirm()` (`src/hooks/useConfirm.tsx`), never `window.confirm` or `alert`.
- Every signed-in page sits in `Layout` (side menu). Pages that belong to no site (plans, profile, partnership) pass `getLastSite()`.
- Fixed brand colors stay literal: WordPress, Shopify and the Google result preview.
- Latin text is Archivo, code and figures JetBrains Mono, Arabic is Vazirmatn.

## Autopilot
- `ArticlesDashboardPage` has four tabs, opened with `?tab=topics|google|connection` (none = overview). Link straight to the tab you mean.
- Menu names: Blog articles, Product articles, Product pages, Category pages, All articles. Screen titles use the same words.
- `CampaignBanner` shows only for a real, dated campaign from the API.

## Landing page
- `src/pages/HomePage.tsx` with `src/components/home/*`, at `/` for visitors; signed-in users go to `/dashboard`.
- Prices come from `GET /public/plans`. The address typed in the hero is kept in `utils/pendingSite.ts` through sign-in and filled in on the analyze page.
- The dot figures are drawn in code (`dots.ts`) and stand still with reduced motion. The product window copies the real Autopilot page (same strings):
  change both together. Its bakery and numbers are marked as example data.
- `HomeFooter.tsx` links only to things that exist. There is no terms page yet.
- `/privacy` is `PrivacyPage.tsx` (texts in `privacy.ts`, owner details and date in `src/config/legal.ts`). It lists every outside company and what each gets:
  update it, and the date, whenever the product collects something new or starts using another service.
- Links between public pages carry `ARRIVE` (`utils/homeLinks.ts`) so the next page starts at the right place.
- Opening or reloading `/` always starts at the top, even for `/#pricing` (first script in `index.html`, `homeLinks.ts`). Only links inside the site go to a section.
- State only what the product does: no invented numbers, customers or reviews.

## Product rules that differ from seobot
- Sign-in: email + emailed 6-digit code, or Google. No phone/SMS anywhere. `/login` and `/signup` are one page (`LoginPage`, `mode`);
  the form sends `intent`, and the API answers `account_missing` / `account_exists` when the email belongs on the other one.
  `GoogleButton` shows a stand-in until Google's own button is drawn.
- Billing: Stripe Checkout in USD. API prices are **integer cents** (`fromCents`, `money()` in `SubscriptionPage.tsx`).
  Stripe returns to `/payment/result?session_id=…`; `PaymentResultPage` calls `subscriptionService.confirmStripe()` and polls briefly.
- Publishing targets: WordPress (plugin, `WordPressConnectionCard`) and Shopify (`ShopifyConnectionCard`),
  switched in `SiteConnectionPanel`. Wix/Webflow/Notion are shown as "soon".
  Shopify connects only through the merchant's own private app (`ShopifyOwnAppForm`: guide, copy fields, Client ID + Secret);
  `ShopifySettingsForm` sets the blog, author and auto-publish. The secret is never stored in the browser.
  Store address parsing and the form draft are in `utils/shopify.ts`; the publish bars share `article-generate/publishTarget.ts`.
- Published Shopify articles carry `shopify_article_id` / `shopify_url` (WordPress: `wp_post_id` / `wp_permalink`).
- Product prices use the product's ISO currency (`utils/priceUnit.ts` → `formatMoney`).
- Chat model ids: `sevof-mini`, `sevof-2-pro` (old `youtix-*` and `gpt-*` ids are mapped in `chatModels.tsx`).
- Brand name is **Sevof** everywhere. The WordPress plugin is Sevof Connector (`public/downloads/wordpress-plugin.zip`, REST namespace `sevof-connector/v1`); see backend CLAUDE.md.

## Known leftovers
- `src/pages/LandingPage.tsx`, `LandingPage2.tsx` and `src/components/landing/*` are not routed and contain copy from a
  third-party product ("SEObot AI"). Don't route or ship them; `HomePage.tsx` replaced them.
- `ValueProposition.tsx` and most `landing.*` strings are unused since the sign-in page was rebuilt.
- `public/logo.png` is still the old brand's file; `public/logo.svg` is a placeholder orange tile with an S.
- Persian comments remain in older files; they are comments only. New code comments should be English.
