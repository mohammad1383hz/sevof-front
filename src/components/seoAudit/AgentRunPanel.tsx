import React, { useEffect, useRef, useState } from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAgentPlan, SeoAgentRun } from "../../services/api";
import { Spinner, TreatmentStepper, scoreColor } from "./shared";
import { t } from "../../i18n";

const STEP_ICON: Record<string, string> = {
  site_visibility: "👁️",
  seo_essentials: "🧰",
  site_identity: "🏷️",
  meta_title: "📰",
  meta_description: "📝",
  image_alt: "🖼️",
  h1_demote: "🔠",
  arabic_chars: "🔤",
  image_dimensions: "📐",
};

/** AI orb: conveys that an agent is at work. */
export const AiOrb: React.FC<{ size?: string; working?: boolean }> = ({ size = "h-16 w-16", working = true }) => (
  <div className={`relative ${size} shrink-0`} aria-hidden="true">
    {working && <span className="absolute inset-0 animate-ping rounded-full bg-[#6B4FB3]/25 motion-reduce:animate-none" style={{ animationDuration: "2.2s" }} />}
    <span
      className={`absolute inset-0 rounded-full ${working ? "animate-spin motion-reduce:animate-none" : ""}`}
      style={{ animationDuration: "3s", background: "conic-gradient(from 0deg, #5B47FB, #6B4FB3, #3FA392, #C98A1B, #5B47FB)" }}
    />
    <span className="absolute inset-[3px] rounded-full bg-gradient-to-br from-[#2A1F4D] via-[#3B2C6E] to-[#4935E0]" />
    <span className="absolute inset-0 flex items-center justify-center text-xl">✨</span>
  </div>
);

const TypingDots: React.FC = () => (
  <span className="inline-flex gap-0.5 align-middle" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span key={i} className="h-1 w-1 animate-bounce rounded-full bg-current motion-reduce:animate-none" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

/** A number that counts up from the previous value to the new one. */
const CountUp: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const [value, setValue] = useState(from);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [from, to]);
  return <>{fa(value)}</>;
};

