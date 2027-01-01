import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { subscriptionService, type BillingPeriodMonths, type Plan } from "../../services/api";
import { formatNumber, getLocale, t } from "../../i18n";

const PERIODS: BillingPeriodMonths[] = [1, 6, 12];

/** Whole amounts without ".00", cents otherwise. */
const price = (cents: number, currency: string) =>
  new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100);

/** Prices come from the same endpoint the billing screen uses, so this page can't go stale. */
const Pricing: React.FC = () => {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [months, setMonths] = useState<BillingPeriodMonths>(12);

  useEffect(() => {
    let gone = false;
    void subscriptionService.publicPlans().then((res) => {
      if (gone) return;
      if (res.success && res.data?.data?.length) setPlans(res.data.data);
      else setFailed(true);
    });
    return () => {
      gone = true;
    };
  }, []);

  const paid = plans?.find((plan) => !plan.is_free);
  const offered = PERIODS.filter((period) => paid?.periods?.some((item) => item.months === period));
  const discount = (period: BillingPeriodMonths) => paid?.periods?.find((item) => item.months === period)?.discount_percentage ?? 0;
  // The price the longer terms are compared with: one month at a time.
  const sorted = [...(plans ?? [])].sort((a, b) => Number(b.is_free) - Number(a.is_free) || a.price - b.price);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="home-section">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <h2 id="pricing-title" className="display text-5xl text-ink sm:text-7xl lg:text-8xl">{t("home.pricing.title")}</h2>
          <p className="mt-5 max-w-[44ch] text-base leading-7 text-muted sm:text-lg">{t("home.pricing.body")}</p>
        </div>
        {offered.length > 1 && (
          <div role="radiogroup" aria-label={t("home.pricing.period")} className="flex w-full gap-1 rounded-xl bg-sunken p-1 sm:w-auto">
            {offered.map((period) => (
              <button
                key={period}
                type="button"
                role="radio"
                aria-checked={months === period}
                onClick={() => setMonths(period)}
                className={`flex min-h-11 flex-1 flex-col items-center justify-center py-1 whitespace-nowrap rounded-lg px-1 text-sm leading-tight transition-colors sm:flex-none sm:flex-row sm:gap-1.5 sm:px-4 ${
                  months === period ? "bg-surface font-medium text-ink shadow-card" : "text-muted hover:text-ink"
                }`}
              >
                {t("home.pricing.months", { count: period })}
                {discount(period) > 0 && <span className="text-xs text-signal-text">−{formatNumber(discount(period) / 100, { style: "percent" })}</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {failed && (
        <p className="mt-12 rounded-2xl border border-line bg-surface p-6 text-base text-ink">
          {t("home.pricing.failed")}{" "}
          <Link to="/signup" className="font-medium underline underline-offset-4 hover:text-signal-text">{t("home.cta.start")}</Link>
        </p>
      )}
      {!plans && !failed && (
        <div aria-busy="true" className="mt-12 grid gap-4 md:grid-cols-2">
          {[0, 1].map((key) => <div key={key} className="h-96 animate-pulse rounded-3xl bg-sunken motion-reduce:animate-none" />)}
        </div>
      )}

      {plans && (
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {sorted.map((plan) => {
            const period = plan.periods?.find((item) => item.months === months) ?? plan.periods?.[0];
            const bought = plan.is_free ? 1 : period?.months ?? 1;
            const currency = plan.currency || "usd";
            const facts = plan.is_free
              ? [
                  plan.article_limit > 0 && t("home.pricing.freeArticles", { count: plan.article_limit }),
                  plan.site_limit > 0 && t("home.pricing.sites", { count: plan.site_limit }),
                  t("home.pricing.freeScan"),
                ]
              : [
                  plan.article_limit > 0 && t("home.pricing.articles", { count: plan.article_limit * bought }),
                  plan.site_limit > 0 && t("home.pricing.sites", { count: plan.site_limit }),
                  t("home.pricing.autopilot"),
                  t("home.pricing.refresh"),
                  t("home.pricing.shop"),
                ];
            return (
              <div key={plan.id} className={`flex flex-col rounded-3xl p-6 sm:p-9 ${plan.is_free ? "border border-line bg-surface" : "bg-night theme-dark"}`}>
                <h3 className="text-xl font-semibold text-ink">{plan.is_free ? t("home.pricing.freeName") : plan.name}</h3>
                <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
                  <span className="display text-6xl text-ink sm:text-7xl">{price(plan.is_free ? 0 : period?.monthly_price ?? plan.final_price, currency)}</span>
                  {!plan.is_free && <span className="text-base text-muted">{t("home.pricing.perMonth")}</span>}
                </p>
                <p className="mt-3 min-h-[3rem] text-sm leading-6 text-muted">
                  {plan.is_free
                    ? t("home.pricing.freeBody")
                    : t("home.pricing.total", { amount: price(period?.final_price ?? plan.final_price, currency), months: t("home.pricing.months", { count: bought }) })}
                </p>
                <ul className="mt-6 flex-1 space-y-3.5 border-t border-line pt-6">
                  {facts.filter(Boolean).map((fact) => (
                    <li key={String(fact)} className="flex gap-3 text-base text-ink">
                      <Check className={`mt-1 h-4 w-4 shrink-0 ${plan.is_free ? "text-muted" : "text-signal-text"}`} strokeWidth={2} />
                      {fact}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`press mt-9 flex h-12 items-center justify-center rounded-xl text-base font-semibold ${
                    plan.is_free ? "border border-line-strong text-ink hover:bg-sunken" : "bg-signal text-on-signal hover:bg-signal-hover"
                  }`}
                >
                  {plan.is_free ? t("home.pricing.freeCta") : t("home.pricing.proCta")}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Pricing;
