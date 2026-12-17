import React from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAuditResponse, SeoCategory, SiteAudit } from "../../services/api";
import { SEVERITY, scoreColor, scoreGrade } from "./shared";
import type { SeoSeverity } from "../../services/api";
import { t, tMaybe } from "../../i18n";

const CATEGORY_ICON: Record<SeoCategory, string> = {
  technical: "⚙️",
  content: "📝",
  structure: "🧭",
  images: "🖼️",
  schema: "🧩",
};

export const ScoreRing: React.FC<{ score: number; size?: string }> = ({ score, size = "h-32 w-32" }) => {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className={`${size} shrink-0`} role="img" aria-label={t("doctor.results.ringAria", { score })}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="#F3F2FB" strokeWidth="9" />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={scoreColor(score)}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={`${(score / 100) * c} ${c}`}
        transform="rotate(-90 50 50)"
        style={{ transition: "stroke-dasharray 1s ease-out" }}
      />
      <text x="50" y="48" textAnchor="middle" dominantBaseline="central" fontSize="28" fontWeight="900" fill="#0D0F23">
        {fa(score)}
      </text>
      <text x="50" y="70" textAnchor="middle" fontSize="9" fill="#9A9DB8">
        {t("doctor.results.of100")}
      </text>
    </svg>
  );
};

const Tile: React.FC<{ label: string; value: React.ReactNode; hint?: string; tone?: string }> = ({ label, value, hint, tone = "text-[#0D0F23]" }) => (
  <div className="rounded-xl border border-[#F3F2FB] bg-white p-3">
    <p className={`text-lg font-black tabular-nums ${tone}`}>{value}</p>
    <p className="text-[11px] font-bold text-[#3B3F5C]">{label}</p>
    {hint && <p className="text-[10px] text-[#9A9DB8]">{hint}</p>}
  </div>
);

