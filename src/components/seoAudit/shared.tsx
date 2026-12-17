import React from "react";
import type { SeoSeverity } from "../../services/api";
import { fa } from "../dashboard/refreshLabels";
import { t } from "../../i18n";

export const SEVERITY: Record<SeoSeverity, { label: string; badge: string; dot: string; text: string }> = {
  error: { get label() { return t("doctor.severity.error"); }, badge: "bg-[#F7EEEA] text-[#B3453A] border-[#E3C4BC]", dot: "bg-[#B3453A]", text: "text-[#B3453A]" },
  warning: { get label() { return t("doctor.severity.warning"); }, badge: "bg-[#FBF3E2] text-[#8A5A12] border-[#EBD7AE]", dot: "bg-[#C98A1B]", text: "text-[#8A5A12]" },
  notice: { get label() { return t("doctor.severity.notice"); }, badge: "bg-[#EEF2F0] text-[#4D6159] border-[#D5DDD8]", dot: "bg-[#7E918A]", text: "text-[#4D6159]" },
};

export const scoreColor = (s: number) => (s >= 80 ? "#5B47FB" : s >= 50 ? "#C98A1B" : "#B3453A");

export const scoreGrade = (s: number) =>
  s >= 90 ? t("doctor.grade.excellent") : s >= 75 ? t("doctor.grade.good") : s >= 50 ? t("doctor.grade.fair") : t("doctor.grade.poor");

export const fileName = (src: string) => decodeURIComponent(src.split("?")[0].split("/").pop() || src);

export const shortUrl = (url: string | null) => {
  if (!url) return t("doctor.wholeSite");
  try {
    const u = new URL(url);
    return decodeURIComponent(u.pathname + u.search) || "/";
  } catch {
    return url;
  }
};

export const Spinner: React.FC<{ className?: string }> = ({ className = "h-3.5 w-3.5" }) => (
  <span
    className={`inline-block shrink-0 animate-spin rounded-full border-2 border-[#5B47FB]/30 border-t-[#5B47FB] motion-reduce:animate-none ${className}`}
    aria-hidden="true"
  />
);

/** HTTP status code with color (2xx green, 3xx amber, 4xx/5xx/down red). */
export const StatusBadge: React.FC<{ status: number | null; blocked?: boolean }> = ({ status, blocked }) => {
  const label = blocked ? "robots" : status ? String(status) : t("doctor.noResponse");
  const tone = blocked
    ? "bg-[#3A4744] text-[#B8C4BF]"
    : status && status < 300
      ? "bg-[#5B47FB]/25 text-[#7FD3C3]"
      : status && status < 400
        ? "bg-[#C98A1B]/25 text-[#F0C27A]"
        : "bg-[#B3453A]/30 text-[#F3A79D]";
  return <span className={`inline-block w-12 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-[10px] font-bold ${tone}`}>{label}</span>;
};

type StepState = "done" | "active" | "next";

/** The doctor's three steps: check-up → AI treatment → publish to site. */
export const TreatmentStepper: React.FC<{ states: [StepState, StepState, StepState]; notes: [string, string, string] }> = ({ states, notes }) => {
  const titles = [t("doctor.steps.exam"), t("doctor.steps.treat"), t("doctor.steps.publish")];
  return (
    <ol className="flex items-start" aria-label={t("doctor.steps.aria")}>
      {titles.map((title, i) => {
        const state = states[i];
        return (
          <React.Fragment key={title}>
            {i > 0 && (
              <li aria-hidden="true" className={`mt-[18px] h-0.5 flex-1 rounded-full ${state === "next" ? "bg-[#E4E5F0]" : "bg-[#5B47FB]"}`} />
            )}
            <li className="flex w-24 shrink-0 flex-col items-center text-center sm:w-32" aria-current={state === "active" ? "step" : undefined}>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black ${
                  state === "done"
                    ? "bg-[#5B47FB] text-white"
                    : state === "active"
                      ? "bg-gradient-to-br from-[#6B4FB3] to-[#5B47FB] text-white shadow-lg shadow-[#6B4FB3]/30 ring-4 ring-[#6B4FB3]/15"
                      : "border-2 border-[#E4E5F0] bg-white text-[#9A9DB8]"
                }`}
              >
                {state === "done" ? "✓" : fa(i + 1)}
              </span>
              <span className={`mt-1.5 text-[11px] font-black sm:text-xs ${state === "next" ? "text-[#9A9DB8]" : "text-[#0D0F23]"}`}>{title}</span>
              <span className="text-[10px] leading-4 text-[#9A9DB8]">{notes[i]}</span>
            </li>
          </React.Fragment>
        );
      })}
    </ol>
  );
};
