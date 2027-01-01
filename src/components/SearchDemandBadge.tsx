// A topic's "real search demand" badge: from the site's own Search Console, Google suggestions, or low demand.
// Data comes from the backend SearchDemandService (no made-up numbers are ever shown).
import type { SearchDemand } from "../types";
import { formatNumber, t } from "../i18n";

type Level = { label: string; hint: string; bars: number; tone: string; bar: string };

export function demandLevel(d: SearchDemand | null | undefined): Level | null {
  if (!d || d.score === null || d.source === null) return null;

  switch (d.source) {
    case "search_console":
      return {
        label: t("growth.demand.seen", { count: formatNumber(d.impressions ?? 0) }),
        hint: t("growth.demand.seenHint"),
        bars: d.score >= 90 ? 5 : d.score >= 80 ? 4 : 3,
        tone: "bg-accent-soft text-accent-hover border-accent/25",
        bar: "bg-signal",
      };
    case "google_suggest":
      return {
        label: t("growth.demand.suggest"),
        hint: t("growth.demand.suggestHint"),
        bars: 3,
        tone: "bg-accent-soft text-accent-hover border-accent/25",
        bar: "bg-signal",
      };
    case "partial_suggest":
      return {
        label: t("growth.demand.partial"),
        hint: t("growth.demand.partialHint"),
        bars: 2,
        tone: "bg-sunken text-ink-soft border-line",
        bar: "bg-line-strong",
      };
    default:
      return {
        label: t("growth.demand.low"),
        hint: t("growth.demand.lowHint"),
        bars: 1,
        tone: "bg-sunken text-muted border-line",
        bar: "bg-muted",
      };
  }
}

/** Five bars like a phone signal: the fuller, the more real searches */
function SignalBars({ filled, color }: { filled: number; color: string }) {
  return (
    <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`w-[3px] rounded-sm ${i <= filled ? color : "bg-line"}`}
          style={{ height: `${30 + i * 14}%` }}
        />
      ))}
    </span>
  );
}

export function SearchDemandBadge({
  demand,
  showPhrase = true,
  compact = false,
}: {
  demand: SearchDemand | null | undefined;
  showPhrase?: boolean;
  compact?: boolean;
}) {
  const level = demandLevel(demand);
  if (!level || !demand) return null;

  return (
    <div className="flex items-center gap-1.5 flex-wrap" title={level.hint}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${level.tone} ${
          compact ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"
        }`}
      >
        <SignalBars filled={level.bars} color={level.bar} />
        {level.label}
      </span>
      {showPhrase && demand.phrase && (
        <span className={`text-muted ${compact ? "text-xs" : "text-xs"}`}>
          {t("growth.demand.phrase")} <b className="text-ink">“{demand.phrase}”</b>
        </span>
      )}
    </div>
  );
}
