import React, { useState } from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAdvice } from "../../services/api";
import { Spinner } from "./shared";
import { t } from "../../i18n";

const IMPACT: Record<string, { label: string; cls: string }> = {
  high: { get label() { return t("doctor.advice.impactHigh"); }, cls: "bg-brick-50 text-brick-600" },
  medium: { get label() { return t("doctor.advice.impactMedium"); }, cls: "bg-amber-50 text-amber-700" },
  low: { get label() { return t("doctor.advice.impactLow"); }, cls: "bg-sunken text-stone-700" },
};

const CODE_LABEL: Record<string, string> = {
  get htaccess() { return t("doctor.advice.htaccess"); },
  get nginx() { return t("doctor.advice.nginx"); },
  get json() { return t("doctor.advice.json"); },
  html: "HTML",
  robots: "robots.txt",
  get php() { return t("doctor.advice.php"); },
};

/** The "AI guide" for each issue: why it matters, exact steps and ready-to-use code. */
const AdvicePanel: React.FC<{
  advice: SeoAdvice | null;
  credit: number;
  busy: boolean;
  onRequest: () => void;
}> = ({ advice, credit, busy, onRequest }) => {
  const [copied, setCopied] = useState(false);

  if (!advice || advice.status === "failed") {
    return (
      <div className="space-y-1">
        {advice?.error && <p className="text-sm text-brick-600">{advice.error}</p>}
        <button
          type="button"
          disabled={busy}
          onClick={onRequest}
          className="inline-flex items-center gap-1.5 rounded-lg border border-accent-line bg-accent-soft px-3 py-1.5 text-sm font-medium text-accent-hover hover:bg-accent-soft disabled:opacity-60"
        >
          {advice?.status === "failed" ? t("doctor.advice.retry") : t("doctor.advice.request")}
          {credit > 0 && <span className="font-normal opacity-75">{t("doctor.advice.cost", { credits: fa(credit) })}</span>}
        </button>
      </div>
    );
  }

  if (advice.status === "generating") {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg bg-sunken px-3 py-2 text-sm font-medium text-ink-soft">
        <Spinner /> {t("doctor.advice.generating")}
      </p>
    );
  }

  const impact = IMPACT[advice.impact ?? "medium"];

  return (
    <div className="w-full space-y-2.5 rounded-xl border border-line bg-sunken p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-ink-soft">{t("doctor.advice.title")}</span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${impact.cls}`}>{impact.label}</span>
      </div>
      <p className="text-sm leading-6 text-ink">{advice.summary}</p>
      {!!advice.steps?.length && (
        <ol className="space-y-1.5">
          {advice.steps.map((step, i) => (
            <li key={i} className="flex gap-2 text-sm leading-6 text-ink-soft">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal text-xs font-semibold text-on-signal">{fa(i + 1)}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
      {advice.code && (
        <div className="overflow-hidden rounded-lg border border-line bg-night theme-dark">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
            <span className="text-xs text-muted">{CODE_LABEL[advice.code_language ?? ""] ?? t("doctor.advice.code")}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(advice.code ?? "").then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                });
              }}
              className="text-sm font-medium text-signal-text hover:underline"
            >
              {copied ? t("doctor.advice.copied") : t("doctor.advice.copy")}
            </button>
          </div>
          <pre className="max-h-72 overflow-auto p-3 text-xs leading-5 text-ink-soft" dir="ltr">
            <code>{advice.code}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

export default AdvicePanel;
