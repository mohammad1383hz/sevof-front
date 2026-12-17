// src/components/article-generate/InboundLinksCard.tsx
// After publishing: older posts on the site that Sevof linked to this article from (backend InboundLinkService).
// Google finds an unlinked article late; this card shows that the linking happened, and where.
import type { Article } from "../../types";
import { t } from "../../i18n";

/** Links are added about ten minutes after publishing; the "on its way" state shows for up to 40 minutes */
const PENDING_MINUTES = 40;

export const InboundLinksCard: React.FC<{ article: Article }> = ({ article }) => {
  if (article.publish_status !== "published") return null;

  const links = (article.inbound_links ?? []).filter((l) => l.status === "applied");
  const minutesSincePublish = article.published_at ? (Date.now() - new Date(article.published_at).getTime()) / 60000 : Infinity;
  const pending = links.length === 0 && minutesSincePublish < PENDING_MINUTES;

  if (links.length === 0 && !pending) return null;

  return (
    <div className="rounded-2xl border border-[#5B47FB]/20 bg-white p-5">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFEDFF] text-lg">🔗</span>
        <div className="min-w-0">
          <h3 className="text-sm font-black text-[#0D0F23]">
            {pending ? t("article.inbound.pendingTitle") : t("article.inbound.doneTitle", { count: links.length })}
          </h3>
          <p className="text-[11px] text-[#0D0F23]/60 mt-1 leading-5">
            {pending
              ? t("article.inbound.pendingBody")
              : t("article.inbound.doneBody")}
          </p>
        </div>
      </div>

      {pending ? (
        <div className="mt-4 space-y-2">
          {[70, 55, 62].map((w, i) => (
            <div key={i} className="h-3 rounded-full bg-[#F3F2FB] animate-pulse" style={{ width: `${w}%` }} />
          ))}
        </div>
      ) : (
        <ul className="mt-4 space-y-2">
          {links.map((l, i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl border border-[#E4E5F0] bg-[#FAFAFE] px-3 py-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#5B47FB]" />
              <div className="min-w-0 flex-1">
                {l.post_url ? (
                  <a href={l.post_url} target="_blank" rel="noreferrer" className="block truncate text-xs font-bold text-[#0D0F23] hover:text-[#5B47FB]">
                    {l.post_title ?? l.post_url}
                  </a>
                ) : (
                  <span className="block truncate text-xs font-bold text-[#0D0F23]">{l.post_title}</span>
                )}
                {l.anchor && (
                  <span className="text-[10px] text-[#0D0F23]/55">
                    {t("article.inbound.anchor")} <b className="text-[#4935E0]">“{l.anchor}”</b>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
