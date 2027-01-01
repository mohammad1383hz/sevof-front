import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { subscriptionService, type SubscriptionUsageStats } from "../services/api";
import { formatDate, formatNumber, t } from "../i18n";

/** Same threshold as the subscription page: warn to renew from 80% usage. */
const LOW_CREDIT_THRESHOLD = 80;

const fa = (n: number) => formatNumber(n, { maximumFractionDigits: 1 });
const pctText = (n: number) => formatNumber(n / 100, { style: "percent" });

type Usage = SubscriptionUsageStats & { has_queued_subscription?: boolean };

/**
 * Credits used in the current subscription (the whole purchased period, not one month).
 * variant="card" for the automation page, variant="pill" for the chat bar.
 * Re-read whenever refreshKey changes (e.g. after each chat message).
 */
const CreditMeter: React.FC<{ variant?: "card" | "pill"; refreshKey?: unknown }> = ({ variant = "card", refreshKey }) => {
  const [usage, setUsage] = useState<Usage | null>(null);

  useEffect(() => {
    let alive = true;
    subscriptionService.me().then((res) => {
      if (alive && res.success && res.data) setUsage(res.data.subscription as Usage);
    });
    return () => {
      alive = false;
    };
  }, [refreshKey]);

  if (!usage) return null;

  const active = usage.has_active_subscription ? usage : null;
  const limit = active ? Number(active.credit_limit) : 0;
  const used = active ? Number(active.credit_used) : 0;
  const remaining = active ? Math.max(0, Number(active.remaining_credit)) : 0;
  const pct = limit > 0 ? Math.min(100, Math.max(0, (used / limit) * 100)) : active ? 0 : 100;
  const exhausted = !active || (limit > 0 && remaining <= 0);
  const low = !exhausted && pct >= LOW_CREDIT_THRESHOLD && !usage.has_queued_subscription;
  const tone = exhausted ? "red" : low ? "amber" : "green";
  const barColor = { red: "bg-brick-600", amber: "bg-amber-500", green: "bg-signal" }[tone];

  if (variant === "pill") {
    return (
      <Link
        to="/subscription"
        title={active ? t("billing.meter.usedOf", { used: fa(used), limit: fa(limit) }) : t("billing.meter.noPlan")}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
          tone === "red"
            ? "border-brick-200 bg-brick-50 text-brick-600"
            : tone === "amber"
            ? "border-amber-200 bg-amber-50 text-amber-800"
            : "border-accent-line bg-surface text-accent-hover hover:bg-accent-soft"
        }`}
      >
        <BoltIcon />
        <span>{active ? t("billing.meter.remaining", { count: fa(remaining) }) : t("billing.meter.noPlan")}</span>
        {active && limit > 0 && (
          <span className="h-1.5 w-10 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
            <span className={`block h-full rounded-full ${barColor}`} style={{ width: `${100 - pct}%` }} />
          </span>
        )}
        {(low || exhausted) && <span className="underline underline-offset-2">{exhausted ? t("billing.meter.renew") : t("billing.meter.topUp")}</span>}
      </Link>
    );
  }

  const months = active?.period_months ?? 1;

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-signal-soft text-signal-text">
            <BoltIcon />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-ink">{t("billing.meter.title")}</p>
            {active && (
              <p className="text-sm font-medium text-muted">
                {active.plan_name}
                {!active.is_free && <> · {months === 1 ? t("billing.period.monthly") : months === 12 ? t("billing.period.yearly") : t("billing.period.months", { months: fa(months) })}</>}
                {active.ends_at && <> · {t("billing.meter.validUntil", { date: formatDate(active.ends_at) })}</>}
              </p>
            )}
          </div>
        </div>
        {active && limit > 0 && (
          <p className="text-sm font-medium text-ink-soft">
            {fa(used)} <span className="font-medium text-muted">{t("billing.meter.of", { limit: fa(limit) })}</span>
          </p>
        )}
      </div>

      {active && limit > 0 && (
        <>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-sunken" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={t("billing.meter.aria")}>
            <div className={`h-full rounded-full transition ${barColor}`} style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-sm font-medium text-muted">
            {t("billing.meter.remainingPct", { count: fa(remaining), percent: pctText(Math.round(100 - pct)) })}
            {usage.has_queued_subscription && t("billing.meter.nextQueued")}
          </p>
        </>
      )}

      {(low || exhausted) && (
        <div
          className={`mt-3 flex flex-col items-start gap-2 rounded-xl border px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between ${
            exhausted ? "border-brick-200 bg-brick-50" : "border-amber-200 bg-amber-50"
          }`}
        >
          <p className={`text-sm font-semibold leading-relaxed ${exhausted ? "text-brick-600" : "text-amber-800"}`}>
            {!active
              ? t("billing.meter.noPlanBody")
              : exhausted
              ? t("billing.meter.exhaustedBody")
              : t("billing.meter.lowBody", { percent: pctText(Math.round(100 - pct)) })}
          </p>
          <Link
            to="/subscription"
            className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium text-white ${
 exhausted ? "bg-brick-600 hover:bg-brick-600" : "bg-amber-600 hover:bg-amber-700"
 }`}
          >
            {exhausted ? t("billing.meter.renewPlan") : t("billing.meter.nextPlan")}
          </Link>
        </div>
      )}
    </div>
  );
};

function BoltIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" />
    </svg>
  );
}

export default CreditMeter;
