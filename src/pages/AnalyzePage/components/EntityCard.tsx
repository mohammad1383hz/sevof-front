import { useEffect } from "react";
import type { SiteEntity } from "../../../types";
import { useTypewriter } from "../hooks/useTypewriter";
import { t } from "../../../i18n";

export function EntityCard({
  entity,
  isPrimary,
  streaming = false,
  onDone,
}: {
  entity: SiteEntity;
  isPrimary: boolean;
  streaming?: boolean;
  onDone?: () => void;
}) {
  const { visible, done } = useTypewriter(entity.description || "", streaming, 4, 14);

  useEffect(() => {
    if (streaming && done) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streaming, done]);

  return (
    <div className={`rounded-2xl border p-4 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
      isPrimary
        ? "bg-accent-soft border-accent/25"
        : "border-line bg-surface"
    }`}>
      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          {isPrimary && (
            <span className="inline-flex items-center rounded-full bg-signal text-on-signal text-xs font-medium px-2.5 py-0.5">
              {t("dashboard.keywords.primary")}
            </span>
          )}
          <span className="text-sm font-semibold text-ink">{entity.name}</span>
        </div>
        <span className="text-xs font-semibold text-ink-soft border border-line rounded-full px-2.5 py-0.5">
          {entity.type}
        </span>
      </div>

      <p className="text-sm text-ink leading-5 mb-3">
        {streaming ? visible : entity.description}
        {streaming && !done && (
          <span className="inline-block w-1.5 h-3 bg-signal/60 animate-pulse rounded-sm align-middle ms-1" />
        )}
      </p>

      {(!streaming || done) && entity.links?.length > 0 && (
        <div className="space-y-1">
          {entity.links
            .slice()
            .sort((a, b) => b.priority - a.priority)
            .map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 text-sm bg-sunken hover:bg-accent-soft rounded-xl px-3 py-2 transition-colors group"
              >
                <span className="text-ink group-hover:text-accent truncate">{link.title}</span>
                <span className="text-muted font-mono shrink-0">{link.priority}</span>
              </a>
            ))}
        </div>
      )}
    </div>
  );
}
