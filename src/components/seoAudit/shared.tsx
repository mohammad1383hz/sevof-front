import React from "react";
import type { SeoSeverity } from "../../services/api";
import { fa } from "../dashboard/refreshLabels";
import { t } from "../../i18n";

export const SEVERITY: Record<SeoSeverity, { label: string; badge: string; dot: string; text: string }> = {
  error: { get label() { return t("doctor.severity.error"); }, badge: "bg-brick-50 text-brick-600 border-brick-200", dot: "bg-brick-600", text: "text-brick-600" },
  warning: { get label() { return t("doctor.severity.warning"); }, badge: "bg-amber-50 text-amber-700 border-amber-300", dot: "bg-amber-500", text: "text-amber-700" },
  notice: { get label() { return t("doctor.severity.notice"); }, badge: "bg-sunken text-stone-700 border-stone-200", dot: "bg-stone-500", text: "text-stone-700" },
};

export const scoreColor = (s: number) => (s >= 80 ? "var(--color-moss-600)" : s >= 50 ? "var(--color-amber-600)" : "var(--color-brick-600)");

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
    className={`inline-block shrink-0 animate-spin rounded-full border-2 border-accent/30 border-t-accent motion-reduce:animate-none ${className}`}
    aria-hidden="true"
  />
);

/** HTTP status code with color (2xx green, 3xx amber, 4xx/5xx/down red). */
export const StatusBadge: React.FC<{ status: number | null; blocked?: boolean }> = ({ status, blocked }) => {
  const label = blocked ? "robots" : status ? String(status) : t("doctor.noResponse");
  const tone = blocked
    ? "bg-stone-800 text-stone-300"
    : status && status < 300
      ? "bg-white/10 text-moss-300"
      : status && status < 400
        ? "bg-amber-500/25 text-amber-300"
        : "bg-brick-600/30 text-brick-300";
  return <span className={`inline-block w-12 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-xs font-medium ${tone}`}>{label}</span>;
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
              <li aria-hidden="true" className={`mt-[18px] h-0.5 flex-1 rounded-full ${state === "next" ? "bg-line" : "bg-signal"}`} />
            )}
            <li className="flex w-24 shrink-0 flex-col items-center text-center sm:w-32" aria-current={state === "active" ? "step" : undefined}>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                  state === "done"
                    ? "bg-signal text-on-signal"
                    : state === "active"
                      ? "bg-action text-on-action"
                      : "border-2 border-line bg-surface text-muted"
                }`}
              >
                {state === "done" ? "✓" : fa(i + 1)}
              </span>
              <span className={`mt-1.5 text-xs font-semibold sm:text-xs ${state === "next" ? "text-muted" : "text-ink"}`}>{title}</span>
              <span className="text-xs leading-4 text-muted">{notes[i]}</span>
            </li>
          </React.Fragment>
        );
      })}
    </ol>
  );
};
