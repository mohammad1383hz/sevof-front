
export function ScoreRow({
  label,
  data,
  extra,
}: {
  label: string;
  data: { score: number; max: number; reason: string };
  extra?: string | null;
}) {
  const pct = data.max > 0 ? Math.round((data.score / data.max) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-sm font-medium text-ink mb-1">
        <span>{label}{extra ? ` (${extra})` : ""}</span>
        <span>{data.score}/{data.max}</span>
      </div>
      <div className="h-1.5 rounded-full bg-line overflow-hidden">
        <div
          className="bg-signal h-full rounded-full transition duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {data.reason && <p className="text-sm text-muted mt-1 leading-5">{data.reason}</p>}
    </div>
  );
}

export function scoreTone(score: number) {
  if (score >= 70) return { text: "text-accent-hover", bg: "bg-accent-soft", border: "border-accent-line" };
  if (score >= 45) return { text: "text-amber-700", bg: "bg-amber-100", border: "border-amber-300" };
  return { text: "text-brick-600", bg: "bg-brick-50", border: "border-brick-200" };
}
