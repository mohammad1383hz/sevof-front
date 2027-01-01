import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Link2 } from "lucide-react";
import Layout from "../components/Layout";
import type { SidebarView } from "../components/Sidebar";
import { dashboardService, agentService, shopifyService, subscriptionService, wordpressService } from "../services/api";
import type { DashboardData } from "../types";
import AgentStatusCard from "../components/dashboard/AgentStatusCard";
import CreditMeter from "../components/CreditMeter";
import type { PerformanceStatKey } from "../components/dashboard/AgentStatusCard";
import StatisticsGrid from "../components/dashboard/StatisticsGrid";
import UnusedOpportunitiesPanel from "../components/dashboard/UnusedOpportunitiesPanel";
import RecentArticlesList from "../components/dashboard/RecentArticlesList";
import SiteConnectionPanel from "../components/dashboard/SiteConnectionPanel";
import { t } from "../i18n";
import SearchConsoleResultsPanel from "../components/dashboard/SearchConsoleResultsPanel";
import RefreshAutomationCard from "../components/dashboard/RefreshAutomationCard";

type Tab = "overview" | "topics" | "google" | "connection";

const TABS: { key: Tab; label: string }[] = [
  { key: "overview", label: "dashboard.page.tabOverview" },
  { key: "topics", label: "dashboard.page.tabTopics" },
  { key: "google", label: "dashboard.page.tabGoogle" },
  { key: "connection", label: "dashboard.page.tabConnection" },
];

/** ?tab= wins; coming back from Google or Shopify opens the part that shows the outcome. */
const tabFrom = (params: URLSearchParams): Tab => {
  const asked = TABS.find((item) => item.key === params.get("tab"));
  if (asked) return asked.key;
  if (params.has("shopify")) return "connection";
  return params.has("gsc") ? "google" : "overview";
};

/** Whether the site can be published to: null while unknown (loading, or the check itself failed). */
const useSiteConnected = (siteId: string | undefined, tab: Tab): boolean | null => {
  const [connected, setConnected] = useState<boolean | null>(null);
  useEffect(() => {
    // The connection tab shows its own state; read again when the user leaves it.
    if (!siteId || tab === "connection") return;
    let alive = true;
    Promise.all([wordpressService.show(siteId), shopifyService.show(siteId)])
      .then(([wp, shop]) => {
        if (!alive) return;
        if (wp.data?.data?.status === "connected" || shop.data?.data) setConnected(true);
        else setConnected(wp.success && shop.success ? false : null);
      })
      .catch(() => alive && setConnected(null));
    return () => {
      alive = false;
    };
  }, [siteId, tab]);
  return connected;
};

