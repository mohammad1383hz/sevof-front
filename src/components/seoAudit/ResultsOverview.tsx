import React from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAuditResponse, SeoCategory, SiteAudit } from "../../services/api";
import { SEVERITY, scoreColor } from "./shared";
import type { SeoSeverity } from "../../services/api";
import { t, tMaybe } from "../../i18n";
import { Braces, FileText, Image as ImageIcon, Network, Settings2, type LucideIcon } from "lucide-react";

const CATEGORY_ICON: Record<SeoCategory, LucideIcon> = {
  technical: Settings2,
  content: FileText,
  structure: Network,
  images: ImageIcon,
  schema: Braces,
};

export const ScoreRing: React.FC<{ score: number; size?: string }> = ({ score, size = "h-32 w-32" }) => {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className={`${size} shrink-0`} role="img" aria-label={t("doctor.results.ringAria", { score })}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--color-sunken)" strokeWidth="9" />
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
      <text x="50" y="51" textAnchor="middle" dominantBaseline="central" fontSize="32" fontWeight="600" fill="var(--color-ink)">
        {fa(score)}
      </text>
    </svg>
  );
};

const Tile: React.FC<{ label: string; value: React.ReactNode; hint?: string; tone?: string }> = ({ label, value, hint, tone = "text-ink" }) => (
  <div className="rounded-xl border border-sunken bg-surface p-3">
    <p className={`text-lg font-semibold tabular-nums ${tone}`}>{value}</p>
    <p className="text-sm font-medium text-ink-soft">{label}</p>
    {hint && <p className="text-sm text-muted">{hint}</p>}
  </div>
);

const Check: React.FC<{ ok: boolean | undefined; label: string; detail?: string }> = ({ ok, label, detail }) => (
  <li className="flex items-start gap-2">
    <span
      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${ok === undefined ? "bg-sunken text-muted" : ok ? "bg-moss-600 text-white" : "bg-brick-600 text-white"}`}
      aria-hidden="true"
    >
      {ok === undefined ? "?" : ok ? "✓" : "✗"}
    </span>
    <span className="min-w-0 text-sm text-ink-soft">
      {label}
      {detail && <span className="block text-xs text-muted">{detail}</span>}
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
  const c = audit.site_checks ?? {};
  const unknown = c.redirect_checks === "unknown";
  const sev = s.severities;

  return (
    <div className="space-y-3">
      {/* The score itself is at the top of the page; this part starts where that one stops. */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 className="text-lg font-semibold text-ink">{t("doctor.results.details")}</h2>
        {sev && (
          <ul className="flex flex-wrap gap-2">
            {(Object.keys(SEVERITY) as SeoSeverity[]).map((k) => (
              <li key={k} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${SEVERITY[k].badge}`}>
                {fa(sev[k] ?? 0)} {SEVERITY[k].label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <Tile label={t("doctor.results.pagesChecked")} value={fa(s.pages ?? 0)} hint={s.robots_blocked ? t("doctor.results.robotsBlocked", { count: fa(s.robots_blocked) }) : undefined} />
        <Tile label={t("doctor.results.indexable")} value={fa(s.indexable_pages ?? 0)} />
        <Tile label={t("doctor.results.broken")} value={fa(s.broken_pages ?? 0)} tone={(s.broken_pages ?? 0) > 0 ? "text-brick-600" : "text-accent"} />
        <Tile label={t("doctor.results.redirected")} value={fa(s.redirected_pages ?? 0)} tone={(s.redirected_pages ?? 0) > 0 ? "text-amber-700" : undefined} />
        <Tile
          label={t("doctor.results.avg")}
          value={s.avg_ms ? t("doctor.results.seconds", { count: fa(Math.round(s.avg_ms / 100) / 10) }) : "—"}
          tone={(s.avg_ms ?? 0) > 1500 ? "text-brick-600" : (s.avg_ms ?? 0) > 800 ? "text-amber-700" : "text-accent"}
        />
        <Tile label={t("doctor.results.images")} value={fa(s.images_checked ?? 0)} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="rounded-2xl border border-line bg-surface p-4">
          <p className="mb-3 text-sm font-semibold text-ink">{t("doctor.results.basics")}</p>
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
          {unknown && <p className="mt-2 text-sm text-muted">{t("doctor.results.unknownChecks")}</p>}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onCategory("all")}
            aria-pressed={category === "all"}
            className={`rounded-2xl border p-3 text-start transition ${category === "all" ? "border-signal bg-accent-soft/50" : "border-line bg-surface hover:border-accent/40"}`}
          >
            <p className="text-sm font-semibold text-ink">{t("doctor.results.all")}</p>
            <p className="mt-1 text-lg font-semibold text-ink">{fa(s.issues ?? 0)}</p>
            <p className="text-sm text-muted">{t("doctor.results.inCategories")}</p>
          </button>
          {(Object.keys(data.categories) as SeoCategory[]).map((k) => {
            const Icon = CATEGORY_ICON[k] ?? FileText;
            const cs = s.category_scores?.[k] ?? 100;
            const count = s.categories?.[k] ?? 0;
            return (
              <button
                key={k}
                type="button"
                onClick={() => onCategory(k)}
                aria-pressed={category === k}
                className={`rounded-2xl border p-3 text-start transition ${category === k ? "border-signal bg-accent-soft/50" : "border-line bg-surface hover:border-accent/40"}`}
              >
                <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Icon className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
                  <span className="truncate">{tMaybe(`doctor.category.${k}`, data.categories[k])}</span>
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <span className="text-lg font-semibold tabular-nums" style={{ color: scoreColor(cs) }}>
                    {fa(cs)}
                  </span>
                  <span className="text-xs text-muted">{count ? t("doctor.hero.issues", { count }) : t("doctor.results.noIssues")}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-sunken">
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
