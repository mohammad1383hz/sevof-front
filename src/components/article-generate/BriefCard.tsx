// src/components/article-generate/BriefCard.tsx
import type { Article } from "../../types";
import { INTENT_LABELS } from "./constants";
import { Spinner } from "./UiBits";
import { t } from "../../i18n";

export const BriefCard: React.FC<{ article: Article }> = ({ article }) => {
  const brief = article.brief;
  const loading = article.status === "creating_brief" || (article.status === "pending" && !brief);

  return (
    <div className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-ink">{t("article.brief.title")}</h3>
        {loading && <Spinner />}
      </div>

      {!brief ? (
        <p className="text-sm text-ink-soft">
          {loading ? t("article.brief.analyzing") : t("article.brief.notYet")}
        </p>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: t("article.brief.audience"), value: brief.audience },
              { label: t("analyze.idea.score.intent"), value: INTENT_LABELS[brief.search_intent] ?? brief.search_intent },
              { label: t("article.brief.tone"), value: brief.tone },
              { label: t("article.brief.length"), value: t("article.words", { count: brief.target_word_count }) },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-canvas p-3">
                <div className="text-sm font-medium text-ink-soft mb-1">{item.label}</div>
                <div className="text-sm font-medium text-ink-soft leading-5">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-canvas p-3">
            <div className="text-sm font-medium text-ink-soft mb-1">{t("article.brief.goal")}</div>
            <p className="text-sm text-ink leading-6">{brief.goal}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-accent/20 bg-accent-soft/50 p-3">
              <div className="text-sm font-semibold text-accent mb-2">{t("article.brief.mustCover")}</div>
              <ul className="space-y-1">
                {brief.important_topics.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink leading-5">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-signal shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-sunken p-3">
              <div className="text-sm font-semibold text-ink-soft mb-2">{t("article.brief.gaps")}</div>
              <ul className="space-y-1">
                {brief.competitor_gaps.map((g, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink leading-5">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-signal shrink-0" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {brief.internal_link_plan?.url && (
            <div className="flex items-center gap-2 rounded-xl border border-line p-3 text-sm">
              <span className="font-medium text-ink shrink-0">{t("analyze.idea.linksLabel")}</span>
              <span className="text-ink truncate">
                {t("article.brief.linkPlan", { anchor: brief.internal_link_plan.anchor_suggestion, section: brief.internal_link_plan.best_section })}
              </span>
              <span className="text-muted font-mono text-xs truncate ms-auto" dir="ltr">
                {brief.internal_link_plan.url}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};