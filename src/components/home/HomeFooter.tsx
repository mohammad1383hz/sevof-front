import React from "react";
import { Link, useLocation } from "react-router-dom";
import LanguageSwitcher from "../LanguageSwitcher";
import { ThemeButton } from "../ThemeToggle";
import { t } from "../../i18n";
import { ARRIVE, QUESTIONS, openItem } from "../../utils/homeLinks";

const linkCls = "rounded py-1.5 text-base leading-6 text-muted transition-colors hover:text-ink";

const Column: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="min-w-0">
    <h3 className="mb-3 text-lg font-semibold text-ink">{title}</h3>
    <ul className="flex flex-col items-start gap-1">
      {React.Children.map(children, (child) => child && <li className="flex max-w-full">{child}</li>)}
    </ul>
  </div>
);

/** A link to a part of the landing page, from that page or from another public one. */
const Jump: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) =>
  useLocation().pathname === "/" ? (
    <a href={`#${to}`} onClick={() => openItem(to)} className={linkCls}>{children}</a>
  ) : (
    <Link to={`/#${to}`} state={ARRIVE} className={linkCls}>{children}</Link>
  );

const HomeFooter: React.FC = () => (
  <footer className="mx-auto mt-16 max-w-[1400px] sm:mt-24">
    <div className="grid gap-x-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <nav aria-label={t("home.footer.label")} className="grid grid-cols-2 gap-x-8 gap-y-12 pb-12 lg:gap-x-12 lg:pb-20">
        <Column title={t("home.footer.product")}>
          <Jump to="how">{t("home.nav.how")}</Jump>
          {(["doctor", "products", "past", "chat"] as const).map((key) => (
            <Jump key={key} to={`feature-${key}`}>{t(`home.features.${key}.title`)}</Jump>
          ))}
        </Column>
        <Column title={t("home.footer.start")}>
          <Link to="/signup" className={linkCls}>{t("auth.signup.submit")}</Link>
          <Link to="/login" className={linkCls}>{t("home.cta.logIn")}</Link>
          <Jump to="top">{t("home.footer.check")}</Jump>
          <Jump to="pricing">{t("home.nav.pricing")}</Jump>
        </Column>
        <Column title={t("home.nav.worksWith")}>
          <Jump to="works-wordpress">WordPress</Jump>
          <a href="/downloads/wordpress-plugin.zip" download className={linkCls}>{t("home.footer.plugin")}</a>
          <Jump to="works-shopify">Shopify</Jump>
          <Jump to="works-google">Google Search Console</Jump>
          <Jump to="works-soon">
            <span dir="ltr">Wix, Webflow, Notion</span> <span className="whitespace-nowrap text-xs font-semibold text-signal-text">{t("home.footer.soon")}</span>
          </Jump>
        </Column>
        <Column title={t("home.nav.questions")}>
          {QUESTIONS.map((key) => (
            <Jump key={key} to={`question-${key}`}>{t(`home.faq.${key}.q`)}</Jump>
          ))}
        </Column>
      </nav>

      {/* The mark stands on the rule below and is cut by it. */}
      <svg viewBox="8.3 7.1 15.4 17.4" className="w-full self-end text-signal max-lg:mx-auto max-lg:max-w-sm" fill="none" aria-hidden="true">
        <path
          d="M21.2 11.2c-1.3-1.1-3-1.7-5-1.7-3 0-5 1.5-5 3.6 0 5.2 10.4 3.1 10.4 8.1 0 2.3-2.2 3.9-5.3 3.9-2.3 0-4.3-.8-5.8-2.2"
          stroke="currentColor"
          strokeWidth="4"
        />
      </svg>
    </div>

    <div className="border-t border-line px-5 py-6 sm:px-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <LanguageSwitcher openUp alignStart />
        <ThemeButton />
        <Link to="/privacy" state={ARRIVE} className="rounded py-1 text-sm text-muted transition-colors hover:text-ink sm:ms-auto">{t("home.footer.privacy")}</Link>
        <p className="text-sm text-muted">{t("landing.footer", { year: String(new Date().getFullYear()) })}</p>
      </div>
    </div>
  </footer>
);

export default HomeFooter;
