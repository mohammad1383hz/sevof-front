import React, { useState } from "react";
import type { DashboardAgent, DashboardStatistics } from "../../types";

import ToggleSwitch from "./ToggleSwitch";
import AgentSettingsPanel from "./AgentSettingsPanel";
import { Search, Lightbulb, FileText, Send, Lock, Sparkles , ChevronDown } from "lucide-react";
import { t, tMaybe, formatNumber } from "../../i18n";

export type PerformanceStatKey = "keywords" | "opportunities" | "articles_written" | "articles_published";

interface AgentStatusCardProps {
  agent: DashboardAgent;
  statistics: DashboardStatistics;

  /** null = وضعیت اشتراک هنوز در حال دریافت، true = کاربر Pro (فعال و غیررایگان)، false = بدون اشتراک Pro */
  hasProSubscription: boolean | null;
  onToggleAutoPilot: (enabled: boolean) => void;
  onUpdateSettings: (payload: {
    default_publish_status: "draft" | "publish";
    daily_article_limit: number;
    daily_idea_count: number;
    daily_start_hour: number;
  }) => Promise<void> | void;
  onStatClick?: (statKey: PerformanceStatKey) => void;
  /** کلیک روی دکمه‌ی ارتقا به Pro برای کاربرهایی که اشتراک فعال ندارند */
  onUpgradeClick?: () => void;
  /** true وقتی درخواست فعال/غیرفعال‌سازی Auto Pilot در حال ارسال است */
  isTogglingAutoPilot?: boolean;
}

const statusMap: Record<string, { text: string; dot: string }> = {
  idle: { text: "dashboard.agent.status.idle", dot: "bg-muted" },
  working: { text: "dashboard.agent.status.working", dot: "bg-signal" },
  generating_ideas: { text: "dashboard.agent.status.generatingIdeas", dot: "bg-signal" },
  generating_article: { text: "dashboard.agent.status.writing", dot: "bg-signal" },
  waiting_for_scored_ideas: { text: "dashboard.agent.status.waitingIdeas", dot: "bg-amber-500" },
  articles_daily_limit_reached: { text: "dashboard.agent.status.dailyLimit", dot: "bg-amber-500" },
  error_no_entity_analysis: { text: "dashboard.agent.status.needsAnalysis", dot: "bg-brick-600" },
};

const getFeatures = () => [
  t("dashboard.agent.features.research"),
  t("dashboard.agent.features.daily"),
  t("dashboard.agent.features.autoPublish"),
  t("dashboard.agent.features.scheduling"),
  t("dashboard.agent.features.wordpress"),
];

/**
 * چهار مرحله‌ی خط تولید محتوا — دقیقاً هم‌راستا با چهار آمار عملکرد پایین کارت
 * (keywords → opportunities → articles_written → articles_published)
 * تا کاربر بفهمد هر عدد از کجا آمده و اتوپایلوت دقیقاً چه کاری برایش انجام می‌دهد.
 */
const pipelineSteps: { key: PerformanceStatKey; icon: typeof Search; title: string; desc: string }[] = [
  { key: "keywords", icon: Search, title: "dashboard.agent.pipeline.keywordsTitle", desc: "dashboard.agent.pipeline.keywordsDesc" },
  { key: "opportunities", icon: Lightbulb, title: "dashboard.agent.pipeline.ideasTitle", desc: "dashboard.agent.pipeline.ideasDesc" },
  { key: "articles_written", icon: FileText, title: "dashboard.agent.pipeline.writeTitle", desc: "dashboard.agent.pipeline.writeDesc" },
  { key: "articles_published", icon: Send, title: "dashboard.agent.pipeline.publishTitle", desc: "dashboard.agent.pipeline.publishDesc" },
];

const getPerformanceStats = (statistics: DashboardStatistics): { key: PerformanceStatKey; label: string; value: number; icon: typeof Search }[] => [
  { key: "keywords", label: t("dashboard.agent.stats.keywords"), value: statistics.keywords_found ?? 0, icon: Search },
  { key: "opportunities", label: t("dashboard.agent.stats.opportunities"), value: statistics.opportunities_discovered ?? 0, icon: Lightbulb },
  { key: "articles_written", label: t("dashboard.agent.stats.written"), value: statistics.articles_written ?? 0, icon: FileText },
  { key: "articles_published", label: t("dashboard.agent.stats.published"), value: statistics.articles_published ?? 0, icon: Send },
];