/** Confirmation dialog: the agent's plan before it starts. */
export const AgentPlanDialog: React.FC<{ plan: SeoAgentPlan; busy: boolean; onConfirm: () => void; onClose: () => void }> = ({ plan, busy, onConfirm, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-3 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="agent-plan-title" className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 bg-gradient-to-r rtl:bg-gradient-to-l from-[#2A1F4D] to-[#4935E0] p-4 text-white">
          <AiOrb size="h-12 w-12" />
          <div>
            <p id="agent-plan-title" className="text-sm font-black">{t("doctor.run.planTitle")}</p>
            <p className="text-[11px] opacity-80">{t("doctor.run.planSub", { count: plan.total })}</p>
          </div>
        </div>
        <ol className="max-h-[50vh] space-y-2 overflow-auto p-4">
          {plan.steps.map((s, i) => (
            <li key={s.type} className="flex items-center gap-3 rounded-xl bg-[#FAFAFE] p-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-base shadow-sm">{STEP_ICON[s.type] ?? "•"}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-[#0D0F23]">
                  {fa(i + 1)}. {s.title}
                </span>
                <span className="text-[10px] text-[#9A9DB8]">{s.ai ? t("doctor.run.withAi") : t("doctor.run.noAi")}</span>
              </span>
              <span className="shrink-0 text-xs font-black text-[#5B47FB]">{fa(s.count)}</span>
            </li>
          ))}
        </ol>
        <div className="space-y-3 border-t border-[#F3F2FB] p-4">
          <ul className="space-y-1 text-[11px] leading-5 text-[#7D819F]">
            <li>{t("doctor.run.keepsBackup")}</li>
            <li>{t("doctor.run.rescanAfter")}</li>
            {plan.manual > 0 && <li>{t("doctor.run.manualLeft", { count: plan.manual })}</li>}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={onConfirm}
              className="flex-1 rounded-2xl bg-gradient-to-r rtl:bg-gradient-to-l from-[#6B4FB3] to-[#5B47FB] px-4 py-3 text-sm font-black text-white shadow-lg shadow-[#6B4FB3]/20 transition hover:brightness-110 disabled:opacity-60"
            >
              {busy ? t("doctor.run.starting") : t("doctor.run.start")}
              {plan.credit > 0 && <span className="block text-[10px] font-normal opacity-85">{t("doctor.run.aboutCredits", { count: fa(Math.ceil(plan.credit)) })}</span>}
            </button>
            <button type="button" onClick={onClose} className="rounded-2xl border border-[#E4E5F0] px-4 py-3 text-xs font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]">
              {t("doctor.run.later")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/** The agent at work, or the result of its work. */
const AgentRunPanel: React.FC<{
  run: SeoAgentRun;
  busy: boolean;
  onRevert: () => void;
  onStop: () => void;
  onPlans: () => void;
  onDismiss?: () => void;
}> = ({ run, busy, onRevert, onStop, onPlans, onDismiss }) => {
  const logRef = useRef<HTMLOListElement>(null);
  const [showLog, setShowLog] = useState(false);
  // The current item finishes before it stops; until then the button stays on "Stopping"
  const [stopping, setStopping] = useState(false);
  useEffect(() => {
    if (run.status !== "running") setStopping(false);
  }, [run.status]);
  const working = run.status === "running" || run.status === "verifying" || run.status === "reverting";
  const percent = run.total ? Math.round(((run.done + run.failed + (run.skipped ?? 0)) / run.total) * 100) : 0;

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [run.log.length, showLog]);

  const headline =
    run.status === "running"
      ? t("doctor.run.running")
      : run.status === "verifying"
        ? t("doctor.run.verifying")
        : run.status === "reverting"
          ? t("doctor.run.reverting")
          : run.status === "reverted"
            ? t("doctor.run.reverted")
            : run.status === "no_credit"
              ? t("doctor.run.noCredit")
              : run.status === "failed"
                ? t("doctor.run.failed")
                : run.status === "stopped"
                  ? t("doctor.run.stopped")
                : t("doctor.run.done");

  const before = run.score_before ?? 0;
  const after = run.score_after;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#6B4FB3]/20 bg-white shadow-sm">
      <style>{`@keyframes agentIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
      <div className="flex items-center gap-4 bg-gradient-to-r rtl:bg-gradient-to-l from-[#2A1F4D] via-[#33275E] to-[#4935E0] p-4 text-white sm:p-5">
        <AiOrb working={working} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-black sm:text-base">{headline}</p>
          {run.current && run.status === "running" ? (
            <p className="mt-1 truncate text-[11px] opacity-90 sm:text-xs">
              {run.current.title} — <span dir="auto">{run.current.where}</span> <TypingDots />
            </p>
          ) : (
            <p className="mt-1 text-[11px] opacity-80">
              {t("doctor.run.applied", { count: run.done })}{run.failed ? t("doctor.run.notDone", { count: fa(run.failed) }) : ""}{run.skipped ? t("doctor.run.skipped", { count: fa(run.skipped) }) : ""}
            </p>
          )}
          {working && (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-gradient-to-r rtl:bg-gradient-to-l from-[#F0C27A] to-[#7FD3C3] transition-all duration-700" style={{ width: `${run.status === "verifying" ? 100 : percent}%` }} />
            </div>
          )}
        </div>
        {run.status === "running" && (
          <button
            type="button"
            disabled={stopping}
            onClick={() => {
              setStopping(true);
              onStop();
            }}
            className="flex shrink-0 items-center gap-1.5 self-center rounded-xl border border-white/30 bg-white/10 px-3 py-2 text-xs font-black text-white transition-colors hover:bg-white/20 disabled:cursor-wait disabled:opacity-70"
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-current" aria-hidden="true" />
            {stopping ? t("doctor.run.stopping") : t("doctor.run.stop")}
          </button>
        )}
        {onDismiss && !working && (
          <button type="button" onClick={onDismiss} className="self-start text-lg leading-none opacity-70 hover:opacity-100" aria-label={t("doctor.run.close")}>
            ×
          </button>
        )}
      </div>

      {run.status !== "reverting" && run.status !== "reverted" && (
        <div className="border-b border-[#F3F2FB] bg-[#FAFAFE] px-4 py-3 sm:px-8">
          <TreatmentStepper
            states={run.status === "running" ? ["done", "active", "active"] : run.status === "verifying" ? ["done", "done", "active"] : ["done", "done", "done"]}
            notes={[t("doctor.run.finished"), t("doctor.run.ofTotal", { done: fa(run.done), total: fa(run.total) }), run.status === "verifying" ? t("doctor.run.rescan") : run.status === "running" ? t("doctor.run.parallel") : run.status === "stopped" ? t("doctor.run.stoppedNote") : t("doctor.run.onSite")]}
          />
        </div>
      )}

      {run.status === "done" && after != null && (
        <div className="flex flex-wrap items-center justify-center gap-6 border-b border-[#F3F2FB] p-5 text-center">
          <div>
            <p className="text-[11px] text-[#9A9DB8]">{t("doctor.run.before")}</p>
            <p className="text-3xl font-black tabular-nums" style={{ color: scoreColor(before) }}>
              {fa(before)}
            </p>
          </div>
          <span className="rtl:-scale-x-100 text-2xl text-[#9A9DB8]" aria-hidden="true">
            →
          </span>
          <div>
            <p className="text-[11px] text-[#9A9DB8]">{t("doctor.run.after")}</p>
            <p className="text-5xl font-black tabular-nums" style={{ color: scoreColor(after) }}>
              <CountUp from={before} to={after} />
            </p>
          </div>
          {after > before && <p className="w-full text-sm font-black text-[#5B47FB]">{t("doctor.run.improved", { count: fa(after - before) })}</p>}
        </div>
      )}

      <div className="grid gap-3 p-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ol className="space-y-2">
          {run.steps.map((s) => {
            const done = (s.done ?? 0) + (s.failed ?? 0) + (s.skipped ?? 0);
            const active = run.status === "running" && run.current?.type === s.type;
            const finished = done >= s.count;
            return (
              <li key={s.type} className={`flex items-center gap-2.5 rounded-xl p-2 ${active ? "bg-[#F3EFFB]" : ""}`}>
                {finished ? (
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white ${s.failed && !s.done ? "bg-[#B3453A]" : "bg-[#5B47FB]"}`}>
                    {s.failed && !s.done ? "!" : "✓"}
                  </span>
                ) : active ? (
                  <Spinner className="h-6 w-6" />
                ) : (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#E4E5F0] text-[11px]">{STEP_ICON[s.type]}</span>
                )}
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-xs font-bold ${!finished && !active ? "text-[#9A9DB8]" : "text-[#0D0F23]"}`}>{s.title}</span>
                  <span className="text-[10px] text-[#9A9DB8]">
                    {t("doctor.run.ofTotal", { done: fa(s.done ?? 0), total: fa(s.count) })}
                    {s.failed ? t("doctor.run.notDone", { count: fa(s.failed) }) : ""}
                    {s.skipped ? t("doctor.run.skipped", { count: fa(s.skipped) }) : ""}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="rounded-2xl bg-[#FAFAFE] p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-black text-[#4E3790]">{t("doctor.run.log")}</p>
            {!working && (
              <button type="button" onClick={() => setShowLog((v) => !v)} className="text-[10px] font-bold text-[#7D819F] hover:underline">
                {showLog ? t("doctor.run.less") : t("doctor.run.all")}
              </button>
            )}
          </div>
          <ol ref={logRef} className={`space-y-1.5 overflow-auto ${working || showLog ? "max-h-72" : "max-h-32"}`} aria-live="polite">
            {run.log.map((l, i) => (
              <li key={`${l.at}-${i}`} className="flex gap-2 text-[11px] leading-5" style={{ animation: "agentIn .35s ease-out" }}>
                <span className={`mt-0.5 shrink-0 ${l.status === "success" ? "text-[#5B47FB]" : l.status === "error" ? "text-[#B3453A]" : l.status === "skip" ? "text-[#9A9DB8]" : "text-[#6B4FB3]"}`} aria-hidden="true">
                  {l.status === "success" ? "✓" : l.status === "error" ? "✗" : l.status === "skip" ? "–" : "✦"}
                </span>
                <span className={`min-w-0 ${l.status === "skip" ? "text-[#9A9DB8]" : "text-[#3B3F5C]"}`}>{l.text}</span>
              </li>
            ))}
            {run.status === "running" && (
              <li className="flex items-center gap-2 text-[11px] text-[#6B4FB3]">
                <span aria-hidden="true">✦</span> {t("doctor.run.working")} <TypingDots />
              </li>
            )}
          </ol>
        </div>
      </div>

      {!working && (
        <div className="flex flex-wrap items-center gap-2 border-t border-[#F3F2FB] px-4 py-3">
          {run.status === "no_credit" && (
            <button type="button" onClick={onPlans} className="rounded-xl bg-[#5B47FB] px-4 py-2 text-xs font-black text-white hover:bg-[#4935E0]">
              {t("doctor.run.recharge")}
            </button>
          )}
          {run.can_revert && (
            <button type="button" disabled={busy} onClick={onRevert} className="rounded-xl border border-[#E4E5F0] px-4 py-2 text-xs font-bold text-[#3B3F5C] hover:bg-[#F3F2FB] disabled:opacity-60">
              {t("doctor.run.revertAll")}
            </button>
          )}
          {run.error && <p className="text-[11px] text-[#B3453A]">{run.error}</p>}
        </div>
      )}
    </div>
  );
};

export default AgentRunPanel;
