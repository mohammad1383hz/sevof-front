import { AiBubble } from "./AiBubble";
import { t, getLocale } from "../../../i18n";

type ResearchType = "keyword_clusters" | "competitor_gaps";

export type Recommendation = {
  title?: string;
  description?: string;
  priority?: "high" | "medium" | "low" | number;
  action?: string;
};
type KeywordCluster = {
  id: number;
  name: string;
  primary_keyword: string;
  related_keywords: string[];
  search_intent: string;
  estimated_search_volume: number;
  volume_label: string;
  trend_direction: "up" | "stable" | "down" | "unavailable" | "estimated";
  trend_percentage: number | null;
  difficulty: string;
  opportunity_score: number;
  competitor_count: number;
  data_source: string;
  evidence: {
    why_now?: string;
    source?: string;
    trend_note?: string;
    query_metrics?: unknown[];
    serp_sample?: unknown[];
  };
};

// فقط همان دو جمله‌ای که سرویس بک‌اند واقعاً تولید و ذخیره می‌کند:
// summary (چرا رقیب حساب می‌شود و چه چیزی را پوشش می‌دهد) و gap (چه
// چیزی نسبت به این رقیب کم داریم). بقیه‌ی فیلدها (keywords/evidence_urls/
// ranking_positions/appearances) داده‌ی قطعی PHP هستند، نه نوشته‌ی AI.
type CompetitorEvidence = {
  source?: string;
  summary?: string;
  gap?: string;
  keywords?: string[];
  evidence_urls?: string[];
  ranking_positions?: number[];
  appearances?: number;
};

type Competitor = {
  id: number;
  domain: string | null;
  display_name: string;
  best_position: number | null;
  visibility_score: number;
  threat_level: "low" | "medium" | "high";
  threat_score: number;
  data_source: string;
  evidence: CompetitorEvidence;
};

type GapIntent = "informational" | "commercial" | "transactional" | "navigational";
type SiteCoverage = "missing" | "weak" | "ranking_low";

// site_gap و content_outline عمداً از اینجا حذف شدند: بک‌اند دیگر آن‌ها را
// از AI نمی‌خواهد، چون در هیچ‌کجای این کامپوننت رندر نمی‌شدند.
type GapEvidence = {
  source?: string;
  keyword?: string;
  intent?: GapIntent;
  site_coverage?: SiteCoverage;
  current_site_position?: number | null;
  competitor_domain?: string | null;
  competitor_url?: string | null;
  competitor_title?: string | null;
  competitor_position?: number | null;
  recommended_format?: string;
  evidence_urls?: string[];
};

type ContentGap = {
  id: number;
  query: string;
  title: string;
  gap_type: string;
  description: string;
  recommended_angle: string;
  opportunity_score: number;
  threat_level: "low" | "medium" | "high";
  competitor: string | null;
  data_source: string;
  evidence: GapEvidence;
};

const intentMeta: Record<GapIntent, { label: string; bg: string; text: string }> = {
  informational: { label: "analyze.research.intent.informational", bg: "var(--color-sunken)", text: "var(--color-ink)" },
  commercial: { label: "analyze.research.intent.commercial", bg: "var(--color-signal-soft)", text: "var(--color-signal-text)" },
  transactional: { label: "analyze.research.intent.transactional", bg: "var(--color-accent-soft)", text: "var(--color-accent-hover)" },
  navigational: { label: "analyze.research.intent.navigational", bg: "var(--color-stone-100)", text: "var(--color-muted)" },
};

const coverageMeta: Record<SiteCoverage, { label: string; bg: string; text: string }> = {
  missing: { label: "analyze.research.coverage.missing", bg: "var(--color-brick-50)", text: "var(--color-brick-600)" },
  weak: { label: "analyze.research.coverage.weak", bg: "var(--color-amber-50)", text: "var(--color-amber-700)" },
  ranking_low: { label: "analyze.research.coverage.low", bg: "var(--color-amber-50)", text: "var(--color-amber-700)" },
};

