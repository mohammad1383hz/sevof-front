import type { DashboardStatistics } from "../../types";
import { t, formatNumber } from "../../i18n";

interface StatisticsGridProps {
  statistics: DashboardStatistics;
}

/** Totals under the article list. "Published" is left out: the Autopilot card above already counts it. */
const StatisticsGrid: React.FC<StatisticsGridProps> = ({ statistics }) => {
  const items = [
    { label: t("dashboard.stats.totalArticles"), value: statistics.total_articles },
    { label: t("dashboard.stats.totalWords"), value: statistics.total_words },
    { label: t("dashboard.stats.generating"), value: statistics.generating, cls: "text-amber-700" },
    { label: t("dashboard.stats.failed"), value: statistics.failed, cls: "text-brick-600" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-line bg-surface p-4 shadow-card sm:grid-cols-4 sm:px-6">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse">
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd className={`text-lg font-semibold tabular-nums ${item.value && item.cls ? item.cls : "text-ink"}`}>{formatNumber(item.value)}</dd>
        </div>
      ))}
    </dl>
  );
};

export default StatisticsGrid;
