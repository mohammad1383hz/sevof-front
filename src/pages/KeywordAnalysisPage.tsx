// src/pages/KeywordAnalysisPage.tsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { authService, siteService, siteKeywordService } from "../services/api";
import type { Site, SiteKeywordTrend, KeywordAnalysisStatus } from "../types";
import { t } from "../i18n";

const POLL_STATUSES = new Set<KeywordAnalysisStatus>(["pending", "processing"]);
const POLL_INTERVAL_MS = 4000;

const STEPS = [
  { key: "pending", label: "dashboard.kwAnalysis.steps.pending" },
  { key: "processing", label: "dashboard.kwAnalysis.steps.processing" },
  { key: "selecting", label: "dashboard.kwAnalysis.steps.selecting" },
  { key: "done", label: "dashboard.kwAnalysis.steps.done" },
] as const;

function stepIndexFor(status: KeywordAnalysisStatus, trendsLoaded: number, totalKeywords: number): number {
  if (status === "pending") return 0;
  if (status === "processing") {
    return trendsLoaded >= totalKeywords && totalKeywords > 0 ? 2 : 1;
  }
  if (status === "done") return 3;
  return 0;
}

function changeBadgeClass(change: string): string {
  if (change === "Breakout") return "bg-brick-100 text-brick-700 border-brick-200";
  return "bg-moss-100 text-moss-700 border-moss-200";
}

interface KeywordAnalysisPageProps {
  onLogout: () => void;
}

