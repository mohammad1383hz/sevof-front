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
        label: `🔥 ${t("growth.demand.seen", { count: formatNumber(d.impressions ?? 0) })}`,
        hint: t("growth.demand.seenHint"),
        bars: d.score >= 90 ? 5 : d.score >= 80 ? 4 : 3,
        tone: "bg-[#EFEDFF] text-[#4935E0] border-[#5B47FB]/25",
        bar: "bg-[#5B47FB]",
      };
    case "google_suggest":
      return {
        label: `📈 ${t("growth.demand.suggest")}`,
        hint: t("growth.demand.suggestHint"),
        bars: 3,
        tone: "bg-[#EFEDFF] text-[#4935E0] border-[#5B47FB]/25",
        bar: "bg-[#5B47FB]",
      };
    case "partial_suggest":
      return {
        label: t("growth.demand.partial"),
        hint: t("growth.demand.partialHint"),
        bars: 2,
        tone: "bg-[#EDE3CF] text-[#8A6A2F] border-[#B08D57]/30",
        bar: "bg-[#B08D57]",
      };
    default:
      return {
        label: t("growth.demand.low"),
        hint: t("growth.demand.lowHint"),
        bars: 1,
        tone: "bg-[#F3F2FB] text-[#0D0F23]/60 border-[#E4E5F0]",
        bar: "bg-[#9A9DB8]",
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
          className={`w-[3px] rounded-sm ${i <= filled ? color : "bg-[#E4E5F0]"}`}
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
        className={`inline-flex items-center gap-1.5 rounded-full border font-bold ${level.tone} ${
          compact ? "text-[10px] px-2 py-0.5" : "text-[11px] px-2.5 py-1"
        }`}
      >
        <SignalBars filled={level.bars} color={level.bar} />
        {level.label}
      </span>
      {showPhrase && demand.phrase && (
        <span className={`text-[#0D0F23]/60 ${compact ? "text-[10px]" : "text-[11px]"}`}>
          {t("growth.demand.phrase")} <b className="text-[#0D0F23]">“{demand.phrase}”</b>
        </span>
      )}
    </div>
  );
}
