// src/components/article-generate/GoogleResearchCard.tsx
// "We read Google before writing": the real Google page one for the article title and the target phrase's real demand.
// Data comes from the article's google_research field (backend SerpCompetitorService + SearchDemandService).
import { useState } from "react";
import type { Article, SerpPageType } from "../../types";
import { SearchDemandBadge } from "../SearchDemandBadge";
import { formatNumber, t } from "../../i18n";
import { tx } from "../../i18n/rich";
import { Search } from "lucide-react";

const fa = (n: number) => formatNumber(n);

const TYPE_META: Record<SerpPageType, { label: string; color: string; pill: string }> = {
  article: { get label() { return t("article.research.type.article"); }, color: "var(--color-accent)", pill: "bg-accent-soft text-accent-hover" },
  other: { get label() { return t("article.research.type.other"); }, color: "var(--color-muted)", pill: "bg-sunken text-ink-soft" },
  shop: { get label() { return t("article.research.type.shop"); }, color: "var(--color-signal)", pill: "bg-signal-soft text-signal-text" },
  marketplace: { get label() { return t("article.research.type.marketplace"); }, color: "var(--color-brick-600)", pill: "bg-brick-50 text-brick-600" },
  homepage: { get label() { return t("article.research.type.homepage"); }, color: "var(--color-ink-soft)", pill: "bg-sunken text-ink-soft" },
  video: { get label() { return t("article.research.type.video"); }, color: "var(--color-teal-400)", pill: "bg-accent-soft text-accent-hover" },
  forum: { get label() { return t("article.research.type.forum"); }, color: "var(--color-stone-400)", pill: "bg-sunken text-ink-soft" },
  reference: { get label() { return t("article.research.type.reference"); }, color: "var(--color-accent-hover)", pill: "bg-accent-soft text-accent-hover" },
};

const SERP_TYPE: Record<string, { label: string; insight: string }> = {
  commercial: {
    get label() { return t("article.research.serp.commercial"); },
    get insight() { return t("article.research.serp.commercialInsight"); },
  },
  informational: {
    get label() { return t("article.research.serp.informational"); },
    get insight() { return t("article.research.serp.informationalInsight"); },
  },
  mixed: {
    get label() { return t("article.research.serp.mixed"); },
    get insight() { return t("article.research.serp.mixedInsight"); },
  },
};

