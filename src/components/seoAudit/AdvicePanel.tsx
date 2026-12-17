import React, { useState } from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAdvice } from "../../services/api";
import { Spinner } from "./shared";
import { t } from "../../i18n";

const IMPACT: Record<string, { label: string; cls: string }> = {
  high: { get label() { return t("doctor.advice.impactHigh"); }, cls: "bg-[#F7EEEA] text-[#B3453A]" },
  medium: { get label() { return t("doctor.advice.impactMedium"); }, cls: "bg-[#FBF3E2] text-[#8A5A12]" },
  low: { get label() { return t("doctor.advice.impactLow"); }, cls: "bg-[#EEF2F0] text-[#4D6159]" },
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
        {advice?.error && <p className="text-[11px] text-[#B3453A]">{advice.error}</p>}
        <button
          type="button"
          disabled={busy}
          onClick={onRequest}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#6B4FB3]/30 bg-[#F3EFFB] px-3 py-1.5 text-[11px] font-bold text-[#4E3790] hover:bg-[#E9E2F8] disabled:opacity-60"
        >
          <span aria-hidden="true">✨</span>
          {advice?.status === "failed" ? t("doctor.advice.retry") : t("doctor.advice.request")}
          {credit > 0 && <span className="font-normal opacity-75">{t("doctor.advice.cost", { credits: fa(credit) })}</span>}
        </button>
      </div>
    );
  }

  if (advice.status === "generating") {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg bg-[#F3EFFB] px-3 py-2 text-[11px] font-bold text-[#4E3790]">
        <Spinner /> {t("doctor.advice.generating")}
      </p>
    );
  }

  const impact = IMPACT[advice.impact ?? "medium"];

  return (
    <div className="w-full space-y-2.5 rounded-xl border border-[#6B4FB3]/20 bg-[#FAF8FE] p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-black text-[#4E3790]">{t("doctor.advice.title")}</span>
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${impact.cls}`}>{impact.label}</span>
      </div>
      <p className="text-xs leading-6 text-[#0D0F23]">{advice.summary}</p>
      {!!advice.steps?.length && (
        <ol className="space-y-1.5">
          {advice.steps.map((step, i) => (
            <li key={i} className="flex gap-2 text-xs leading-6 text-[#3B3F5C]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4E3790] text-[10px] font-black text-white">{fa(i + 1)}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
      {advice.code && (
        <div className="overflow-hidden rounded-lg border border-[#2A3633] bg-[#17201E]">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
            <span className="text-[10px] text-[#8FA19B]">{CODE_LABEL[advice.code_language ?? ""] ?? t("doctor.advice.code")}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(advice.code ?? "").then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                });
              }}
              className="text-[10px] font-bold text-[#7FD3C3] hover:underline"
            >
              {copied ? t("doctor.advice.copied") : t("doctor.advice.copy")}
            </button>
          </div>
          <pre className="max-h-72 overflow-auto p-3 text-[11px] leading-5 text-[#D7E2DE]" dir="ltr">
            <code>{advice.code}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

export default AdvicePanel;
