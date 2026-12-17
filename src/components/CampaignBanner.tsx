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
  /** Active sale campaign; without it the standing offer card shows without a countdown */
  campaign: PlanCampaign | null;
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
      urgent ? "border-rose-400/50" : "border-[#DDBB86]/25"
    }`}
  >
    <span className={`text-[16px] font-black leading-none tabular-nums ${urgent ? "text-rose-300" : "text-[#F5E6C8]"}`}>
      {pad2(value)}
    </span>
    <span className="mt-0.5 text-[9px] font-semibold text-[#A89D88]">{label}</span>
  </div>
);

/** Compact bar above the plans: the multi-month offer (and, during a sale, a countdown) */
const CampaignBanner: React.FC<CampaignBannerProps> = ({ campaign, deals, offers, onPick, onExpire }) => {
  const left = useCountdown(campaign?.seconds_left, onExpire);
  const best = deals[0];
  if (!best || (campaign && left <= 0)) return null;

  const urgent = left < 86400;
  // ends_at is the midnight after the last day; one second earlier is still the last day
  const endLabel = campaign
    ? formatDate(new Date(new Date(campaign.ends_at).getTime() - 1000), { weekday: "long", day: "numeric", month: "long" })
    : "";
  const months = formatNumber(best.months);

  return (
    <section
      aria-label={campaign ? t("billing.campaign.aria", { title: campaign.title }) : t("billing.campaign.offerAria", { months })}
      className={`mb-5 rounded-2xl p-[1px] shadow-lg ${
        campaign
          ? "bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDBB86] via-[#B08D57]/50 to-rose-500/70"
          : "bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDBB86] to-[#B08D57] shadow-[#5B47FB]/20"
      }`}
    >
      {/* Sale: dark card; standing offer: brand purple with gold */}
      <div
        className={`flex flex-col items-center gap-3 rounded-[15px] px-4 py-3 sm:flex-row sm:justify-between sm:px-5 ${
          campaign ? "bg-[#0E0C0B]" : "bg-gradient-to-r rtl:bg-gradient-to-l from-[#5B47FB] to-[#3A2BB8]"
        }`}
      >
        <div className="text-center sm:text-start">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {campaign ? (
              <>
                <span className="rounded-full bg-rose-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  🔥 {campaign.title}
                  {campaign.extended && ` · ${t("billing.campaign.extended")}`}
                </span>
                <span className="text-[11px] font-semibold text-[#CFC3AA]">
                  {campaign.extended
                    ? t("billing.campaign.lastChance", { date: endLabel })
                    : t("billing.campaign.until", { date: endLabel })}
                </span>
              </>
            ) : (
              <>
                <span className="rounded-full bg-gradient-to-r rtl:bg-gradient-to-l from-[#B08D57] to-[#DDBB86] px-2.5 py-0.5 text-[11px] font-extrabold text-[#14110F]">
                  ⭐ {t("billing.period.popular")}
                </span>
                <span className="text-[11px] font-semibold text-[#E4E0FF]">{t("billing.campaign.payOnce", { months })}</span>
              </>
            )}
          </div>
          <p className="mt-1.5 text-[15px] font-extrabold text-white sm:text-[17px]">
            {t("billing.campaign.headline", { months })}{" "}
            <span className="text-[#F0D9A8]">{t("billing.period.upTo", { percent: formatPercent(best.discount) })}</span>
          </p>
          {offers.map((o) => (
            <p key={o.id} className="mt-1.5 text-[12.5px] font-semibold text-white/85">
              <span dir="ltr" className="font-extrabold text-white">{o.name}</span>: {t("billing.campaign.perMonth")}{" "}
              <span className="text-white/60 line-through decoration-rose-400/80">{o.wasText}</span>{" "}
              <span className="rounded-md bg-white/15 px-1.5 py-0.5 font-extrabold text-[#F0D9A8]">{o.monthlyText}</span>
            </p>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {campaign && (
            <div dir="ltr" role="timer" aria-live="off" className="flex items-center gap-1">
              <TimeBox value={Math.floor(left / 86400)} label={t("billing.campaign.days")} urgent={urgent} />
              <TimeBox value={Math.floor((left % 86400) / 3600)} label={t("billing.campaign.hours")} urgent={urgent} />
              <TimeBox value={Math.floor((left % 3600) / 60)} label={t("billing.campaign.minutes")} urgent={urgent} />
              <TimeBox value={left % 60} label={t("billing.campaign.seconds")} urgent={urgent} />
            </div>
          )}
          <button
            type="button"
            onClick={() => onPick(best.months)}
            className="whitespace-nowrap rounded-xl bg-gradient-to-r rtl:bg-gradient-to-l from-[#B08D57] to-[#DDBB86] px-4 py-2.5 text-[12.5px] font-extrabold text-[#14110F] transition-opacity hover:opacity-90"
          >
            {t("billing.campaign.pick", { months })}
          </button>
        </div>
      </div>
    </section>
  );
};

export default CampaignBanner;