const KeywordAnalysisPage: React.FC<KeywordAnalysisPageProps> = ({ onLogout }) => {
  const { siteId } = useParams<{ siteId: string }>();
  const navigate = useNavigate();

  const [currentSite, setCurrentSite] = useState<Site | null>(null);
  const [trends, setTrends] = useState<SiteKeywordTrend[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loadingSite, setLoadingSite] = useState(true);
  const [starting, setStarting] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedRef = useRef(false);

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  const fetchTrends = async () => {
    if (!siteId) return;
    const res = await siteKeywordService.trends(siteId);
    if (!res.success || !res.data) {
      setError(res.message || t("dashboard.kwAnalysis.errors.status"));
      stopPolling();
      return;
    }

    setCurrentSite(res.data.site);
    setTrends(res.data.trends);

    if (!POLL_STATUSES.has(res.data.site.keyword_analysis_status)) {
      stopPolling();
    }
  };

  const startAnalysis = async () => {
    if (!siteId) return;
    setStarting(true);
    setError(null);

    const res = await siteKeywordService.analyze(siteId);
    setStarting(false);

    if (!res.success || !res.data) {
      setError(res.message || t("dashboard.kwAnalysis.errors.start"));
      return;
    }

    setCurrentSite(res.data.site);

    if (POLL_STATUSES.has(res.data.site.keyword_analysis_status)) {
      stopPolling();
      pollRef.current = setInterval(fetchTrends, POLL_INTERVAL_MS);
    }
  };

  useEffect(() => {
    if (startedRef.current || !siteId) return;
    startedRef.current = true;

    const init = async () => {
      setLoadingSite(true);
      const res = await siteService.show(siteId);
      setLoadingSite(false);

      if (!res.success || !res.data) {
        setError(res.message || t("dashboard.kwAnalysis.errors.site"));
        return;
      }

      const site = res.data.site;
      setCurrentSite(site);
      const status = site.keyword_analysis_status;

      if (status === "not_started" || status === "failed") {
        startAnalysis();
      } else if (POLL_STATUSES.has(status)) {
        fetchTrends();
        pollRef.current = setInterval(fetchTrends, POLL_INTERVAL_MS);
      } else {
        fetchTrends();
      }
    };

    init();

    return stopPolling;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteId]);

  const handleLogout = async () => {
    stopPolling();
    await authService.logout();
    onLogout();
  };

  const handleRetry = () => {
    setError(null);
    setCurrentSite((s) => (s ? { ...s, keyword_analysis_status: "not_started" } : s));
    startAnalysis();
  };

  if (loadingSite || !currentSite) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        {error ? (
          <p className="text-sm text-brick-600">{error}</p>
        ) : (
          <div className="h-8 w-8 border-2 border-line border-t-accent rounded-full animate-spin" />
        )}
      </div>
    );
  }

  const status = currentSite.keyword_analysis_status;
  const totalKeywords = (currentSite.keywords || []).length;
  const trendsLoaded = trends.filter((t) => t.status === "fetched" || t.status === "failed").length;
  const currentStepIndex = stepIndexFor(status, trendsLoaded, totalKeywords);
  const inProgress = POLL_STATUSES.has(status) || starting;

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Header */}
      <header className="bg-surface/80 border-b border-line/60 shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="h-10 w-10 rounded-2xl bg-stone-50 border border-line flex items-center justify-center text-stone-500 hover:bg-stone-100 transition-colors"
              title={t("common.actions.back")}
            >
              <svg className="w-5 h-5 rtl:-scale-x-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </button>
            <div>
              <span className="text-ink font-medium text-base block leading-tight">
                {t("dashboard.kwAnalysis.title")}
              </span>
              <span dir="ltr" className="text-muted text-xs font-medium">
                {currentSite.domain}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-muted hover:text-brick-600 transition duration-200 px-3 py-1.5 rounded-xl hover:bg-brick-50"
          >
            {t("layout.logout.action")}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-10">
        {/* خطا */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-brick-50 border border-brick-100 flex items-start gap-3">
            <div className="h-5 w-5 rounded-full bg-brick-100 flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-3 h-3 text-brick-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-sm text-brick-600">{error}</p>
          </div>
        )}

        {/* در حال انجام */}
        {inProgress && (
          <div>
            <div className="bg-surface rounded-2xl border border-line/60 p-7 shadow-float mb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="bg-signal h-14 w-14 rounded-2xl flex items-center justify-center shadow-card">
                    <svg className="w-7 h-7 text-on-signal animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -start-1">
                    <span className="flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-signal border-2 border-surface" />
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-accent font-semibold">
                    {totalKeywords > 0
                      ? t("dashboard.kwAnalysis.progress", { done: trendsLoaded, total: totalKeywords })
                      : t("dashboard.kwAnalysis.starting")}
                  </p>
                  <p className="text-sm text-muted mt-1">
                    {t("dashboard.kwAnalysis.note")}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-2xl border border-line/60 p-7 shadow-float">
              <div className="space-y-2">
                {STEPS.slice(0, 3).map((step, i) => {
                  const isDone = i < currentStepIndex;
                  const isActive = i === currentStepIndex;
                  return (
                    <div key={step.key} className="flex items-center gap-4 p-3 rounded-2xl transition duration-300 hover:bg-stone-50">
                      <div className="relative flex shrink-0 items-center justify-center">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl text-base transition duration-500 ${
                            isDone
                              ? "bg-night theme-dark text-white shadow-card"
                              : isActive
                              ? "bg-signal-soft text-accent ring-2 ring-signal/30 shadow-card "
                              : "bg-stone-100 text-muted"
                          }`}
                        >
                          {isDone ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          ) : isActive ? (
                            <div className="h-5 w-5 border-2 border-signal border-t-accent rounded-full animate-spin" />
                          ) : (
                            <span className="text-sm font-medium">{i + 1}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex-1">
                        <span className={`text-sm font-semibold block ${isDone ? "text-ink" : isActive ? "text-ink" : "text-muted"}`}>
                          {t(step.label)}
                        </span>
                        {isActive && <span className="text-xs text-accent mt-0.5 block">{t("dashboard.kwAnalysis.processing")}</span>}
                        {isDone && <span className="text-xs text-accent mt-0.5 block">{t("dashboard.kwAnalysis.completed")}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* شکست */}
        {status === "failed" && !inProgress && (
          <div className="bg-surface rounded-2xl border border-brick-200 p-8 shadow-float text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-brick-50 border border-brick-100">
              <svg className="w-10 h-10 text-brick-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-ink mb-2">{t("dashboard.kwAnalysis.failed")}</h2>
            <p className="text-sm text-stone-500 mb-8 max-w-sm mx-auto leading-7">
              {currentSite.keyword_analysis_error || t("common.errors.generic")}
            </p>
            <button
              onClick={handleRetry}
              className="bg-signal hover:bg-signal-hover rounded-2xl text-on-signal text-sm font-medium px-10 py-4 transition duration-300 shadow-card"
            >
              {t("billing.payment.tryAgain")}
            </button>
          </div>
        )}

        {/* نتیجه نهایی */}
        {status === "done" && (
          <div className="space-y-6">
            {/* کارت نتیجه نهایی */}
            <div className="bg-surface rounded-2xl border border-line p-7 shadow-float">
              <div className="flex items-start gap-4">
                <div className="bg-signal h-14 w-14 rounded-2xl flex items-center justify-center shadow-card shrink-0">
                  <svg className="w-7 h-7 text-on-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-soft border border-signal/30 px-3 py-1 text-xs font-medium text-accent-hover mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" />
                    {t("dashboard.kwAnalysis.finalBadge")}
                  </span>
                  <p className="text-2xl font-semibold text-ink leading-tight">
                    {currentSite.final_keyword || "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* عنوان پیشنهادی */}
            {currentSite.final_title && (
              <div className="bg-surface rounded-2xl border border-line/60 p-6 shadow-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-signal-soft border border-signal/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-signal-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443" />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-muted">{t("dashboard.kwAnalysis.suggestedTitle")}</p>
                </div>
                <p className="text-base font-medium text-ink leading-8">{currentSite.final_title}</p>
              </div>
            )}

            {/* جدول کلمات کلیدی بررسی‌شده */}
            <div className="bg-surface rounded-2xl border border-line/60 p-7 shadow-float">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-11 w-11 rounded-xl bg-signal-soft border border-signal/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h12A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-stone-600">
                  {t("dashboard.kwAnalysis.checked", { count: trends.length })}
                </p>
              </div>

              <div className="space-y-4">
                {trends.map((trend) => (
                  <div
                    key={trend.id}
                    className={`rounded-2xl border p-5 ${
                      trend.keyword === currentSite.final_keyword
                        ? "border-signal/30 bg-signal-soft"
                        : "border-line"
                    }`}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-ink">{trend.keyword}</span>
                        {trend.keyword === currentSite.final_keyword && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-signal text-on-signal px-2.5 py-0.5 text-xs font-medium">
                            {t("dashboard.kwAnalysis.finalSelection")}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                          trend.status === "fetched"
                            ? "bg-moss-50 text-moss-700 border-moss-200"
                            : "bg-brick-50 text-brick-600 border-brick-100"
                        }`}
                      >
                        {trend.status === "fetched" ? t("dashboard.kwAnalysis.fetched") : t("dashboard.kwAnalysis.fetchError")}
                      </span>
                    </div>

                    {trend.status === "failed" && (
                      <p className="text-sm text-brick-600">{trend.error_message}</p>
                    )}

                    {trend.status === "fetched" && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-sm font-medium text-muted mb-2">{t("dashboard.kwAnalysis.topQueries")}</p>
                          {trend.top_queries && trend.top_queries.length > 0 ? (
                            <ul className="space-y-1.5">
                              {trend.top_queries.slice(0, 5).map((q, i) => (
                                <li key={i} className="flex items-center justify-between text-sm text-stone-600 bg-stone-50 rounded-lg px-3 py-1.5">
                                  <span>{q.query}</span>
                                  {q.value != null && <span className="text-muted font-mono">{q.value}</span>}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-muted">{t("dashboard.kwAnalysis.noData")}</p>
                          )}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-muted mb-2">{t("dashboard.kwAnalysis.risingQueries")}</p>
                          {trend.rising_queries && trend.rising_queries.length > 0 ? (
                            <ul className="space-y-1.5">
                              {trend.rising_queries.slice(0, 5).map((q, i) => (
                                <li key={i} className="flex items-center justify-between text-sm text-stone-600 bg-stone-50 rounded-lg px-3 py-1.5">
                                  <span>{q.query}</span>
                                  <span className={`font-medium px-2 py-0.5 rounded-md border text-xs ${changeBadgeClass(q.change)}`}>
                                    {q.change === "Breakout" ? t("dashboard.kwAnalysis.breakout") : q.change}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-muted">{t("dashboard.kwAnalysis.noData")}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate("/")}
              className="w-full rounded-2xl border-2 border-line text-stone-600 text-sm font-medium py-4 hover:bg-stone-50 hover:border-stone-300 transition duration-300"
            >
              {t("dashboard.kwAnalysis.backToAnalysis")}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default KeywordAnalysisPage;