const threatLabel: Record<"low" | "medium" | "high", string> = {
  low: "analyze.research.level.low",
  medium: "analyze.research.level.medium",
  high: "analyze.research.level.high",
};

export function ContentResearchBubble({
  type,
  clusters = [],
  competitors = [],
  gaps = [],
  summary,
  siteAnalysis,
  recommendations = [],
  manusTaskUrl,
  onGapAction,
}: {
  type: ResearchType;
  clusters?: KeywordCluster[];
  competitors?: Competitor[];
  gaps?: ContentGap[];
  summary?: string | null;
  siteAnalysis?: {
    strengths?: string[];
    weaknesses?: string[];
    search_visibility?: string;
    content_depth?: string;
  };
  recommendations?: Recommendation[];
  manusTaskUrl?: string | null;
  onGapAction?: (gap: ContentGap) => void;
}) {
  const isClusters = type === "keyword_clusters";

  const avgOpportunity = gaps.length
    ? Math.round(gaps.reduce((sum, gap) => sum + gap.opportunity_score, 0) / gaps.length)
    : 0;
  const highThreatCount = competitors.filter((c) => c.threat_level === "high").length;

  return (
    <AiBubble
      icon={
        isClusters ? (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M7.5 6.75a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-6.75 10.5a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zM7.146 8.558l3.458 6.384m2.792 0l3.458-6.384" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M4.5 19.5V9.75m5.25 9.75V4.5M15 19.5v-6.75m5.25 6.75V7.5" />
          </svg>
        )
      }
      title={isClusters ? t("analyze.research.clusters") : t("analyze.research.gapsResult")}
    >
      {isClusters ? (
        <>
          <RecommendationsSection recommendations={recommendations} manusTaskUrl={manusTaskUrl} />
          <div className="space-y-3">
            {clusters.map((cluster) => (
              <article key={cluster.id} className="rounded-2xl border border-line bg-surface shadow-card p-4">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{cluster.name}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{cluster.primary_keyword}</p>
                  </div>
                  <ScorePill score={cluster.opportunity_score} />
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <Metric label={cluster.volume_label === "assistant_estimate" ? t("analyze.research.volumeEstimate") : t("analyze.research.volumeObserved")} value={cluster.estimated_search_volume.toLocaleString(getLocale())} />
                  <Metric label={t("analyze.idea.score.intent")} value={intentMeta[cluster.search_intent as GapIntent] ? t(intentMeta[cluster.search_intent as GapIntent].label) : cluster.search_intent} />
                  <Metric label={t("dashboard.keywords.difficulty")} value={difficultyLabel(cluster.difficulty)} />
                  <div className="rounded-xl bg-sunken px-2.5 py-2">
                    <p className="text-sm font-medium text-muted">{t("analyze.research.trend")}</p>
                    <p className="mt-0.5 text-sm font-semibold text-ink-soft">{cluster.trend_direction === "unavailable" ? t("analyze.research.trendNeedsTwo") : cluster.trend_direction === "estimated" ? t("analyze.research.trendUnavailable") : `${cluster.trend_direction} ${cluster.trend_percentage ?? 0}%`}</p>
                  </div>
                </div>

                <TagList items={cluster.related_keywords} className="mt-3" />

                {cluster.evidence?.why_now && <p className="mt-3 border-t border-line pt-3 text-sm font-medium leading-5 text-muted">{cluster.evidence.why_now}</p>}
                {cluster.evidence?.trend_note && <p className="mt-2 text-sm font-medium leading-5 text-muted">{cluster.evidence.trend_note}</p>}
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-5">
          {/* ۱. تعداد و خلاصه — اول از همه */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <StatTile label={t("analyze.research.stats.competitors")} value={competitors.length.toLocaleString(getLocale())} />
            <StatTile label={t("analyze.research.stats.opportunities")} value={gaps.length.toLocaleString(getLocale())} />
            <StatTile label={t("analyze.research.stats.avgScore")} value={`${avgOpportunity.toLocaleString(getLocale())}/100`} />
            <StatTile label={t("analyze.research.stats.highThreat")} value={highThreatCount.toLocaleString(getLocale())} accent={highThreatCount > 0} />
          </div>

          {(summary || siteAnalysis) && (
            <section className="rounded-2xl border border-line bg-surface shadow-card p-4">
              {summary && <p className="text-sm font-medium leading-6 text-ink-soft">{summary}</p>}

              {siteAnalysis && (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {siteAnalysis.strengths?.length ? (
                    <div>
                      <p className="text-sm font-semibold text-accent">{t("analyze.research.strengths")}</p>
                      <ul className="mt-1 space-y-1">
                        {siteAnalysis.strengths.map((item, index) => (
                          <li key={`strength-${index}`} className="flex items-start gap-1.5 text-sm font-medium leading-5 text-ink">
                            <CheckIcon className="mt-0.5 h-3 w-3 flex-shrink-0 text-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {siteAnalysis.weaknesses?.length ? (
                    <div>
                      <p className="text-sm font-semibold text-brick-600">{t("analyze.research.weaknesses")}</p>
                      <ul className="mt-1 space-y-1">
                        {siteAnalysis.weaknesses.map((item, index) => (
                          <li key={`weakness-${index}`} className="flex items-start gap-1.5 text-sm font-medium leading-5 text-ink">
                            <AlertIcon className="mt-0.5 h-3 w-3 flex-shrink-0 text-brick-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              )}

              {(siteAnalysis?.search_visibility || siteAnalysis?.content_depth) && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {siteAnalysis?.search_visibility && <Metric label={t("analyze.research.visibility")} value={siteAnalysis.search_visibility} />}
                  {siteAnalysis?.content_depth && <Metric label={t("analyze.research.depth")} value={siteAnalysis.content_depth} />}
                </div>
              )}
            </section>
          )}

          {/* ۲. پیشنهادهای کلی */}
          <RecommendationsSection recommendations={recommendations} manusTaskUrl={manusTaskUrl} />

          {/* ۳. فرصت‌های محتوایی — فقط چیزی که برای تصمیم لازم است؛ بدون جزئیات/منبع اضافه */}
          <section>
            <p className="mb-2 text-sm font-semibold text-ink-soft">{t("analyze.research.opportunitiesTitle")}</p>
            <div className="space-y-3">
              {gaps.map((gap) => {
                const intent = gap.evidence.intent ? intentMeta[gap.evidence.intent] : null;
                const coverage = gap.evidence.site_coverage ? coverageMeta[gap.evidence.site_coverage] : null;

                return (
                  <article key={gap.id} className="rounded-2xl border border-line bg-surface shadow-card p-4">
                                      <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold leading-6 text-ink">{gap.title}</h3>
                        <p className="mt-1 text-sm font-medium text-accent">{gap.query}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onGapAction?.(gap)}
                        className="flex-shrink-0 rounded-full bg-action px-3 py-1.5 text-xs font-semibold text-on-action transition-colors hover:bg-action-hover"
                      >
                        {t("analyze.research.takeAction")}
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {intent && <Badge bg={intent.bg} text={intent.text}>{t(intent.label)}</Badge>}
                      {coverage && <Badge bg={coverage.bg} text={coverage.text}>{t(coverage.label)}</Badge>}
                    </div>

                    <p className="mt-3 text-sm font-medium leading-6 text-ink">{gap.description}</p>

                    <div className="mt-3 rounded-xl bg-accent-soft/60 px-3 py-2">
                      <p className="text-sm font-semibold text-accent-hover">{t("analyze.research.recommendedAction")}{gap.evidence.recommended_format ? ` · ${gap.evidence.recommended_format}` : ""}</p>
                      <p className="mt-1 text-sm font-medium leading-5 text-ink-soft">{gap.recommended_angle}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ۴. سایت‌های رقیب — پشت یک دراپ‌دان بسته (پیش‌فرض جمع‌شده) */}
          <details className="rounded-2xl border border-line bg-surface shadow-card p-4">
            <summary className="cursor-pointer text-sm font-semibold text-ink-soft">
              {t("analyze.research.competitorSites", { count: competitors.length })}
            </summary>
            <ul className="mt-3 space-y-2">
              {competitors.map((competitor, index) => {
                const hasDetails = Boolean(
                  competitor.evidence.gap || competitor.evidence.keywords?.length || competitor.evidence.evidence_urls?.length
                );
                return (
                  <li key={competitor.id} className="rounded-xl border border-line bg-surface px-3.5 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-sunken text-xs font-semibold text-ink">{(index + 1).toLocaleString(getLocale())}</span>
                        <p className="truncate text-sm font-semibold text-ink">{competitor.display_name || competitor.domain}</p>
                      </div>
                      <ThreatPill level={competitor.threat_level} />
                    </div>

                    <p className="mt-1.5 text-sm font-medium text-muted">
                      {competitor.best_position != null ? t("analyze.research.rank", { rank: competitor.best_position }) : t("analyze.research.rankUnavailable")}
                      {" · "}
                      {t("analyze.research.sharedKeywords", { count: competitor.evidence.appearances ?? competitor.evidence.keywords?.length ?? 0 })}
                    </p>

                    {competitor.evidence.summary && (
                      <p className="mt-2 text-sm font-medium leading-5 text-ink">{competitor.evidence.summary}</p>
                    )}

                    {hasDetails && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-sm font-medium text-accent">{t("analyze.research.moreDetails")}</summary>
                        <div className="mt-2.5 space-y-2.5">
                          {competitor.evidence.gap && (
                            <div className="rounded-xl bg-brick-50 px-3 py-2">
                              <p className="text-sm font-semibold text-brick-600">{t("analyze.research.missing")}</p>
                              <p className="mt-1 text-sm font-medium leading-5 text-brick-600">{competitor.evidence.gap}</p>
                            </div>
                          )}
                          {competitor.evidence.keywords?.length ? <TagList items={competitor.evidence.keywords} /> : null}
                          {competitor.evidence.evidence_urls?.length ? (
                            <div className="flex flex-wrap gap-2">
                              {competitor.evidence.evidence_urls.slice(0, 2).map((url) => (
                                <a key={url} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-accent underline">
                                  <LinkIcon className="h-3 w-3" />
                                  {hostFromUrl(url)}
                                </a>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </details>
                    )}
                  </li>
                );
              })}
            </ul>
          </details>
        </div>
      )}
    </AiBubble>
  );
}
function getPriorityWeight(priority: unknown): number {
  if (typeof priority === "number") return priority;
  if (typeof priority === "string") {
    const map: Record<string, number> = { high: 3, medium: 2, low: 1 };
    const normalized = priority.trim().toLowerCase();
    if (normalized in map) return map[normalized];
    const parsed = Number(normalized);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

function RecommendationsSection({
  recommendations,
  manusTaskUrl,
}: {
  recommendations: Recommendation[];
  manusTaskUrl?: string | null;
}) {
  if (!recommendations.length && !manusTaskUrl) return null;
  return (
    <section className="mb-4 rounded-2xl border border-line bg-surface shadow-card p-4">
      {recommendations.length > 0 && (
        <>
          <p className="mb-2 text-sm font-semibold text-ink-soft">{t("analyze.research.recommendations")}</p>
          <div className="space-y-2">
            {[...recommendations]
              .sort((a, b) => getPriorityWeight(b.priority) - getPriorityWeight(a.priority))
              .map((rec, index) => (
              <div key={`rec-${index}`} className="rounded-xl border border-line bg-surface px-3 py-2.5">
                <div className="flex items-start justify-between gap-2">
                  {rec.title && <p className="text-sm font-semibold text-ink">{rec.title}</p>}
                  {rec.priority != null && <PriorityPill priority={rec.priority} />}
                </div>
                {rec.description && (
                  <p className="mt-1 text-sm font-medium leading-5 text-ink">{rec.description}</p>
                )}
                {rec.action && (
                  <p className="mt-2 text-sm font-medium leading-5 text-accent">{t("analyze.research.action", { action: rec.action })}</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      {manusTaskUrl && (
        <a
          href={manusTaskUrl}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-1 text-sm font-medium text-accent underline ${recommendations.length > 0 ? "mt-3" : ""}`}
        >
          <LinkIcon className="h-3 w-3" />
          {t("analyze.research.fullReport")}
        </a>
      )}
    </section>
  );
}
function StatTile({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl px-3 py-2.5 ${accent ? "bg-brick-50" : "bg-sunken"}`}>
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className={`mt-0.5 text-sm font-semibold ${accent ? "text-brick-600" : "text-ink-soft"}`}>{value}</p>
    </div>
  );
}

function ScorePill({ score }: { score: number }) {
  const tone = score >= 70 ? "bg-moss-100 text-moss-700" : score >= 40 ? "bg-amber-100 text-amber-700" : "bg-sunken text-muted";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>{t("analyze.research.opportunityScore", { score })}</span>;
}

function ThreatPill({ level }: { level: "low" | "medium" | "high" }) {
  const styles = level === "high" ? "bg-brick-50 text-brick-600" : level === "medium" ? "bg-amber-50 text-amber-700" : "bg-accent-soft text-accent";
  return <span className={`flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${styles}`}>{t("analyze.research.threat", { level: t(threatLabel[level]) })}</span>;
}

function PriorityPill({ priority }: { priority: "high" | "medium" | "low" | number }) {
  const normalized: "high" | "medium" | "low" = typeof priority === "number"
    ? (priority >= 3 ? "high" : priority === 2 ? "medium" : "low")
    : priority;
  const label = t(`analyze.research.priority.${normalized}`);
  const styles = normalized === "high"
    ? "bg-brick-50 text-brick-600"
    : normalized === "medium"
      ? "bg-amber-50 text-amber-700"
      : "bg-accent-soft text-accent";
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${styles}`}>{label}</span>;
}

function Badge({ children, bg, text, border = false }: { children: React.ReactNode; bg: string; text: string; border?: boolean }) {
  return (
    <span
      className={`rounded-lg px-2 py-0.5 text-xs font-medium ${border ? "border border-line" : ""}`}
      style={{ backgroundColor: bg, color: text }}
    >
      {children}
    </span>
  );
}

// نمایش فشرده تگ‌ها: حداکثر `max` مورد، بقیه به صورت «+N» خلاصه می‌شود تا کارت‌ها
// با فهرست‌های بلند کلمات کلیدی طولانی نشوند.
function TagList({ items, max = 6, className = "" }: { items: string[]; max?: number; className?: string }) {
  if (!items.length) return null;
  const visible = items.slice(0, max);
  const remaining = items.length - visible.length;
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {visible.map((item) => (
        <span key={item} className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-medium text-ink">{item}</span>
      ))}
      {remaining > 0 && (
        <span className="rounded-lg bg-sunken px-2 py-1 text-xs font-medium text-muted">+{remaining.toLocaleString(getLocale())}</span>
      )}
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

function LinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  );
}

function hostFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function difficultyLabel(value: string): string {
  if (value === "unavailable") return t("analyze.research.difficulty.unavailable");
  if (value === "high") return t("dashboard.difficulty.High");
  if (value === "medium") return t("dashboard.difficulty.Medium");
  if (value === "low") return t("dashboard.difficulty.Low");
  if (value.startsWith("estimated:")) return t("analyze.research.difficulty.estimated", { score: value.slice("estimated:".length) });
  return value;
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-sunken px-2.5 py-2"><p className="text-sm font-medium text-muted">{label}</p><p className="mt-0.5 text-sm font-semibold text-ink-soft">{value}</p></div>;
}