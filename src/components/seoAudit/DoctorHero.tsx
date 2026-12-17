import React from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAuditResponse, SiteAudit } from "../../services/api";
import { ScoreRing } from "./ResultsOverview";
import TreatmentList from "./TreatmentList";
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
  const potential = plan?.potential ?? 0;
  const manual = plan?.manual ?? 0;
  const ready = data.connected && !data.plugin.needs_update;
  // Scan coverage: how many pages were seen, why it ended early, and the next larger scan
  const scanned = audit.summary?.pages ?? 0;
  const stopped = audit.summary?.crawl_stopped ?? null;
  const siteSize = audit.summary?.sitemap_urls ?? 0;
  const capped = scanned >= audit.max_pages && audit.max_pages < (data.scan?.max_pages ?? audit.max_pages);
  const nextSize = data.scan?.sizes.find((s) => s.pages > audit.max_pages) ?? null;

  const treatNote = !data.connected ? t("doctor.hero.connectFirst") : data.plugin.needs_update ? t("doctor.hero.updatePlugin") : t("doctor.hero.issues", { count: potential });
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-[#F3F2FB] bg-[#FAFAFE] px-4 py-2.5 sm:px-8">
          <TreatmentStepper states={["done", "active", "next"]} notes={[t("doctor.hero.pagesIssues", { pages: fa(scanned), issues: fa(total) }), treatNote, t("doctor.hero.reversible")]} />
        </div>

        <div className="flex items-center gap-4 px-4 py-3 sm:px-6">
          <ScoreRing score={score} size="h-20 w-20 shrink-0" />
          <div className="min-w-0 flex-1 text-start">
            <p className="text-[11px] font-bold text-[#9A9DB8]">{t("doctor.hero.result")}</p>
            <p className="text-lg font-black leading-7" style={{ color: scoreColor(score) }}>
              {scoreGrade(score)}
            </p>
            <p className="text-xs leading-6 text-[#3B3F5C] sm:text-sm">
              {tx("doctor.hero.summary", { pages: <b>{t("doctor.hero.pages", { count: scanned })}</b>, issues: <b>{t("doctor.hero.issues", { count: total })}</b> })}
            </p>
            {data.previous?.score != null && (
              <p className={`text-[11px] font-bold ${score >= data.previous.score ? "text-[#5B47FB]" : "text-[#B3453A]"}`}>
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
          <div className="border-t border-[#F0D9D3] bg-[#FBF3F0] px-4 py-2.5 sm:px-6">
            <p className="text-xs font-black text-[#7A2F27]">{t("doctor.hero.basicsTitle")}</p>
            <ul className="mt-1 grid gap-x-4 sm:grid-cols-2">
              {basics.map((g) => (
                <li key={g.code} className="flex items-start gap-2 text-xs leading-6 text-[#5C2A23]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B3453A]" aria-hidden="true" />
                  <span>
                    {basicText(g.code)}
                    {(g.could_fix ?? 0) > 0 && <span className="ms-1 inline-block whitespace-nowrap rounded-full bg-white px-1.5 text-[10px] font-bold text-[#5B47FB]">{t("doctor.hero.weFix")}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>

      <TreatmentList data={data} busy={busy} onTreat={onTreat} onOpenGroup={onOpenGroup} onConnect={onConnect} onPlans={onPlans} />

      {(stopped || capped) && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#EBD7AE] bg-[#FBF3E2] p-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 text-xs leading-6 text-[#5C4A1E]">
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
              className="shrink-0 rounded-xl bg-[#5B47FB] px-4 py-2 text-xs font-black text-white hover:bg-[#4935E0]"
            >
              {nextSize.allowed ? (nextSize.pages >= (data.scan?.max_pages ?? 0) ? t("doctor.hero.fullScan") : t("doctor.hero.scanPages", { count: fa(nextSize.pages) })) : t("doctor.hero.fullScanLocked")}
            </button>
          )}
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#5B47FB]/25 bg-[#EFEDFF]/40 p-4">
          <p className="text-2xl font-black text-[#5B47FB]">{fa(potential)}</p>
          <p className="text-xs font-bold text-[#0D0F23]">{t("doctor.hero.autoFix")}</p>
          <p className="text-[11px] text-[#7D819F]">{ready ? t("doctor.hero.autoFixReady") : t("doctor.hero.autoFixConnect")}</p>
        </div>
        <button type="button" onClick={onShowDetails} className="rounded-2xl border border-[#E4E5F0] bg-white p-4 text-start hover:border-[#6B4FB3]/40">
          <p className="text-2xl font-black text-[#4E3790]">{fa(manual)}</p>
          <p className="text-xs font-bold text-[#0D0F23]">{t("doctor.hero.guided")}</p>
          <p className="text-[11px] text-[#7D819F]">{t("doctor.hero.guidedBody")}</p>
        </button>
      </div>
    </div>
  );
};

export default DoctorHero;