const Check: React.FC<{ ok: boolean | undefined; label: string; detail?: string }> = ({ ok, label, detail }) => (
  <li className="flex items-start gap-2">
    <span
      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-black text-white ${ok === undefined ? "bg-[#B8C4BF]" : ok ? "bg-[#5B47FB]" : "bg-[#B3453A]"}`}
      aria-hidden="true"
    >
      {ok === undefined ? "?" : ok ? "✓" : "✗"}
    </span>
    <span className="min-w-0 text-xs text-[#3B3F5C]">
      {label}
      {detail && <span className="block text-[10px] text-[#9A9DB8]">{detail}</span>}
      <span className="sr-only">{ok === undefined ? t("doctor.results.unknown") : ok ? t("doctor.results.healthy") : t("doctor.results.hasIssue")}</span>
    </span>
  </li>
);

/** Report header: overall score, comparison with the last scan, key figures, site basics and per-category scores. */
const ResultsOverview: React.FC<{
  audit: SiteAudit;
  data: SeoAuditResponse;
  category: SeoCategory | "all";
  onCategory: (c: SeoCategory | "all") => void;
}> = ({ audit, data, category, onCategory }) => {
  const s = audit.summary ?? {};
  const score = audit.score ?? 0;
  const prev = data.previous?.score;
  const delta = prev != null ? score - prev : null;
  const c = audit.site_checks ?? {};
  const unknown = c.redirect_checks === "unknown";
  const sev = s.severities;

  return (
    <div className="space-y-3">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#E4E5F0] bg-white p-4 sm:flex-row sm:items-center sm:p-5">
        <ScoreRing score={score} />
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="text-[11px] font-bold text-[#9A9DB8]">{t("doctor.results.score")}</p>
          <p className="text-lg font-black sm:text-xl" style={{ color: scoreColor(score) }}>
            {scoreGrade(score)}
          </p>
          <p className="mt-1 text-xs leading-6 text-[#7D819F]">
            {t("doctor.results.summary", { pages: fa(s.pages ?? 0), images: fa(s.images_checked ?? 0), links: fa(s.external_checked ?? 0), issues: fa(s.issues ?? 0) })}
          </p>
          {delta != null && (
            <p className={`mt-1 text-xs font-bold ${delta > 0 ? "text-[#5B47FB]" : delta < 0 ? "text-[#B3453A]" : "text-[#7D819F]"}`}>
              {delta > 0 ? t("doctor.hero.better", { count: fa(delta) }) : delta < 0 ? t("doctor.hero.worse", { count: fa(-delta) }) : t("doctor.results.noChange")}
              {data.previous?.issues != null && s.issues != null && data.previous.issues > s.issues && t("doctor.results.fewer", { count: fa(data.previous.issues - s.issues) })}
            </p>
          )}
          {sev && (
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              {(Object.keys(SEVERITY) as SeoSeverity[]).map((k) => (
                <span key={k} className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${SEVERITY[k].badge}`}>
                  {fa(sev[k] ?? 0)} {SEVERITY[k].label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <Tile label={t("doctor.results.pagesChecked")} value={fa(s.pages ?? 0)} hint={s.robots_blocked ? t("doctor.results.robotsBlocked", { count: fa(s.robots_blocked) }) : undefined} />
        <Tile label={t("doctor.results.indexable")} value={fa(s.indexable_pages ?? 0)} />
        <Tile label={t("doctor.results.broken")} value={fa(s.broken_pages ?? 0)} tone={(s.broken_pages ?? 0) > 0 ? "text-[#B3453A]" : "text-[#5B47FB]"} />
        <Tile label={t("doctor.results.redirected")} value={fa(s.redirected_pages ?? 0)} tone={(s.redirected_pages ?? 0) > 0 ? "text-[#8A5A12]" : undefined} />
        <Tile
          label={t("doctor.results.avg")}
          value={s.avg_ms ? t("doctor.results.seconds", { count: fa(Math.round(s.avg_ms / 100) / 10) }) : "—"}
          tone={(s.avg_ms ?? 0) > 1500 ? "text-[#B3453A]" : (s.avg_ms ?? 0) > 800 ? "text-[#8A5A12]" : "text-[#5B47FB]"}
        />
        <Tile label={t("doctor.results.images")} value={fa(s.images_checked ?? 0)} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="rounded-2xl border border-[#E4E5F0] bg-white p-4">
          <p className="mb-3 text-xs font-black text-[#0D0F23]">{t("doctor.results.basics")}</p>
          <ul className="space-y-2.5">
            <Check ok={unknown ? undefined : c.https} label={t("doctor.results.https")} />
            <Check ok={unknown ? undefined : c.https ? !c.http_serves_content : undefined} label={t("doctor.results.httpRedirect")} />
            <Check ok={unknown ? undefined : !c.www_duplicate} label={t("doctor.results.oneVersion")} />
            <Check ok={c.robots_found} label={t("doctor.results.robots")} />
            <Check
              ok={c.sitemap_found ?? undefined}
              label={t("doctor.results.sitemap")}
              detail={c.sitemap_found ? t("doctor.results.sitemapUrls", { count: fa(c.sitemap_urls ?? 0) }) : c.sitemap_found === null ? t("doctor.results.sitemapSlow") : undefined}
            />
            <Check ok={unknown ? undefined : !c.soft_404} label={t("doctor.results.real404")} />
          </ul>
          {unknown && <p className="mt-2 text-[10px] text-[#9A9DB8]">{t("doctor.results.unknownChecks")}</p>}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onCategory("all")}
            aria-pressed={category === "all"}
            className={`rounded-2xl border p-3 text-start transition ${category === "all" ? "border-[#5B47FB] bg-[#EFEDFF]/50" : "border-[#E4E5F0] bg-white hover:border-[#5B47FB]/40"}`}
          >
            <p className="text-xs font-black text-[#0D0F23]">{t("doctor.results.all")}</p>
            <p className="mt-1 text-lg font-black text-[#0D0F23]">{fa(s.issues ?? 0)}</p>
            <p className="text-[10px] text-[#9A9DB8]">{t("doctor.results.inCategories")}</p>
          </button>
          {(Object.keys(data.categories) as SeoCategory[]).map((k) => {
            const cs = s.category_scores?.[k] ?? 100;
            const count = s.categories?.[k] ?? 0;
            return (
              <button
                key={k}
                type="button"
                onClick={() => onCategory(k)}
                aria-pressed={category === k}
                className={`rounded-2xl border p-3 text-start transition ${category === k ? "border-[#5B47FB] bg-[#EFEDFF]/50" : "border-[#E4E5F0] bg-white hover:border-[#5B47FB]/40"}`}
              >
                <p className="truncate text-xs font-black text-[#0D0F23]">
                  {CATEGORY_ICON[k]} {tMaybe(`doctor.category.${k}`, data.categories[k])}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <span className="text-lg font-black tabular-nums" style={{ color: scoreColor(cs) }}>
                    {fa(cs)}
                  </span>
                  <span className="text-[10px] text-[#9A9DB8]">{count ? t("doctor.hero.issues", { count }) : t("doctor.results.noIssues")}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#F3F2FB]">
                  <div className="h-full rounded-full" style={{ width: `${cs}%`, background: scoreColor(cs), transition: "width 1s ease-out" }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResultsOverview;