const ArticlesDashboardPage: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const navigate = useNavigate();

  const [params, setParams] = useSearchParams();
  const tab = tabFrom(params);
  const connected = useSiteConnected(siteId, tab);
  // The connection card drops ?shopify= once it has shown its message; keep the tab in the address first.
  useEffect(() => {
    if (params.has("tab") || tab === "overview") return;
    const next = new URLSearchParams(params);
    next.set("tab", tab);
    setParams(next, { replace: true });
  }, [params, tab, setParams]);
  // On a phone the picked tab may sit outside the visible part of the row.
  useEffect(() => {
    document.getElementById(`autopilot-tab-${tab}`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [tab]);
  const openTab = (next: Tab) => setParams(next === "overview" ? {} : { tab: next }, { replace: true });
  const onTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const rtl = document.documentElement.dir === "rtl";
    const step = e.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : e.key === (rtl ? "ArrowRight" : "ArrowLeft") ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = TABS[(TABS.findIndex((item) => item.key === tab) + step + TABS.length) % TABS.length].key;
    openTab(next);
    document.getElementById(`autopilot-tab-${next}`)?.focus();
  };

  const [activeView, setActiveView] = useState<SidebarView>("articles");
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /* ── وضعیت اشتراک کاربر: null = هنوز لود نشده، true = Pro فعال، false = رایگان/بدون اشتراک ── */
  const [hasProSubscription, setHasProSubscription] = useState<boolean | null>(null);

  /* ── فعال/غیرفعال‌سازی Auto Pilot در حال انجام ── */
  const [togglingAutoPilot, setTogglingAutoPilot] = useState(false);

  const fetchDashboard = useCallback(async () => {
    if (!siteId) return;
    try {
      const res = await dashboardService.get(siteId);
      if (res.success && res.data?.data) {
        setDashboard(res.data.data);
        setError(null);
      } else {
        setError(res.message || t("dashboard.errors.load"));
      }
    } catch {
      setError(t("dashboard.errors.network"));
    }
  }, [siteId]);

  /* ── دریافت وضعیت اشتراک: آیا کاربر پلن Pro (غیررایگان و فعال) دارد؟ ── */
  const fetchSubscriptionStatus = useCallback(async () => {
    try {
      const res = await subscriptionService.me();
      if (res.success && res.data?.subscription) {
        const sub = res.data.subscription;
        setHasProSubscription(sub.has_active_subscription && !sub.is_free);
      } else {
        setHasProSubscription(false);
      }
    } catch {
      // در صورت خطا، محتاطانه فرض می‌کنیم کاربر Pro نیست تا فعال‌سازی اشتباهی رخ ندهد
      setHasProSubscription(false);
    }
  }, []);

  useEffect(() => {
    if (!siteId) {
      // به‌جای ارور، فقط لودینگ رو خاموش می‌کنیم تا خودِ همین صفحه
      // با حالت "بدون دامنه" رندر بشه — نه صفحه‌ی خطا، نه ریدایرکت.
      setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all([fetchDashboard(), fetchSubscriptionStatus()]).finally(() => setLoading(false));
  }, [siteId, fetchDashboard, fetchSubscriptionStatus]);

  /* ── تا وقتی تحقیق کلمات کلیدی در حال اجراست، داشبورد هر ۱۵ ثانیه تازه شود تا عدد واقعی بیاید ── */
  const keywordsResearching = !!dashboard?.statistics?.keywords_researching;
  useEffect(() => {
    if (!keywordsResearching) return;
    const id = window.setInterval(fetchDashboard, 15000);
    return () => window.clearInterval(id);
  }, [keywordsResearching, fetchDashboard]);

  const handleArticleClick = (articleId: string) => {
    if (siteId) navigate(`/sites/${siteId}/articles/${articleId}`);
  };

  /*
   * روشن/خاموش کردن Auto Pilot — فقط agent_enabled.
   * ideas_enabled / articles_enabled دیگر در تصمیم فعال بودن نقشی ندارند (AgentSetting::isActive).
   */
  const handleToggleAutoPilot = async (enabled: boolean) => {
    if (!siteId || togglingAutoPilot) return;
    // فقط برای روشن کردن، اشتراک Pro لازم است؛ اگر وضعیت اشتراک هنوز معلوم نیست (null) بک‌اند تصمیم می‌گیرد
    if (enabled && hasProSubscription === false) {
      navigate("/subscription");
      return;
    }
    setTogglingAutoPilot(true);
    try {
      const res = await agentService.update(siteId, { agent_enabled: enabled });
      if (!res.success) {
        if (res.status === 402) {
          navigate("/subscription", { state: { reason: res.message } });
          return;
        }
        setError(res.message || t("dashboard.errors.autopilot"));
        return;
      }
      setError(null);
      await fetchDashboard();
    } catch {
      setError(t("dashboard.errors.autopilot"));
    } finally {
      setTogglingAutoPilot(false);
    }
  };

  const handleUpdateSettings = async (payload: {
    default_publish_status: "draft" | "publish";
    daily_article_limit: number;
    daily_idea_count: number;
    daily_start_hour: number;
  }) => {
    if (!siteId) return;
    await agentService.update(siteId, payload);
    fetchDashboard();
  };

  const handleStatClick = (statKey: PerformanceStatKey) => {
    if (!siteId) return;
    const routes: Record<PerformanceStatKey, string> = {
      keywords: `/sites/${siteId}/keywords-stats`,
      opportunities: `/sites/${siteId}/opportunities`,
      articles_written: `/sites/${siteId}/articles-written`,
      articles_published: `/sites/${siteId}/articles-published`,
    };
    navigate(routes[statKey]);
  };

  const handleUpgradeClick = () => navigate("/subscription");

  return (
    <Layout activeView={activeView} onChangeView={setActiveView} siteId={siteId}>
      <div className="p-3 sm:p-5 lg:p-7 max-w-6xl mx-auto space-y-4 sm:space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="page-title">{t("layout.nav.automation")}</h1>
            <p className="text-sm font-medium text-muted mt-1">{t("dashboard.page.subtitle")}</p>
          </div>
        </div>

        {siteId && (
          <div
            role="tablist"
            aria-label={t("dashboard.page.tabs")}
            onKeyDown={onTabKey}
            className="relative flex gap-5 overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none]"
          >
            {TABS.map(({ key, label }) => (
              <button
                key={key}
                id={`autopilot-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={tab === key}
                aria-controls="autopilot-panel"
                tabIndex={tab === key ? 0 : -1}
                onClick={() => openTab(key)}
                className={`-mb-px flex h-11 shrink-0 items-center gap-2 border-b-2 text-sm font-medium transition-colors ${
                  tab === key ? "border-signal text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {t(label)}
                {key === "connection" && connected !== null && tab !== "connection" && (
                  <span className={`h-2 w-2 rounded-full ${connected ? "bg-moss-600" : "bg-amber-500"}`}>
                    <span className="sr-only">{connected ? t("dashboard.page.connected") : t("dashboard.page.needsConnecting")}</span>
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {loading && tab === "overview" && (
          <div className="flex justify-center items-center py-10 sm:py-12">
            <div className="h-8 w-8 border-2 border-line border-t-accent rounded-full animate-spin motion-reduce:animate-none" />
          </div>
        )}

        {!siteId && !loading && (
          <div className="rounded-2xl border border-line bg-surface px-6 py-14 text-center shadow-card">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-action text-on-action shadow-sm">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                />
              </svg>
            </div>
            <h2 className="mt-4 text-base font-semibold text-ink">{t("dashboard.page.noSiteTitle")}</h2>
            <p className="mt-2 text-sm text-muted max-w-sm mx-auto">
              {t("dashboard.page.noSiteBody")}
            </p>
            <button
              type="button"
              onClick={() => navigate("/dashboard?new=1", { replace: true })}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-on-signal shadow-sm transition hover:bg-signal-hover"
            >
              {t("layout.sites.add")}
            </button>
          </div>
        )}

        {error && !loading && (
          <div className="bg-brick-50 border border-brick-200 text-brick-600 p-4 rounded-xl text-sm">{error}</div>
        )}

        {siteId && (
          <div id="autopilot-panel" role="tabpanel" aria-labelledby={`autopilot-tab-${tab}`} className="space-y-4 sm:space-y-5">
            {tab === "connection" && <SiteConnectionPanel siteId={siteId} />}
            {tab === "google" && <SearchConsoleResultsPanel siteId={siteId} />}
            {tab === "topics" && <UnusedOpportunitiesPanel siteId={siteId} />}

            {tab === "overview" && connected === false && (
              <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-amber-800">{t("dashboard.page.notConnectedTitle")}</p>
                  <p className="mt-0.5 text-sm text-amber-800">{t("dashboard.page.notConnectedBody")}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openTab("connection")}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-action px-4 text-sm font-medium text-on-action hover:bg-action-hover"
                >
                  <Link2 size={16} strokeWidth={1.5} aria-hidden="true" />
                  {t("dashboard.page.connect")}
                </button>
              </div>
            )}

            {tab === "overview" && dashboard && !loading && (
              <>
                <AgentStatusCard
                  agent={dashboard.agent}
                  statistics={dashboard.statistics}
                  hasProSubscription={hasProSubscription}
                  onToggleAutoPilot={handleToggleAutoPilot}
                  onUpdateSettings={handleUpdateSettings}
                  onStatClick={handleStatClick}
                  onUpgradeClick={handleUpgradeClick}
                  isTogglingAutoPilot={togglingAutoPilot}
                />

                <RefreshAutomationCard siteId={siteId} hasProSubscription={hasProSubscription} />

                <RecentArticlesList articles={dashboard.recent_articles} onArticleClick={handleArticleClick} />

                <StatisticsGrid statistics={dashboard.statistics} />

                <CreditMeter />
              </>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ArticlesDashboardPage;