import React from "react";
import { Link } from "react-router-dom";
import { formatNumber, t } from "../../i18n";

const STEPS = ["address", "read", "ideas", "decide"] as const;

/** What happens after signing up, told plainly. The page's last word before the footer. */
const FirstDay: React.FC = () => (
  <section id="first-day" aria-labelledby="first-day-title" className="scroll-mt-24 px-3 sm:px-5">
    <div className="mx-auto grid max-w-[1400px] gap-x-16 gap-y-12 rounded-3xl bg-night theme-dark px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-2">
      <div>
        <h2 id="first-day-title" className="display max-w-[11ch] text-5xl text-ink sm:text-7xl">{t("home.begin.title")}</h2>
        <p className="mt-6 max-w-[40ch] text-lg leading-8 text-muted">{t("home.begin.body")}</p>
        <Link to="/signup" className="press mt-8 inline-flex h-12 items-center rounded-xl bg-signal px-6 text-base font-semibold text-on-signal hover:bg-signal-hover">
          {t("home.cta.start")}
        </Link>
      </div>
      <ol>
        {STEPS.map((step, index) => (
          <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)] border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[3rem_minmax(0,1fr)]">
            <span className="pt-1 font-mono text-sm text-signal-text rtl:font-arabic">{formatNumber(index + 1)}</span>
            <div>
              <h3 className="text-xl font-semibold leading-7 text-ink">{t(`home.begin.${step}.title`)}</h3>
              <p className="mt-2 max-w-[52ch] text-base leading-7 text-muted">{t(`home.begin.${step}.body`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default FirstDay;
