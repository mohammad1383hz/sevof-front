import React from "react";
import { Link } from "react-router-dom";
import HomeFooter from "../components/home/HomeFooter";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { ThemeButton } from "../components/ThemeToggle";
import { LEGAL } from "../config/legal";
import { formatDate, t } from "../i18n";
import { tx } from "../i18n/rich";
import { ARRIVE, useArrival } from "../utils/homeLinks";

const SECTIONS = ["collect", "use", "google", "share", "browser", "keep", "rights", "contact"] as const;
const COLLECTED = ["account", "site", "keys", "payment", "support", "usage"] as const;
/** Every outside company the product talks to. Keep in step with the backend's config/services.php and src/i18n/geo.ts. */
const COMPANIES = [
  { key: "writing", name: "OpenAI" },
  { key: "images", name: "Kie.ai, Cloudflare" },
  { key: "search", name: "JustSerpApi, Serper, SearchApi, Google Suggest" },
  { key: "payments", name: "Stripe" },
  { key: "google", name: "Google" },
  { key: "logo", name: "Clearbit, Google, unavatar.io" },
  { key: "country", name: "ipwho.is, country.is, ipapi.co" },
] as const;

const linkCls = "rounded font-medium text-accent underline underline-offset-4 hover:text-ink";

const Rows: React.FC<{ rows: { key: string; name: string; text: string; latin?: boolean }[] }> = ({ rows }) => (
  <dl className="border-b border-line">
    {rows.map(({ key, name, text, latin }) => (
      <div key={key} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
        <dt className="font-semibold text-ink">{latin ? <bdi dir="ltr">{name}</bdi> : name}</dt>
        <dd>{text}</dd>
      </div>
    ))}
  </dl>
);

const Section: React.FC<{ id: (typeof SECTIONS)[number]; children: React.ReactNode }> = ({ id, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
    <h2 id={`${id}-title`} className="mb-5 text-2xl font-semibold leading-8 text-ink sm:text-3xl sm:leading-10">{t(`privacy.${id}.title`)}</h2>
    <div className="space-y-4 text-base leading-7 text-ink-soft">{children}</div>
  </section>
);

/** Public at "/privacy", signed in or not. States only what the product really does. */
const PrivacyPage: React.FC = () => {
  useArrival();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-1 rounded-2xl border border-line bg-surface pe-2 ps-3 shadow-card sm:ps-4">
          <Link to="/" state={ARRIVE} className="me-auto flex items-center gap-2.5 rounded-lg">
            <img src="/logo.svg" alt="" className="h-8 w-8" />
            <span className="text-lg font-semibold text-ink">Sevof</span>
          </Link>
          <LanguageSwitcher compact />
          <ThemeButton />
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-5 pt-12 sm:px-8 sm:pt-20">
        <h1 className="display text-5xl text-ink sm:text-7xl">{t("privacy.title")}</h1>
        <p className="mt-5 text-sm text-muted">{t("privacy.updated", { date: formatDate(LEGAL.updated, { dateStyle: "long" }) })}</p>

        <div className="mt-10 grid gap-x-16 gap-y-12 sm:mt-16 lg:grid-cols-[16rem_minmax(0,46rem)]">
          <nav aria-label={t("privacy.contents")} className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-2 text-sm font-semibold text-ink">{t("privacy.contents")}</p>
            <ul>
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="block rounded py-1.5 text-base leading-6 text-muted transition-colors hover:text-ink">{t(`privacy.${id}.title`)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-14">
            <p className="text-xl leading-8 text-ink">{t("privacy.intro")}</p>

            <Section id="collect">
              <Rows rows={COLLECTED.map((key) => ({ key, name: t(`privacy.collect.${key}.name`), text: t(`privacy.collect.${key}.text`) }))} />
            </Section>
            <Section id="use">
              <ul className="list-disc space-y-2 ps-5 marker:text-signal-text">
                {(["run", "protect", "reply", "improve"] as const).map((key) => <li key={key}>{t(`privacy.use.${key}`)}</li>)}
              </ul>
            </Section>
            <Section id="google">
              <p>{t("privacy.google.signIn")}</p>
              <p>{t("privacy.google.console")}</p>
              <p>{t("privacy.google.ai")}</p>
              <p>
                {tx("privacy.google.policy", {
                  policy: (
                    <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer" className={linkCls}>
                      <bdi>{t("privacy.google.policyName")}</bdi>
                    </a>
                  ),
                })}
              </p>
              <p>{t("privacy.google.disconnect")}</p>
            </Section>
            <Section id="share">
              <p>{t("privacy.share.intro")}</p>
              <Rows rows={COMPANIES.map(({ key, name }) => ({ key, name, text: t(`privacy.share.${key}`), latin: true }))} />
              <p>{t("privacy.share.others")}</p>
            </Section>
            <Section id="browser">
              <p>{t("privacy.browser.body")}</p>
              <p>{t("privacy.browser.others")}</p>
            </Section>
            <Section id="keep">
              <p>{t("privacy.keep.account")}</p>
              <p>{t("privacy.keep.remove")}</p>
              <p>{t("privacy.keep.payments")}</p>
            </Section>
            <Section id="rights">
              <p>{t("privacy.rights.ask")}</p>
              <p>{t("privacy.rights.complain")}</p>
            </Section>
            <Section id="contact">
              <p>{tx("privacy.contact.email", { email: <a href={`mailto:${LEGAL.email}`} dir="ltr" className={linkCls}>{LEGAL.email}</a> })}</p>
              {(LEGAL.company || LEGAL.address) && (
                <address className="whitespace-pre-line not-italic">{[LEGAL.company, LEGAL.address].filter(Boolean).join("\n")}</address>
              )}
              <p>{t("privacy.contact.changes")}</p>
            </Section>
          </div>
        </div>
      </main>

      <HomeFooter />
    </div>
  );
};

export default PrivacyPage;