function Shimmer() {
  return (
    <div className="space-y-2.5">
      {[90, 75, 82].map((w, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-6 w-6 rounded-full bg-sunken animate-pulse" />
          <div className="h-3 rounded-full bg-sunken animate-pulse" style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>
  );
}

export const GoogleResearchCard: React.FC<{ article: Article }> = ({ article }) => {
  const [showAll, setShowAll] = useState(false);
  const research = article.google_research;
  const serp = research?.serp ?? null;
  const loading = !serp && (article.status === "creating_brief" || (article.status === "pending" && !article.brief));

  // Older articles (before this feature) have no data; don't show an empty card
  if (!serp && !loading && !research?.demand) return null;

  const results = serp?.results ?? [];
  const visible = showAll ? results : results.slice(0, 5);
  const competitors = results.filter((r) => !r.own).length;
  const readPages = results.filter((r) => r.words).length;
  const typeEntries = Object.entries(serp?.types ?? {}).filter(([, n]) => (n ?? 0) > 0) as [SerpPageType, number][];
  const totalTyped = typeEntries.reduce((sum, [, n]) => sum + n, 0) || 1;
  const serpType = serp ? SERP_TYPE[serp.serp_type] : null;

  return (
    <div className="bg-surface rounded-2xl border border-accent/20 p-5 overflow-hidden">
      <div className="flex items-start justify-between gap-3 mb-1">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-surface border border-line text-muted"><Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /></span>
            {t("article.research.title")}
          </h3>
          <p className="text-sm text-muted mt-1.5 leading-5">
            {serp ? (
              <>
                {tx("article.research.checked", { q: <b className="text-ink">“{serp.query}”</b> }, { count: fa(results.length) })}
                {readPages > 0 && t("article.research.readPages", { count: readPages })}.
              </>
            ) : (
              <>{t("article.research.reading", { title: article.title })}</>
            )}
          </p>
        </div>
        {serp && (
          <span className="shrink-0 rounded-full bg-signal text-on-signal text-xs font-medium px-2.5 py-1">{t("article.research.realData")}</span>
        )}
      </div>

      {research?.demand && (
        <div className="mt-3">
          <SearchDemandBadge demand={research.demand} />
        </div>
      )}

      {loading && (
        <div className="mt-4">
          <Shimmer />
        </div>
      )}

      {serp && serpType && (
        <>
          {/* key figures */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-4">
            <div className="rounded-xl bg-surface border border-line p-3">
              <div className="text-sm font-medium text-muted">{t("article.research.competitors")}</div>
              <div className="text-base font-semibold text-ink mt-0.5">{t("article.research.sites", { count: competitors })}</div>
            </div>
            <div className="rounded-xl bg-surface border border-line p-3">
              <div className="text-sm font-medium text-muted">{t("article.research.pageOne")}</div>
              <div className="text-base font-semibold text-ink mt-0.5">{serpType.label}</div>
            </div>
            <div className="rounded-xl bg-surface border border-line p-3">
              <div className="text-sm font-medium text-muted">{t("article.research.length")}</div>
              <div className="text-base font-semibold text-ink mt-0.5">
                {serp.recommended_words ? t("article.research.words", { count: serp.recommended_words }) : article.brief ? t("article.research.words", { count: article.brief.target_word_count }) : "—"}
              </div>
              <div className="text-sm text-muted">{serp.median_words ? t("article.research.competitorWords", { count: fa(serp.median_words) }) : t("article.research.matched")}</div>
            </div>
            <div className={`rounded-xl border p-3 ${serp.own_position ? "bg-accent-soft border-accent/25" : "bg-surface border-line"}`}>
              <div className="text-sm font-medium text-muted">{t("article.research.position")}</div>
              <div className="text-base font-semibold text-ink mt-0.5">
                {serp.own_position ? t("article.research.rank", { count: fa(serp.own_position) }) : t("article.research.notOnPageOne")}
              </div>
            </div>
          </div>

          {/* page-one mix */}
          {typeEntries.length > 0 && (
            <div className="mt-4">
              <div className="flex h-2.5 rounded-full overflow-hidden bg-sunken">
                {typeEntries.map(([type, n]) => (
                  <div key={type} style={{ width: `${(100 * n) / totalTyped}%`, background: TYPE_META[type]?.color ?? "var(--color-muted)" }} />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                {typeEntries.map(([type, n]) => (
                  <span key={type} className="inline-flex items-center gap-1 text-xs text-ink-soft">
                    <span className="h-2 w-2 rounded-sm" style={{ background: TYPE_META[type]?.color ?? "var(--color-muted)" }} />
                    {TYPE_META[type]?.label ?? type} {fa(n)}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="mt-3 rounded-xl bg-signal-soft border border-signal/30 p-3 text-sm leading-6 text-ink">
            <b className="text-signal-text">{t("article.research.result")}</b>
            {serpType.insight}
          </p>

          {(serp.references?.length ?? 0) > 0 && (
            <div className="mt-3 rounded-xl border border-accent/20 bg-surface p-3">
              <div className="text-sm font-semibold text-accent-hover mb-1.5">{t("article.research.references")}</div>
              <ul className="space-y-1">
                {serp.references!.map((ref) => (
                  <li key={ref.url} className="flex items-center gap-2 text-sm">
                    <a href={ref.url} target="_blank" rel="noreferrer" className="font-medium text-ink hover:text-accent truncate">
                      {ref.title}
                    </a>
                    <span className="text-xs text-muted font-mono shrink-0" dir="ltr">{ref.source}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* competitors */}
          <ol className="mt-4 divide-y divide-sunken rounded-xl border border-line bg-surface">
            {visible.map((r) => {
              const meta = TYPE_META[r.type] ?? TYPE_META.other;
              return (
                <li key={`${r.position}-${r.domain}`} className={`flex items-center gap-3 px-3 py-2.5 ${r.own ? "bg-accent-soft/60" : ""}`}>
                  <span className={`h-6 w-6 shrink-0 rounded-full text-xs font-semibold flex items-center justify-center ${
                    r.position <= 3 ? "bg-action text-on-action" : "bg-sunken text-ink-soft"
                  }`}>
                    {fa(r.position)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-ink truncate" title={r.title}>{r.title}</div>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <span className="text-xs text-muted font-mono" dir="ltr">{r.domain}</span>
                      {r.words && (
                        <span className="text-xs text-muted">
                          {t("article.research.words", { count: r.words })}{r.headings ? t("article.research.headings", { count: r.headings }) : ""}
                        </span>
                      )}
                    </div>
                  </div>
                  {r.own ? (
                    <span className="shrink-0 rounded-full bg-signal text-on-signal text-xs font-medium px-2 py-0.5">{t("article.research.yourSite")}</span>
                  ) : (
                    <span className={`shrink-0 rounded-full text-xs font-medium px-2 py-0.5 ${meta.pill}`}>{meta.label}</span>
                  )}
                </li>
              );
            })}
          </ol>
          {results.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="mt-2 text-sm font-medium text-accent hover:text-accent-hover"
            >
              {showAll ? t("article.research.showLess") : t("article.research.showAll", { count: fa(results.length) })}
            </button>
          )}
        </>
      )}
    </div>
  );
};
