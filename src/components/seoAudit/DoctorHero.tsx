import React from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAuditResponse, SiteAudit } from "../../services/api";
import { ScoreRing } from "./ResultsOverview";
import TreatmentList from "./TreatmentList";
import { remainingOf } from "./remaining";
import { TreatmentStepper, scoreColor, scoreGrade } from "./shared";
import { t } from "../../i18n";
import { tx } from "../../i18n/rich";

/** Issues behind "I search for my site's name and it doesn't show up", in plain words. */
const BASIC_CODES = [
  "site_search_hidden", "site_robots_blocks_all", "home_title_weak", "site_name_missing", "site_tagline_default",
  "no_seo_plugin", "site_sitemap_missing", "site_no_https", "site_slow_server",
] as const;
const isBasic = (code: string) => (BASIC_CODES as readonly string[]).includes(code);
const basicText = (code: string) => t(`doctor.basics.${code}`);

/** A plain summary for non-experts + the next step: AI treatment. */
const DoctorHero: React.FC<{
  audit: SiteAudit;
  data: SeoAuditResponse;
  busy: boolean;
  onTreat: (codes: string[], credit: number) => void;
  onOpenGroup: (code: string) => void;
  onConnect: () => void;
  onScan: (pages: number) => void;
  onPlans: () => void;
  onShowDetails: () => void;
}> = ({ audit, data, busy, onTreat, onOpenGroup, onConnect, onScan, onPlans, onShowDetails }) => {
  const score = audit.score ?? 0;
  const plan = data.plan;
  const total = audit.summary?.issues ?? 0;
  const basics = data.groups.filter((g) => isBasic(g.code));
  // Nothing left in the list below means nothing left to fix, whatever the plan estimated before.
  const allFixed = !data.groups.some((g) => remainingOf(g) > 0);
  const potential = allFixed ? 0 : plan?.potential ?? 0;
  const manual = plan?.manual ?? 0;
  // Scan coverage: how many pages were seen, why it ended early, and the next larger scan
  const scanned = audit.summary?.pages ?? 0;
  const stopped = audit.summary?.crawl_stopped ?? null;
  const siteSize = audit.summary?.sitemap_urls ?? 0;
  const capped = scanned >= audit.max_pages && audit.max_pages < (data.scan?.max_pages ?? audit.max_pages);
  const nextSize = data.scan?.sizes.find((s) => s.pages > audit.max_pages) ?? null;

  const treatNote = !data.connected ? t("doctor.hero.connectFirst") : data.plugin.needs_update ? t("doctor.hero.updatePlugin") : t("doctor.hero.issues", { count: potential });
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="border-b border-sunken bg-surface px-4 py-2.5 sm:px-8">
          <TreatmentStepper states={allFixed ? ["done", "done", "active"] : ["done", "active", "next"]} notes={[t("doctor.hero.pagesIssues", { pages: fa(scanned), issues: fa(total) }), treatNote, t("doctor.hero.reversible")]} />
        </div>

        <div className="flex items-center gap-4 px-4 py-3 sm:px-6">
          <ScoreRing score={score} size="h-20 w-20 shrink-0" />
          <div className="min-w-0 flex-1 text-start">
            <p className="text-sm font-medium text-muted">{t("doctor.results.score")}</p>
            <p className="text-lg font-semibold leading-7" style={{ color: scoreColor(score) }}>
              {scoreGrade(score)}
            </p>
            <p className="text-sm leading-6 text-ink-soft ">
              {tx("doctor.hero.summary", { pages: <b>{t("doctor.hero.pages", { count: scanned })}</b>, issues: <b>{t("doctor.hero.issues", { count: total })}</b> })}
            </p>
            {data.previous?.score != null && (
              <p className={`text-sm font-medium ${score >= data.previous.score ? "text-accent" : "text-brick-600"}`}>
                {score > data.previous.score
                  ? t("doctor.hero.better", { count: fa(score - data.previous.score) })
                  : score < data.previous.score
                    ? t("doctor.hero.worse", { count: fa(data.previous.score - score) })
                    : t("doctor.hero.same")}
              </p>
            )}
          </div>
        </div>

        {basics.length > 0 && (
          <div className="border-t border-brick-200 bg-brick-50 px-4 py-2.5 sm:px-6">
            <p className="text-sm font-semibold text-brick-800">{t("doctor.hero.basicsTitle")}</p>
            <ul className="mt-1 grid gap-x-4 sm:grid-cols-2">
              {basics.map((g) => (
                <li key={g.code} className="flex items-start gap-2 text-sm leading-6 text-brick-800">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brick-600" aria-hidden="true" />
                  <span>
                    {basicText(g.code)}
                    {(g.could_fix ?? 0) > 0 && <span className="ms-1 inline-block whitespace-nowrap rounded-full bg-surface px-1.5 text-xs font-medium text-accent">{t("doctor.hero.weFix")}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>

      <TreatmentList data={data} busy={busy} onTreat={onTreat} onOpenGroup={onOpenGroup} onConnect={onConnect} onPlans={onPlans} />

      {(stopped || capped) && (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 text-sm leading-6 text-amber-800">
            {stopped === "unresponsive" ? (
              <>
                <b>{t("doctor.hero.stoppedEarly")}</b> {t("doctor.hero.unresponsive", { count: fa(scanned) })}
              </>
            ) : stopped === "blocked" ? (
              <>
                <b>{t("doctor.hero.stoppedEarly")}</b> {t("doctor.hero.blocked", { count: fa(scanned) })}
              </>
            ) : stopped === "user" ? (
              <>
                <b>{t("doctor.hero.userStopped")}</b>{t("doctor.hero.userStoppedBody", { count: fa(scanned) })}
              </>
            ) : stopped === "time_limit" ? (
              <>
                <b>{t("doctor.hero.timeLimit")}</b>{t("doctor.hero.timeLimitBody", { count: fa(scanned) })}
              </>
            ) : (
              <>
                {tx("doctor.hero.coverage", { pages: <b>{fa(scanned)}</b> })}
                {siteSize > scanned ? tx("doctor.hero.coverageSitemap", { count: <b>{fa(siteSize)}</b> }) : ""}
                {t("doctor.hero.coverageMore")}
              </>
            )}
          </div>
          {capped && nextSize && (
            <button
              type="button"
              onClick={() => (nextSize.allowed ? onScan(nextSize.pages) : onPlans())}
              className="shrink-0 rounded-xl bg-signal px-4 py-2 text-sm font-semibold text-on-signal hover:bg-signal-hover"
            >
              {nextSize.allowed ? (nextSize.pages >= (data.scan?.max_pages ?? 0) ? t("doctor.hero.fullScan") : t("doctor.hero.scanPages", { count: fa(nextSize.pages) })) : t("doctor.hero.fullScanLocked")}
            </button>
          )}
        </div>
      )}

      {manual > 0 && (
        <button type="button" onClick={onShowDetails} className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 text-start transition-colors hover:border-line-strong">
          <span className="w-11 shrink-0 text-center text-2xl font-semibold tabular-nums text-ink">{fa(manual)}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-ink">{t("doctor.hero.guided")}</span>
            <span className="block text-sm text-muted">{t("doctor.hero.guidedBody")}</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default DoctorHero;
