import React from "react";
import { Plus } from "lucide-react";
import DotField from "../components/home/DotField";
import DotFigure from "../components/home/DotFigure";
import Features from "../components/home/Features";
import FirstDay from "../components/home/FirstDay";
import HomeFooter from "../components/home/HomeFooter";
import HomeHeader from "../components/home/HomeHeader";
import Loop from "../components/home/Loop";
import Pricing from "../components/home/Pricing";
import ProductWindow from "../components/home/ProductWindow";
import SiteForm from "../components/home/SiteForm";
import { t } from "../i18n";
import { tx } from "../i18n/rich";
import { QUESTIONS, useArrival } from "../utils/homeLinks";

const PLATFORMS = [
  { name: "WordPress", key: "wordpress" },
  { name: "Shopify", key: "shopify" },
  { name: "Google Search Console", key: "google" },
  { name: "Wix, Webflow, Notion", key: "soon" },
] as const;

/** The public landing page, shown at "/" to anyone who isn't signed in. */
const HomePage: React.FC = () => {
  useArrival();

  return (
  <div id="top" className="min-h-screen bg-canvas text-ink">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-action focus:px-4 focus:py-2 focus:text-on-action">
      {t("home.nav.skip")}
    </a>
    <HomeHeader />

    <main id="main">
      <section className="mx-auto max-w-[1400px] px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
        <h1 className="display home-hero-title text-ink">
          {tx("home.hero.title", {
            figure: (
              <span aria-hidden="true" className="mx-[0.06em] inline-block h-[0.78em] w-[1.9em] overflow-hidden rounded-[0.2em] bg-night theme-dark align-[-0.08em]">
                <DotFigure glyph="rise" size={11} columns={27} ground={false} className="h-full w-full" />
              </span>
            ),
          })}
        </h1>
        <div className="mt-9 grid gap-6 sm:mt-12 lg:grid-cols-2 lg:items-end lg:gap-16">
          <p className="max-w-[46ch] text-lg leading-8 text-muted sm:text-xl">{t("home.hero.body")}</p>
          <div className="w-full max-w-xl lg:ms-auto">
            <SiteForm />
            <p className="mt-3 px-1 text-sm text-muted">{t("home.hero.note")}</p>
          </div>
        </div>
      </section>

      <div className="px-3 sm:px-5">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-night theme-dark px-3 pt-20 sm:px-10 sm:pt-32 lg:px-24">
          <DotField className="absolute inset-0 h-full w-full" />
          {/* The window follows the visitor's own mode, not the dark panel it stands on. */}
          <div className="home-window relative mx-auto max-w-6xl"><ProductWindow /></div>
        </div>
        <p className="mx-auto mt-3 max-w-[1400px] px-2 text-sm text-muted">{t("home.window.note")}</p>
      </div>

      <section className="home-section">
        <p className="display max-w-[26ch] text-4xl text-ink sm:text-6xl lg:text-7xl">
          {tx("home.statement.text", { quiet: <span className="text-muted">{t("home.statement.quiet")}</span> })}
        </p>
      </section>

      <Loop />
      <Features />

      <section id="works-with" aria-labelledby="works-title" className="home-section grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <h2 id="works-title" className="display text-5xl text-ink sm:text-7xl">{t("home.works.title")}</h2>
          <p className="mt-5 max-w-[40ch] text-base leading-7 text-muted sm:text-lg">{t("home.works.body")}</p>
        </div>
        <dl className="border-b border-line">
          {PLATFORMS.map(({ name, key }) => (
            <div key={key} id={`works-${key}`} className="grid scroll-mt-24 gap-x-8 gap-y-1.5 border-t border-line py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <dt dir="ltr" className={`text-xl font-semibold rtl:text-right sm:text-2xl ${key === "soon" ? "text-muted" : "text-ink"}`}>{name}</dt>
              <dd className="text-base leading-7 text-muted">{t(`home.works.${key}`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Pricing />

      <section id="questions" aria-labelledby="questions-title" className="home-section grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <h2 id="questions-title" className="display text-5xl text-ink sm:text-7xl">{t("home.faq.title")}</h2>
        <div className="border-b border-line">
          {QUESTIONS.map((key) => (
            <details key={key} id={`question-${key}`} className="group scroll-mt-24 border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {t(`home.faq.${key}.q`)}
                <Plus className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" strokeWidth={1.5} />
              </summary>
              <p className="max-w-[60ch] pb-6 text-base leading-7 text-muted">{t(`home.faq.${key}.a`)}</p>
            </details>
          ))}
        </div>
      </section>
    </main>

    <FirstDay />

    <HomeFooter />
  </div>
  );
};

export default HomePage;
