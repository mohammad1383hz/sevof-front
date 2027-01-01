import React from "react";
import { useCountdown } from "../hooks/useCountdown";
import type { PlanCampaign } from "../services/api";
import { formatDate, formatNumber, t } from "../i18n";

const formatPercent = (n: number) => formatNumber(Math.round(n) / 100, { style: "percent" });

const pad2 = (n: number) => formatNumber(n, { minimumIntegerDigits: 2, useGrouping: false });

export interface CampaignDeal {
  months: number;
  /** Best discount for this period across paid plans (from the plans table) */
  discount: number;
}

/** One paid plan: monthly equivalent over the offered period vs. paying monthly (already formatted) */
export interface OfferPrice {
  id: string;
  name: string;
  monthlyText: string;
  wasText: string;
}

interface CampaignBannerProps {
  campaign: PlanCampaign;
  /** Eligible periods, best discount first */
  deals: CampaignDeal[];
  offers: OfferPrice[];
  onPick: (months: number) => void;
  /** Called when the campaign countdown reaches zero */
  onExpire: () => void;
}

const TimeBox: React.FC<{ value: number; label: string; urgent: boolean }> = ({ value, label, urgent }) => (
  <div
    className={`flex w-[42px] flex-col items-center rounded-lg border bg-white/[0.06] py-1 sm:w-[46px] ${
      urgent ? "border-brick-400/50" : "border-amber-300/25"
    }`}
  >
    <span className={`text-[16px] font-semibold leading-none tabular-nums ${urgent ? "text-brick-300" : "text-amber-200"}`}>
      {pad2(value)}
    </span>
    <span className="mt-0.5 text-xs font-semibold text-stone-400">{label}</span>
  </div>
);

/** Compact bar above the plans during a sale, with a countdown. Outside a sale the period switcher makes the offer. */
const CampaignBanner: React.FC<CampaignBannerProps> = ({ campaign, deals, offers, onPick, onExpire }) => {
  const left = useCountdown(campaign.seconds_left, onExpire);
  const best = deals[0];
  if (!best || left <= 0) return null;

  const urgent = left < 86400;
  // ends_at is the midnight after the last day; one second earlier is still the last day
  const endLabel = formatDate(new Date(new Date(campaign.ends_at).getTime() - 1000), { weekday: "long", day: "numeric", month: "long" });
  const months = formatNumber(best.months);

  return (
    <section
      aria-label={t("billing.campaign.aria", { title: campaign.title })}
      className="mb-5"
    >
      <div
        className="theme-dark flex flex-col items-center gap-3 rounded-2xl bg-night px-4 py-3 sm:flex-row sm:justify-between sm:px-5"
      >
        <div className="text-center sm:text-start">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="rounded-full bg-brick-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              {campaign.title}
              {campaign.extended && ` · ${t("billing.campaign.extended")}`}
            </span>
            <span className="text-xs font-semibold text-stone-300">
              {campaign.extended
                ? t("billing.campaign.lastChance", { date: endLabel })
                : t("billing.campaign.until", { date: endLabel })}
            </span>
          </div>
          <p className="mt-1.5 text-[15px] font-semibold text-white sm:text-[17px]">
            {t("billing.campaign.headline", { months })}{" "}
            <span className="text-signal-text">{t("billing.period.upTo", { percent: formatPercent(best.discount) })}</span>
          </p>
          {offers.map((o) => (
            <p key={o.id} className="mt-1.5 text-sm font-semibold text-white/85">
              <span dir="ltr" className="font-semibold text-white">{o.name}</span>: {t("billing.campaign.perMonth")}{" "}
              <span className="text-white/80 line-through decoration-brick-400/80">{o.wasText}</span>{" "}
              <span className="rounded-md bg-black/20 px-1.5 py-0.5 font-semibold text-signal-text">{o.monthlyText}</span>
            </p>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div dir="ltr" role="timer" aria-live="off" className="flex items-center gap-1">
            <TimeBox value={Math.floor(left / 86400)} label={t("billing.campaign.days")} urgent={urgent} />
            <TimeBox value={Math.floor((left % 86400) / 3600)} label={t("billing.campaign.hours")} urgent={urgent} />
            <TimeBox value={Math.floor((left % 3600) / 60)} label={t("billing.campaign.minutes")} urgent={urgent} />
            <TimeBox value={left % 60} label={t("billing.campaign.seconds")} urgent={urgent} />
          </div>
          <button
            type="button"
            onClick={() => onPick(best.months)}
            className="bg-signal whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold text-on-signal transition-colors hover:bg-signal-hover"
          >
            {t("billing.campaign.pick", { months })}
          </button>
        </div>
      </div>
    </section>
  );
};

export default CampaignBanner;
