import React, { useState } from "react";
import type { PlanCampaign } from "../services/api";
import { formatNumber, t } from "../i18n";

const formatPercent = (n: number) => formatNumber(Math.round(n) / 100, { style: "percent" });

/** The sale campaign's public discount code, shown above the sale banner with a copy button */
const CampaignCodeCard: React.FC<{ code: NonNullable<PlanCampaign["code"]> }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const months = code.months.map((m) => t("billing.period.months", { months: formatNumber(m) })).join(" · ");
  const percent = formatPercent(code.percent);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable; the code on the card is still selectable */
    }
  };

  return (
    <section
      aria-label={t("billing.campaign.codeAria", { percent })}
      className="mb-3 flex flex-col items-center gap-3 rounded-2xl border border-[#DDBB86]/40 bg-gradient-to-r rtl:bg-gradient-to-l from-[#FFF8EC] to-[#FBEFD9] px-4 py-3 text-center sm:flex-row sm:justify-between sm:px-5 sm:text-start"
    >
      <div>
        <p className="text-[14px] font-extrabold text-[#14110F] sm:text-[15px]">🎁 {t("billing.campaign.codeTitle", { percent })}</p>
        <p className="mt-1 text-[12px] leading-6 text-[#5C5346]">{t("billing.campaign.codeBody", { months })}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="flex shrink-0 items-center gap-2 rounded-xl border-2 border-dashed border-[#B08D57] bg-white px-4 py-2 transition-colors hover:bg-[#FFF8EC]"
        aria-label={t("billing.campaign.copyAria", { code: code.code })}
      >
        <span dir="ltr" className="select-all font-mono text-[17px] font-black tracking-widest text-[#14110F]">
          {code.code}
        </span>
        <span className="text-[11px] font-bold text-[#5B47FB]">{copied ? t("billing.campaign.copied") : t("billing.campaign.copy")}</span>
      </button>
    </section>
  );
};

export default CampaignCodeCard;