/** خط تولید محتوا: نسخه‌ی دسکتاپ افقی با خط رابط متحرک، نسخه‌ی موبایل عمودی */
const ContentPipeline: React.FC<{ onStepClick?: (key: PerformanceStatKey) => void }> = ({ onStepClick }) => {
  return (
    <div className="relative">
      <style>{`
        @keyframes pipeline-flow {
          to { stroke-dashoffset: -24; }
        }
        .pipeline-line {
          stroke-dasharray: 5 7;
          animation: pipeline-flow 1.1s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pipeline-line { animation: none; }
        }
      `}</style>

      {/* نسخه‌ی دسکتاپ — جهت جریان همان جهت صفحه است (مرحله‌ی اول در «شروع»؛ در RTL سمت راست) */}
      <div className="hidden sm:block relative">
        <svg
          className="absolute top-5 start-0 w-full h-6 pointer-events-none rtl:-scale-x-100"
          viewBox="0 0 100 4"
          preserveAspectRatio="none"
        >
          <line x1="12.5" y1="2" x2="87.5" y2="2" stroke="var(--color-line)" strokeWidth="1.5" />
          <line className="pipeline-line" x1="12.5" y1="2" x2="87.5" y2="2" stroke="var(--color-signal)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="relative grid grid-cols-4 gap-3">
          {pipelineSteps.map(({ key, icon: Icon, title, desc }) => (
            <button
              type="button"
              key={key}
              onClick={() => onStepClick?.(key)}
              className="group flex flex-col items-center text-center gap-2.5 rounded-xl px-2 py-2"
            >
              <span className="h-12 w-12 rounded-full bg-surface border border-line-strong flex items-center justify-center text-accent shadow-sm group-hover:bg-signal group-hover:text-on-signal transition-colors">
                <Icon size={19} strokeWidth={1.5} />
              </span>
              <span className="text-sm font-semibold text-ink transition-colors group-hover:text-accent">{t(title)}</span>
              <span className="text-xs text-muted leading-6 max-w-[11rem]">{t(desc)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* نسخه‌ی موبایل — از بالا به پایین، مرحله به مرحله */}
      <div className="sm:hidden space-y-1">
        {pipelineSteps.map(({ key, icon: Icon, title, desc }, i) => (
          <div key={key} className="relative flex gap-3">
            <div className="flex flex-col items-center">
              <span className="h-10 w-10 shrink-0 rounded-full bg-surface border border-line-strong flex items-center justify-center text-accent shadow-sm">
                <Icon size={16} strokeWidth={1.5} />
              </span>
              {i < pipelineSteps.length - 1 && <span className="w-0.5 flex-1 my-1 bg-line" />}
            </div>
            <button
              type="button"
              onClick={() => onStepClick?.(key)}
              className="pb-4 text-start"
            >
              <div className="text-sm font-semibold text-ink pt-2">{t(title)}</div>
              <div className="text-sm text-muted leading-6 mt-0.5">{t(desc)}</div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const AgentStatusCard: React.FC<AgentStatusCardProps> = ({
  agent,
  statistics,
  hasProSubscription,

  onToggleAutoPilot,
  onUpdateSettings,
  onStatClick,
  onUpgradeClick,
  isTogglingAutoPilot = false,
}) => {
  const [showSettings, setShowSettings] = useState(false);
  // Auto Pilot is on only when agent.enabled is true (same as AgentSetting::isActive() on the backend).
  const isEnabled = agent.enabled === true;

  const status = statusMap[agent.status ?? "idle"] ?? { text: agent.status ?? t("dashboard.agent.status.unknown"), dot: "bg-muted" };
  const performanceStats = getPerformanceStats(statistics);

  if (!isEnabled) {
    /* ── وضعیت اشتراک هنوز لود نشده: یک اسکلتون ساده به‌جای کارت اصلی ── */
    if (hasProSubscription === null) {
      return (
        <div className="rounded-2xl p-6 bg-sunken border border-line animate-pulse">
          <div className="h-5 w-48 bg-line rounded mb-3" />
          <div className="h-3 w-full max-w-sm bg-line/70 rounded mb-2" />
          <div className="h-3 w-2/3 max-w-xs bg-line/70 rounded" />
        </div>
      );
    }

    /* ── کاربر اشتراک Pro فعال ندارد: به‌جای دکمه‌ی فعال‌سازی، پیشنهاد خرید اشتراک ── */
    if (!hasProSubscription) {
      return (
        <div className="relative overflow-hidden isolate bg-night theme-dark rounded-2xl p-6 sm:p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-float">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-90" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 bg-white/[0.08] border border-white/15 text-teal-200 text-xs font-semibold px-3 py-1 rounded-full">
                <Lock size={12} strokeWidth={1.5} />
                {t("dashboard.agent.locked.badge")}
              </span>
            </div>
            <h2 className="font-semibold text-xl sm:text-2xl mt-2 mb-1">{t("dashboard.agent.locked.title")}</h2>
           <p className="text-sm font-medium text-white/75 max-w-md">
  {t("dashboard.agent.locked.body")}
</p>
            <ul className="text-sm text-white/80 space-y-1.5 mt-4">
              {getFeatures().map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={onUpgradeClick}
            className="press relative shrink-0 inline-flex items-center gap-1.5 bg-signal text-on-signal font-medium text-sm px-4 h-10 rounded-lg hover:bg-signal-hover"
          >
            <Sparkles size={16} strokeWidth={1.5} />
            {t("dashboard.agent.locked.cta")}
          </button>
        </div>
      );
    }

    /* ── کاربر Pro فعال دارد: امکان فعال‌سازی مستقیم ── */
    return (
      <div className="relative overflow-hidden isolate bg-night theme-dark rounded-2xl p-6 sm:p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-float">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-90" />
        <div>
          <h2 className="font-semibold text-xl sm:text-2xl mb-1">{t("dashboard.agent.enableTitle")}</h2>
          <ul className="text-sm text-white/80 space-y-1.5 mt-3">
            {getFeatures().map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={() => onToggleAutoPilot(true)}
          disabled={isTogglingAutoPilot}
          className="press bg-signal text-on-signal font-medium text-sm px-4 h-10 rounded-lg hover:bg-signal-hover shrink-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-none flex items-center justify-center gap-2"
        >
          {isTogglingAutoPilot && (
            <span className="h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
          )}
          {isTogglingAutoPilot ? t("dashboard.agent.enabling") : t("dashboard.agent.enable")}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-line rounded-2xl p-5 sm:p-6 shadow-card">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.dot}`} />
          </span>
          <h2 className="font-semibold text-lg text-ink">{t("dashboard.agent.onTitle")}</h2>
          <span className="text-xs text-muted">— {tMaybe(status.text, status.text)}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSettings((v) => !v)}
            className={`text-sm font-medium border rounded-lg px-3 py-1.5 transition-colors ${
 showSettings
 ? "text-accent border-accent/40 bg-accent-soft"
 : "text-ink border-line hover:text-accent"
 }`}
          >
            {t("dashboard.agent.settings")}
          </button>
          {isTogglingAutoPilot ? (
            <span className="h-4 w-4 border-2 border-line border-t-accent rounded-full animate-spin" />
          ) : (
            <ToggleSwitch checked={isEnabled} onChange={onToggleAutoPilot} label={t("dashboard.agent.enableTitle")} />
          )}
        </div>
      </div>

      {showSettings && (
        <div className="mt-4">
          <AgentSettingsPanel agent={agent} onSave={onUpdateSettings} />
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {performanceStats.map(({ key, label, value, icon: Icon }) => {
          return (
          <button
            type="button"
            key={key}
            onClick={() => onStatClick?.(key)}
            className={`group rounded-2xl border p-4 flex flex-col items-start gap-3 text-start transition cursor-pointer border-line bg-surface hover:border-accent/40 hover:shadow-float`}
          >
            <div className="flex items-center justify-between w-full">
              <div className={`h-9 w-9 rounded-xl flex items-center justify-center bg-signal-soft text-signal-text`}>
                <Icon size={17} strokeWidth={1.5} />
              </div>
              <svg
                className={`w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 -translate-x-1 rtl:translate-x-1 rtl:-scale-x-100 group-hover:translate-x-0 transition`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </div>
            <div>
              {key === "keywords" && statistics.keywords_researching ? (
                <>
                  <div className={`flex items-center gap-2 text-sm font-semibold leading-none text-accent`}>
                    <span className="h-3.5 w-3.5 border-2 border-current/30 border-t-current rounded-full animate-spin motion-reduce:animate-none" />
                    {value > 0 ? formatNumber(value) : t("dashboard.agent.discovering")}
                  </div>
                  <div className={`text-sm font-medium mt-2 text-muted`}>
                    {value > 0 ? t("dashboard.agent.updatingKeywords") : t("dashboard.agent.researchingKeywords")}
                  </div>
                </>
              ) : (
                <>
                  <div className={`text-2xl font-semibold leading-none text-ink`}>
                    {formatNumber(value)}
                  </div>
                  <div className={`text-sm font-medium mt-2 text-muted`}>{label}</div>
                </>
              )}
            </div>
          </button>
          );
        })}
      </div>

      <details className="group/how mt-5 border-t border-line pt-3">
        <summary className="flex min-h-8 w-fit cursor-pointer list-none items-center gap-1.5 rounded-md text-sm font-medium text-accent hover:underline [&::-webkit-details-marker]:hidden">
          {t("dashboard.agent.pipeline.badge")}
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-open/how:rotate-180" />
        </summary>
        <p className="mb-4 mt-2 text-sm leading-6 text-muted">
          {t("dashboard.agent.pipeline.intro")}
        </p>
        <ContentPipeline onStepClick={onStatClick} />
      </details>
    </div>
  );
};

export default AgentStatusCard;