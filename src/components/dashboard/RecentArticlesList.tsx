import { ChevronRight } from "lucide-react";
import type { DashboardRecentArticle } from "../../types";
import { getArticleStatusBadge } from "../../utils/dashboardFormat";
import { t, formatDate } from "../../i18n";

interface RecentArticlesListProps {
  articles: DashboardRecentArticle[];
  onArticleClick: (articleId: string) => void;
}

const RecentArticlesList: React.FC<RecentArticlesListProps> = ({ articles, onArticleClick }) => {
  return (
    <div className="bg-surface border border-line rounded-2xl shadow-card p-3.5 sm:p-5 lg:p-6 overflow-hidden">
      <h2 className="font-medium text-sm sm:text-base text-ink mb-3 sm:mb-4">{t("dashboard.recent.title")}</h2>
      {articles.length === 0 ? (
        <div className="text-center py-8 sm:py-10 text-muted text-sm border border-dashed border-line rounded-xl">
          {t("dashboard.recent.empty")}
        </div>
      ) : (
        <ul className="-mx-2 divide-y divide-line">
          {articles.map((article) => {
            const badge = getArticleStatusBadge(article.status);
            return (
              <li key={article.id}>
                <button
                  type="button"
                  onClick={() => onArticleClick(article.id)}
                  className="group flex w-full min-w-0 items-center gap-3 rounded-lg px-2 py-3 text-start transition-colors hover:bg-sunken/70"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{article.title}</span>
                    <span className="mt-0.5 block truncate text-sm text-muted">
                      {formatDate(article.created_at)}
                      {article.completed_at && ` · ${t("dashboard.recent.publishedOn", { date: formatDate(article.completed_at) })}`}
                      {article.word_count !== null && ` · ${t("article.words", { count: article.word_count })}`}
                    </span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badge.cls}`}>{badge.text}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted group-hover:text-ink rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default RecentArticlesList;